const progressKey = "zauber-faktencheck-progress-v1";
function readProgress() {
  try {
    const value = JSON.parse(localStorage.getItem(progressKey) || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}
function writeProgress(value) {
  try { localStorage.setItem(progressKey, JSON.stringify(value)); return true; } catch { return false; }
}
const progress = readProgress();
const completed = progress.delia?.completed === true;
const draft = progress.delia?.draft;
if (completed) {
  document.getElementById("journey-celebration").hidden = false;
  document.getElementById("journey-percent").textContent = "8 %";
  document.getElementById("journey-count").textContent = "1 von 12 Faktenchecks geschafft";
  document.getElementById("journey-bar").value = 1;
  document.getElementById("delia-stop").classList.add("path-completed");
  document.querySelector("#delia-stop .path-status").textContent = "✓";
  document.getElementById("delia-status").textContent = "Geschafft!";
  document.getElementById("delia-action").textContent = "Erneut ansehen →";
  document.getElementById("delia-action").setAttribute("aria-label","Faktencheck Delia erneut bearbeiten");
} else if (draft && Array.isArray(draft.answers) && draft.answers.some(a => Array.isArray(a) && a.length)) {
  document.getElementById("delia-status").textContent = "Begonnen";
  document.getElementById("delia-action").textContent = "Weiter →";
  document.getElementById("delia-action").setAttribute("aria-label","Faktencheck Delia fortsetzen");
}
