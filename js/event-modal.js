(() => {
  const grid = document.getElementById("msa-events-grid");
  const dialog = document.getElementById("msa-event-detail-dialog");
  const closeBtn = document.getElementById("msa-detail-close");
  if (!grid || !dialog || typeof dialog.showModal !== "function") return;

  let eventsCache = [];
  fetch("./data/events.json", { cache: "no-store" })
    .then((res) => (res.ok ? res.json() : []))
    .then((data) => {
      if (Array.isArray(data)) eventsCache = data;
    })
    .catch(() => {});

  const openForCard = (card) => {
    const titleEl = card.querySelector("h3, .msa-card__title");
    const titleText = (titleEl ? titleEl.textContent : "").trim();
    const matched = eventsCache.find((ev) => ev && ev.title && ev.title.trim() === titleText);

    document.getElementById("msa-detail-type").textContent = matched?.type || "Event Preview";
    document.getElementById("msa-detail-title").textContent = matched?.title || titleText || "Event Details";
    document.getElementById("msa-detail-desc").textContent =
      matched?.description || (card.textContent || "").trim().slice(0, 260);

    const speakers = Array.isArray(matched?.speakers) && matched.speakers.length
      ? `Speakers: ${matched.speakers.join(", ")}`
      : "Speakers: MSA Counseling Team";
    document.getElementById("msa-detail-speakers").textContent = speakers;

    const meta = document.getElementById("msa-detail-meta");
    const chips = [
      matched?.format,
      matched?.timezone,
      ...(Array.isArray(matched?.countries) ? matched.countries : [])
    ].filter(Boolean);
    meta.innerHTML = chips
      .map((c) => `<span class="msa-detail-chip">${String(c).replace(/[<>&"]/g, "")}</span>`)
      .join("");

    dialog.showModal();
  };

  grid.addEventListener("click", (event) => {
    if (event.target.closest("a, button")) return;
    const card = event.target.closest("article, .msa-card, [data-tilt-card]");
    if (card) openForCard(card);
  });

  closeBtn?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();
