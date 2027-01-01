(() => {
  const params = new URLSearchParams(window.location.search);
  if (params.get("audit") !== "1") return;

  fetch("./data/events.json", { cache: "no-store" })
    .then((res) => res.json())
    .then((items) => {
      if (!Array.isArray(items)) {
        console.warn("[MSA Schema Audit] events.json is not an array.");
        return;
      }
      const issues = [];
      items.forEach((ev, idx) => {
        const missing = ["id", "title", "startDateTime", "endDateTime", "format"].filter((k) => !ev?.[k]);
        if (missing.length) issues.push({ index: idx, id: ev?.id || "(no id)", missing });
        if (ev?.format && !["online", "in-person"].includes(ev.format)) {
          issues.push({ index: idx, id: ev.id, invalidFormat: ev.format });
        }
      });
      console.group("[MSA Schema Audit]");
      console.log("Total records:", items.length);
      console.log("Issues found:", issues.length, issues);
      console.groupEnd();
    })
    .catch((err) => console.error("[MSA Schema Audit] Failed:", err));
})();
