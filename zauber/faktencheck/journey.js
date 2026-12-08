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
const candidate = progress.delia?.draft;
const draft = candidate && Array.isArray(candidate.answers) && candidate.answers.length === 14 &&
  candidate.answers.every(a => Array.isArray(a) && new Set(a).size === a.length && a.every(i => Number.isInteger(i) && i >= 0 && i < 4)) &&
  Number.isInteger(candidate.index) && candidate.index >= 0 && candidate.index < 14 ? candidate : null;
if (location.hash === "#gespeichert" && draft) {
  const notice = document.getElementById("journey-saved");
  notice.textContent = "Ihr Zwischenstand wurde gespeichert. Sie können in diesem Browser jederzeit weitermachen.";
  notice.hidden = false;
  history.replaceState(null, "", location.pathname + location.search);
}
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
}
if (draft) {
  document.getElementById("delia-status").textContent = completed ? "Geschafft! · Neuer Durchlauf begonnen" : "Begonnen";
  document.getElementById("delia-action").textContent = "Weiter →";
  document.getElementById("delia-action").setAttribute("aria-label","Faktencheck Delia fortsetzen");
}
