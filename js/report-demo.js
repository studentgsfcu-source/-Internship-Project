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
