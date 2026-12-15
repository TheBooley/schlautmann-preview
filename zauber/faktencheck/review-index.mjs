import { readProgress } from "./review-engine.mjs";

const byId = id => document.getElementById(id);
const formatPercent = value => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 }).format(value);

function stageHref(stage) {
  return `stage.html?id=${encodeURIComponent(stage.id)}`;
}

function pathClass(path) {
  if (path.includes("Pfad 2")) return "path-neuro";
  if (path.includes("Pfad 3")) return "path-mental";
  if (path.includes("Pfad 4")) return "path-emotion";
  return "path-identity";
}

function asEntry(progress, id) {
  const entry = progress?.[id];
  return entry && typeof entry === "object" && !Array.isArray(entry) ? entry : {};
}

function renderStages(stages, progress) {
  const container = byId("journey-paths");
  const loading = byId("journey-loading");
  loading?.remove();
  container.replaceChildren();

  const knowledge = document.createElement("section");
  knowledge.className = "path-group path-knowledge";
  const knowledgeHeading = document.createElement("h2");
  knowledgeHeading.textContent = "Pfad 1 – Wissen";
  const knowledgeText = document.createElement("p");
  knowledgeText.className = "quiz-small";
  knowledgeText.textContent = "Wissen ist die Grundlage unseres Lernens. Die Faktenchecks richten den Blick auf die Voraussetzungen, die Kindern helfen, Wissen aufzunehmen und zu nutzen. Deshalb gibt es für diesen Pfad keinen eigenen Faktencheck.";
  knowledge.append(knowledgeHeading, knowledgeText);
  container.append(knowledge);

  const groups = [];
  const groupByPath = new Map();
  for (const stage of stages) {
    let group = groupByPath.get(stage.path);
    if (!group) {
      group = { path: stage.path, stages: [] };
      groupByPath.set(stage.path, group);
      groups.push(group);
    }
    group.stages.push(stage);
  }

  for (const group of groups) {
    const section = document.createElement("section");
    section.className = `path-group ${pathClass(group.path)}`;
    const heading = document.createElement("h2");
    heading.textContent = group.path;
    section.append(heading);

    const list = document.createElement("ol");
    list.className = "path-stops";
    list.start = group.stages[0].stage;
    for (const stage of group.stages) {
      const entry = asEntry(progress, stage.id);
      const completed = entry.completed === true;
      const draft = entry.draft?.questionVersion === stage.questionVersion;
      const best = Number.isFinite(entry.best) ? Math.min(100, Math.max(0, entry.best)) : 0;
      const href = stageHref(stage);
      const item = document.createElement("li");
      item.className = completed ? "path-completed" : (draft ? "path-in-progress" : "");

      const status = document.createElement("span");
      status.className = "path-status";
      status.setAttribute("aria-hidden", "true");
      status.textContent = completed ? "✓" : "○";

      const description = document.createElement("div");
      const title = document.createElement("a");
      title.href = href;
      title.textContent = stage.title;
      const detail = document.createElement("span");
      detail.className = "quiz-small";
      const editorialStatus = stage.status === "redaktioneller-entwurf" ? "Redaktioneller Entwurf" : stage.status;
      detail.textContent = `${stage.questionCount} Fragen · ${editorialStatus} · ${completed ? "Geschafft!" : (draft ? "Begonnen" : "Jetzt entdecken")}`;
      description.append(title, detail);

      const percent = document.createElement("span");
      percent.className = "review-stage-percent";
      percent.textContent = `${formatPercent(best)} %`;
      percent.setAttribute("aria-label", `Bester Stand: ${formatPercent(best)} Prozent`);

      const action = document.createElement("a");
      action.className = "path-action";
      action.href = href;
      action.textContent = completed ? "Erneut ansehen →" : (draft ? "Weiter →" : "Starten →");
      action.setAttribute("aria-label", `Faktencheck ${stage.title} ${completed ? "erneut ansehen" : (draft ? "fortsetzen" : "starten")}`);
      item.append(status, description, percent, action);
      list.append(item);
    }
    section.append(list);
    container.append(section);
  }
  container.setAttribute("aria-busy", "false");
}

function updateOverall(stages, progress) {
  const completed = stages.filter(stage => asEntry(progress, stage.id).completed === true).length;
  const percent = Math.round(completed / stages.length * 100);
  byId("journey-percent").textContent = `${percent} %`;
  byId("journey-count").textContent = `${completed} von ${stages.length} Faktenchecks erfolgreich abgeschlossen`;
  const bar = byId("journey-bar");
  bar.max = stages.length;
  bar.value = completed;
  const celebration = byId("journey-celebration");
  celebration.hidden = completed === 0;
  byId("journey-certificate-preview-note").hidden = completed !== stages.length || completed === 0;
  if (completed === stages.length && completed > 0) {
    celebration.textContent = "✧ Wissen, das bleibt. Das haben Sie großartig gemacht! Ihr Zertifikat ist bereit!";
  } else if (percent >= 51) {
    celebration.textContent = `✧ Weiter so! ${percent} % sind geschafft!`;
  } else {
    celebration.textContent = "✧ Ein Stück des Weges ist geschafft!";
  }
}

async function init() {
  const error = byId("journey-error");
  try {
    const response = await fetch("./data/manifest.json", { cache: "no-store", credentials: "same-origin" });
    if (!response.ok) throw new Error("Die Etappenübersicht konnte nicht geladen werden.");
    const manifest = await response.json();
    if (manifest.schemaVersion !== 1 || manifest.totalStages !== 12 || manifest.totalQuestions !== 139
      || !Array.isArray(manifest.stages) || manifest.stages.length !== 12) {
      throw new Error("Die Review-Dateien sind unvollständig. Bitte die Vorschau später erneut öffnen.");
    }
    const ids = new Set();
    for (const stage of manifest.stages) {
      if (typeof stage.id !== "string" || !/^[a-z0-9-]+$/.test(stage.id) || ids.has(stage.id)
        || typeof stage.title !== "string" || typeof stage.path !== "string" || !Number.isInteger(stage.questionCount)) {
        throw new Error("Die Etappenübersicht ist ungültig. Bitte die Vorschau später erneut öffnen.");
      }
      ids.add(stage.id);
    }
    const progress = readProgress();
    renderStages(manifest.stages, progress);
    updateOverall(manifest.stages, progress);
    if (location.hash === "#gespeichert") {
      const notice = byId("journey-saved");
      notice.textContent = "Ihr Zwischenstand wurde gespeichert. Sie können in diesem Browser jederzeit weitermachen.";
      notice.hidden = false;
      history.replaceState(null, "", location.pathname + location.search);
    }
  } catch (cause) {
    containerError(error, cause instanceof Error ? cause.message : "Die Review-Fassung konnte nicht geladen werden.");
  }
}

function containerError(target, message) {
  target.textContent = message;
  target.hidden = false;
  byId("journey-paths").setAttribute("aria-busy", "false");
  byId("journey-loading")?.remove();
}

init();
