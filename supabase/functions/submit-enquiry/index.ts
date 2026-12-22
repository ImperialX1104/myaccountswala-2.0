import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": Deno.env.get("ALLOWED_ORIGIN") ?? "https://myaccountswala.com",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, idempotency-key",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: cors });

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const hash = async (value: string) =>
  Array.from(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)),
    ),
  )
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: cors });
  }

  if (req.method !== "POST") {
    return json({ ok: false, message: "Method not allowed." }, 405);
  }

  const allowedOrigin =
    Deno.env.get("ALLOWED_ORIGIN") ?? "https://myaccountswala.com";
  const requestOrigin = req.headers.get("origin");

  if (requestOrigin && requestOrigin !== allowedOrigin) {
    return json({ ok: false, message: "Origin not allowed." }, 403);
  }

  const url = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!url || !serviceKey) {
    return json(
      { ok: false, message: "Enquiry storage is not configured." },
      503,
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, message: "Invalid request body." }, 400);
  }

  const fullName = clean(body.full_name, 120);
  const email = clean(body.email, 254).toLowerCase();
  const mobile = clean(body.mobile, 20);
  const businessName = clean(body.business_name, 160);
  const businessType = clean(body.business_type, 80);
  const category = clean(body.category, 80);
  const subject = clean(body.subject, 180);
  const message = clean(body.message, 3000);

  if (
    body.consent !== true ||
    fullName.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !/^\+?[0-9()\s-]{8,20}$/.test(mobile) ||
    !businessType ||
    !category ||
    subject.length < 2 ||
    message.length < 10
  ) {
    return json(
      { ok: false, message: "Please check all required fields and try again." },
      400,
    );
  }

  const supabase = createClient(url, serviceKey, {
    auth: { persistSession: false },
  });

  const requestId = req.headers.get("Idempotency-Key");
  const submissionId =
    requestId && /^[0-9a-f-]{36}$/i.test(requestId)
      ? requestId
      : crypto.randomUUID();

  // Check for a previous successful submission before applying the rate limit.
  const { data: existing, error: existingError } = await supabase
    .from("website_leads")
    .select("id, created_at")
    .eq("submission_id", submissionId)
    .maybeSingle();

  if (existingError) {
    return json(
      { ok: false, message: "Enquiry storage is temporarily unavailable." },
      503,
    );
  }

  if (existing) {
    const reference = `MAW-${existing.id.slice(0, 8).toUpperCase()}`;
    return json({ ok: true, reference, stored: true });
  }

  // Rate limit: maximum five new submissions per IP hash per hour.
  const forwarded =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const ipHash = await hash(
    `${Deno.env.get("RATE_LIMIT_SALT") ?? serviceKey}:${forwarded}`,
  );
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();

  const { count, error: countError } = await supabase
    .from("website_lead_rate_limits")
    .select("id", { count: "exact", head: true })
    .eq("ip_hash", ipHash)
    .gte("created_at", since);

  if (countError) {
    return json(
      { ok: false, message: "Enquiry service is temporarily unavailable." },
      503,
    );
  }

  if ((count ?? 0) >= 5) {
    return json(
      { ok: false, message: "Too many requests. Please try again later." },
      429,
    );
  }

  const { error: rateLimitInsertError } = await supabase
    .from("website_lead_rate_limits")
    .insert({ ip_hash: ipHash });

  if (rateLimitInsertError) {
    return json(
      { ok: false, message: "Enquiry service is temporarily unavailable." },
      503,
    );
  }

  // Save the enquiry first. Email delivery is deliberately deferred.
  const { data: lead, error: insertError } = await supabase
    .from("website_leads")
    .insert({
      submission_id: submissionId,
      name: fullName,
      email,
      phone: mobile,
      business_name: businessName || null,
      business_type: businessType,
      topic: category,
      subject,
      message,
      consent: true,
      source_page: "website",
      delivery_status: "recorded",
    })
    .select("id, created_at")
    .single();

  if (insertError || !lead) {
    // A concurrent retry may have inserted the same idempotency key.
    if (insertError?.code === "23505") {
      const { data: duplicate, error: duplicateError } = await supabase
        .from("website_leads")
        .select("id")
        .eq("submission_id", submissionId)
        .maybeSingle();

      if (!duplicateError && duplicate) {
        const reference = `MAW-${duplicate.id.slice(0, 8).toUpperCase()}`;
        return json({ ok: true, reference, stored: true });
      }
    }

    return json(
      {
        ok: false,
        message: "We could not securely record your enquiry. Please try again.",
      },
      503,
    );
  }

  const reference = `MAW-${lead.id.slice(0, 8).toUpperCase()}`;

  // No email provider is called here. The stored record can be processed later.
  return json({ ok: true, reference, stored: true });
});