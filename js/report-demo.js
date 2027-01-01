(() => {
  const yearEl = document.getElementById("msa-copyright-year");
  if (yearEl) {
    const currentYear = new Date().getFullYear();
    if (currentYear > 2026) yearEl.textContent = `2026–${currentYear}`;
  }

  const dialog = document.getElementById("msa-proto-dialog");
  const triggerLabel = document.getElementById("msa-proto-trigger");
  if (!dialog || !triggerLabel) return;

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-demo-modal]");
    if (!trigger) return;
    triggerLabel.textContent = trigger.getAttribute("data-demo-modal") || "cta";
  });
})();


(() => {
  const copyBtn = document.getElementById("msa-copy-link");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async () => {
    const url = window.location.href;
    const originalText = copyBtn.textContent;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        const helper = document.createElement("textarea");
        helper.value = url;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        helper.remove();
      }
      copyBtn.textContent = "Copied!";
    } catch (_) {
      copyBtn.textContent = "Copy failed";
    }
    window.setTimeout(() => {
      copyBtn.textContent = originalText;
    }, 1800);
  });
})();

(() => {
  const form = document.getElementById("msa-demo-inquiry-form");
  const statusEl = document.getElementById("msa-inq-status");
  const triggerEl = document.getElementById("msa-proto-trigger");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = (form.elements.name?.value || "").trim();
    const email = (form.elements.email?.value || "").trim();
    const destination = form.elements.destination?.value || "Global";
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !emailValid) {
      statusEl.style.color = "#B80016";
      statusEl.textContent = "Please enter your name and a valid email address.";
      return;
    }

    const context = triggerEl ? triggerEl.textContent : "appointment";
    statusEl.style.color = "#0A1F4D";
    statusEl.textContent = `Demo recorded for ${name} (${context}, ${destination}). No backend data was stored.`;
    form.reset();
  });
})();
