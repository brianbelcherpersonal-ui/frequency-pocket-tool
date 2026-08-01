(() => {
  const SESSION_KEY = "ws_user_session";

  const form = document.getElementById("entry-form");
  const firstName = document.getElementById("first-name");
  const lastName = document.getElementById("last-name");
  const email = document.getElementById("email");
  const errorEl = document.getElementById("entry-error");

  function showError(message) {
    errorEl.hidden = !message;
    errorEl.textContent = message || "";
  }

  function isValidEmail(value) {
    const trimmed = String(value || "").trim();
    // Practical validation: local@domain.tld with no spaces
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(trimmed);
  }

  // If they already signed in, skip straight to last intent unless they force the form
  try {
    const existing = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "null");
    const params = new URLSearchParams(window.location.search);
    if (existing && existing.email && !params.has("edit")) {
      const mode = existing.intent || "frequency";
      window.location.replace(`app.html?mode=${encodeURIComponent(mode)}`);
    }
  } catch (_) {
    /* ignore bad session */
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    showError("");

    const first = firstName.value.trim();
    const last = lastName.value.trim();
    const mail = email.value.trim();
    const intentInput = form.querySelector('input[name="intent"]:checked');
    const intent = intentInput ? intentInput.value : "";

    if (!first) {
      showError("Please enter your first name.");
      firstName.focus();
      return;
    }
    if (!last) {
      showError("Please enter your last name.");
      lastName.focus();
      return;
    }
    if (!isValidEmail(mail)) {
      showError("Please enter a valid email address (example: name@company.com).");
      email.focus();
      return;
    }
    if (!intent) {
      showError("Choose what you’d like to do first.");
      return;
    }

    const session = {
      firstName: first,
      lastName: last,
      email: mail,
      intent,
      startedAt: new Date().toISOString(),
    };

    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    window.location.href = `app.html?mode=${encodeURIComponent(intent)}`;
  });

  firstName.focus();
})();
