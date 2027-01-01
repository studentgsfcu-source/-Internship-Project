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
