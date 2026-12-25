import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const DEFAULT_ORIGINS = [
  "https://myaccountswala.com",
  "https://imperialx1104.github.io",
];

const RECIPIENT_TO = ["rohit@travelqila.com"];
const RECIPIENT_CC = ["GSTT@myaccountswala.com"];

const getAllowedOrigins = (): string[] => {
  const raw = Deno.env.get("ALLOWED_ORIGINS") ?? Deno.env.get("ALLOWED_ORIGIN");
  if (!raw) return DEFAULT_ORIGINS;
  return raw.split(",").map((s) => s.trim()).filter(Boolean);
};

const buildCorsHeaders = (requestOrigin: string | null, allowed: string[]) => {
  const origin =
    requestOrigin && allowed.includes(requestOrigin)
      ? requestOrigin
      : allowed[0] ?? "https://myaccountswala.com";
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type, idempotency-key",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
    "Content-Type": "application/json",
  };
};

const clean = (value: unknown, max: number): string =>
  typeof value === "string"
    ? value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim().slice(0, max)
    : "";

const cleanMultiline = (value: unknown, max: number): string =>
  typeof value === "string"
    ? value.replace(/[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max)
    : "";

const escapeHtml = (str: string): string =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const hash = async (value: string): Promise<string> =>
  Array.from(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)),
    ),
  )
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

const getClientIp = (req: Request): string => {
  const cfIp = req.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const xff = req.headers.get("x-forwarded-for");
  if (xff) {
    const parts = xff.split(",").map((p) => p.trim()).filter(Boolean);
    return parts[parts.length - 1] ?? "unknown";
  }
  return "unknown";
};

Deno.serve(async (req) => {
  const allowedOrigins = getAllowedOrigins();
  const requestOrigin = req.headers.get("origin");
  const cors = buildCorsHeaders(requestOrigin, allowedOrigins);
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), { status, headers: cors });

  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: cors });
  }

  if (req.method !== "POST") {
    return json({ ok: false, message: "Method not allowed." }, 405);
  }

  if (requestOrigin && !allowedOrigins.includes(requestOrigin)) {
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
  const message = cleanMultiline(body.message, 3000);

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

  // Rate limit: maximum 5 new submissions per IP hash per hour.
  const clientIp = getClientIp(req);
  const rateSalt = Deno.env.get("RATE_LIMIT_SALT") ?? serviceKey;
  const ipHash = await hash(`${rateSalt}:${clientIp}`);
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

  // Save the enquiry first so email issues never drop a lead.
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

  // Optional Resend delivery (server-side only, locked recipients, HTML-escaped body)
  const resendKey = Deno.env.get("RESEND_API_KEY");
  const resendFrom = Deno.env.get("RESEND_FROM");

  if (resendKey && resendFrom) {
    try {
      const emailHtml = `
        <h2>New Website Enquiry (${escapeHtml(reference)})</h2>
        <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Mobile:</strong> ${escapeHtml(mobile)}</p>
        <p><strong>Business Name:</strong> ${escapeHtml(businessName || "—")}</p>
        <p><strong>Business Type:</strong> ${escapeHtml(businessType)}</p>
        <p><strong>Category:</strong> ${escapeHtml(category)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr />
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
      `;

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: RECIPIENT_TO,
          cc: RECIPIENT_CC,
          reply_to: email,
          subject: `[${reference}] ${category}: ${subject}`,
          html: emailHtml,
        }),
      });

      const nextStatus = resendRes.ok ? "sent" : "email_failed";
      await supabase
        .from("website_leads")
        .update({ delivery_status: nextStatus })
        .eq("id", lead.id);
    } catch {
      await supabase
        .from("website_leads")
        .update({ delivery_status: "email_failed" })
        .eq("id", lead.id);
    }
  }

  return json({ ok: true, reference, stored: true });
});