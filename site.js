"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Mark the current page in the shared navigation on every page.
const currentPage = location.pathname.split("/").pop() || "index.html";
$$ (".nav a").forEach(link => {
  const target = (link.getAttribute("href") || "").split("#")[0];
  if (target && target === currentPage) link.setAttribute("aria-current", "page");
});

// Accessible responsive navigation: button state, Escape, outside click and resize.
const nav = $(".nav");
const menuButton = $(".menu-toggle");
const closeNavigation = ({ returnFocus = false } = {}) => {
  if (!nav || !menuButton) return;
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
  $ (".menu-toggle-icon", menuButton) && ($ (".menu-toggle-icon", menuButton).textContent = "☰");
  if (returnFocus) menuButton.focus();
};

if (nav && menuButton) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") !== "true";
    nav.classList.toggle("open", expanded);
    menuButton.setAttribute("aria-expanded", String(expanded));
    menuButton.setAttribute("aria-label", expanded ? "Close navigation" : "Open navigation");
    const icon = $(".menu-toggle-icon", menuButton);
    if (icon) icon.textContent = expanded ? "×" : "☰";
  });

  nav.addEventListener("click", event => {
    if (event.target.closest("a")) closeNavigation();
  });

  document.addEventListener("click", event => {
    if (nav.classList.contains("open") && !event.target.closest(".nav-shell")) closeNavigation();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      const wasOpen = nav.classList.contains("open");
      closeNavigation({ returnFocus: wasOpen });
      $$(".nav-dropdown[open]").forEach(dropdown => dropdown.removeAttribute("open"));
    }
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 1101px)").matches) closeNavigation();
  });
}

// Secure enquiry form submission. Existing Supabase flow and safeguards retained.
$$ ("[data-lead-form]").forEach(form => form.addEventListener("submit", async event => {
  event.preventDefault();
  const status = $(".lead-status", form);
  const submit = $("button[type=submit]", form);
  const data = Object.fromEntries(new FormData(form).entries());
  if (!form.reportValidity()) return;
  if (!$("[name=consent]", form)?.checked) { if (status) status.textContent = "Please confirm contact consent."; return; }
  if (data.website) return; // honeypot field
  if (submit) submit.disabled = true;
  if (status) status.textContent = "Submitting your enquiry securely…";
  try {
    const client = await (window.supabaseReady || Promise.resolve(null));
    if (!client) throw new Error("Enquiry service is not configured. Please use the contact email listed on this website.");
    const submissionId = form.dataset.submissionId || (form.dataset.submissionId = crypto.randomUUID());
    const { data: result, error } = await client.functions.invoke("submit-enquiry", {
      headers: { "Idempotency-Key": submissionId },
      body: { full_name: data.full_name, email: data.email, mobile: data.mobile,
        business_name: data.business_name, business_type: data.business_type,
        category: data.category, subject: data.subject, message: data.message, consent: true }
    });
    if (error) throw error;
    if (!result || result.ok !== true) throw new Error(result?.message || "The enquiry could not be completed.");
    if (status) status.textContent = `Enquiry received. Reference: ${result.reference}.`;
    form.reset();
    form.dataset.submissionId = crypto.randomUUID();
  } catch (error) {
    if (status) status.textContent = error?.message?.includes("not configured") ? error.message : "We could not confirm that your enquiry was saved. Please try again later or contact us directly.";
    console.error("Enquiry submission error", error);
  } finally { if (submit) submit.disabled = false; }
}));
