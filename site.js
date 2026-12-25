
"use strict";

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

// ==========================================
// 1. ACTIVE NAVIGATION HIGHLIGHTING
// ==========================================

const currentPage =
  location.pathname.split("/").pop() || "index.html";

$$(".nav a").forEach(link => {
  const target = (link.getAttribute("href") || "").split("#")[0];

  if (target && target === currentPage) {
    link.setAttribute("aria-current", "page");
  }
});

// ==========================================
// 2. ACCESSIBLE RESPONSIVE NAVIGATION
// ==========================================

const nav = $(".nav");
const menuButton = $(".menu-toggle");

const closeNavigation = ({ returnFocus = false } = {}) => {
  if (!nav || !menuButton) return;

  nav.classList.remove("open");

  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");

  const icon = $(".menu-toggle-icon", menuButton);

  if (icon) {
    icon.textContent = "☰";
  }

  if (returnFocus) {
    menuButton.focus();
  }
};

if (nav && menuButton) {

  menuButton.addEventListener("click", () => {

    const expanded =
      menuButton.getAttribute("aria-expanded") !== "true";

    nav.classList.toggle("open", expanded);

    menuButton.setAttribute(
      "aria-expanded",
      String(expanded)
    );

    menuButton.setAttribute(
      "aria-label",
      expanded ? "Close navigation" : "Open navigation"
    );

    const icon = $(".menu-toggle-icon", menuButton);

    if (icon) {
      icon.textContent = expanded ? "×" : "☰";
    }

  });

  nav.addEventListener("click", event => {

    if (event.target.closest("a")) {
      closeNavigation();
    }

  });

  document.addEventListener("click", event => {

    if (
      nav.classList.contains("open") &&
      !event.target.closest(".nav-shell")
    ) {
      closeNavigation();
    }

  });

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      const wasOpen = nav.classList.contains("open");

      closeNavigation({
        returnFocus: wasOpen
      });

      $$(".nav-dropdown[open]").forEach(dropdown => {
        dropdown.removeAttribute("open");
      });

    }

  });

  window.addEventListener("resize", () => {

    if (window.matchMedia("(min-width: 1101px)").matches) {
      closeNavigation();
    }

  });

}

// ==========================================
// 3. SECURE SUBMISSION IDENTIFIER
// ==========================================

function createSubmissionId() {

  if (
    !window.crypto ||
    typeof window.crypto.randomUUID !== "function"
  ) {
    throw new Error("Secure submission identifiers unavailable.");
  }

  return window.crypto.randomUUID();

}

// ==========================================
// 4. SECURE ENQUIRY FORM SUBMISSION
// ==========================================

$$("[data-lead-form]").forEach(form => {

  form.addEventListener("submit", async event => {

    event.preventDefault();

    const status = $(".lead-status", form);

    const submit = $("button[type=submit]", form);

    const data = Object.fromEntries(
      new FormData(form).entries()
    );

    // Native HTML validation
    if (!form.reportValidity()) {
      return;
    }

    // Consent validation
    if (!$("[name=consent]", form)?.checked) {

      if (status) {
        status.textContent =
          "Please confirm contact consent.";
      }

      return;
    }

    // Honeypot spam protection
    if (data.website) {
      return;
    }

    if (submit) {
      submit.disabled = true;
    }

    if (status) {
      status.textContent =
        "Submitting your enquiry securely…";
    }

    try {

      // Confirm Supabase client availability
      const client = await (
        window.supabaseReady || Promise.resolve(null)
      );

      if (!client) {
        throw new Error(
          "Enquiry service is not configured. Please use the contact email listed on this website."
        );
      }

      // Preserve the same identifier after failed attempts.
      // This supports server-side idempotency.
      const submissionId =
        form.dataset.submissionId ||
        (form.dataset.submissionId = createSubmissionId());

      // Submit through the protected Supabase Edge Function.
      const { data: result, error } =
        await client.functions.invoke("submit-enquiry", {

          headers: {
            "Idempotency-Key": submissionId
          },

          body: {
            full_name: data.full_name,
            email: data.email,
            mobile: data.mobile,
            business_name: data.business_name,
            business_type: data.business_type,
            category: data.category,
            subject: data.subject,
            message: data.message,
            consent: true
          }

        });

      if (error) {
        throw error;
      }

      if (!result || result.ok !== true) {

        throw new Error(
          result?.message ||
          "The enquiry could not be completed."
        );

      }

      // Successful submission
      if (status) {

        status.textContent =
          `Enquiry received. Reference: ${result.reference}.`;

      }

      // Reset form and clear the previous idempotency key.
      // A new key will be generated on the next submission.
      form.reset();

      delete form.dataset.submissionId;

    } catch (error) {

      // Never expose raw server errors, API responses,
      // provider details or sensitive information in logs.
      console.error("[Enquiry] Submission failed.");

      if (status) {

        status.textContent =
          error?.message?.includes("not configured")
            ? error.message
            : "We could not confirm that your enquiry was saved. Please try again later or contact us directly.";

      }

      // Preserve submission ID after failure so a retry
      // can use the same idempotency key.

    } finally {

      if (submit) {
        submit.disabled = false;
      }

    }

  });

});
