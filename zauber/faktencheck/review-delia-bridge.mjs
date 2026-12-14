import { readProgress } from "./review-engine.mjs";

const target = document.getElementById("quiz-overall");
if (target) {
  let stageIds = [];
  let lastText = "";
  const update = () => {
    if (!stageIds.length || target.textContent.includes("konnte den Fortschritt nicht speichern")) return;
    const progress = readProgress();
    const completed = stageIds.filter(id => progress[id]?.completed === true).length;
    const percent = Math.round(completed / stageIds.length * 100);
    const text = `${completed} von ${stageIds.length} Faktenchecks geschafft · ${percent} % Ihres Weges`;
    if (target.textContent !== text && text !== lastText) {
      lastText = text;
      target.textContent = text;
    }
  };

  const observer = new MutationObserver(update);
  observer.observe(target, { childList: true, characterData: true, subtree: true });
  window.addEventListener("storage", update);

  fetch("./data/manifest.json", { cache: "no-store", credentials: "same-origin" })
    .then(response => {
      if (!response.ok) throw new Error("manifest unavailable");
      return response.json();
    })
    .then(manifest => {
      stageIds = Array.isArray(manifest.stages) ? manifest.stages.map(stage => stage.id) : [];
      update();
    })
    .catch(() => observer.disconnect());
}
