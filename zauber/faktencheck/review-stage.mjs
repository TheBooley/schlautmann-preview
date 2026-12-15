import {
  isPassed,
  mergeDraft,
  mergeFinished,
  readProgress,
  scoreStage,
  validStageData,
  validDraft,
  writeProgress,
} from "./review-engine.mjs";

const byId = id => document.getElementById(id);
const formatPercent = value => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 2 }).format(value);
let manifest;
let stage;
let questions = [];
let index = 0;
let answers = [];

function safeEntry(progress) {
  const entry = progress?.[stage.id];
  return entry && typeof entry === "object" && !Array.isArray(entry) ? entry : {};
}

function setIntro(text) {
  const container = byId("stage-intro");
  container.replaceChildren();
  if (typeof text !== "string" || !text.trim()) return;
  for (const paragraph of text.split(/\n\s*\n/).filter(part => part.length > 0)) {
    const element = document.createElement("p");
    element.textContent = paragraph;
    container.append(element);
  }
}

function renderHeader() {
  const pathParts = stage.path.split(" – ");
  byId("stage-path").textContent = pathParts.length > 1 ? pathParts[0] : "Faktencheck";
  byId("stage-name").textContent = pathParts.length > 1 ? pathParts.slice(1).join(" – ") : stage.path;
  byId("stage-number").textContent = `Faktencheck ${stage.stage} von ${manifest.totalStages}`;
  byId("stage-title").textContent = stage.title;
  byId("stage-count").textContent = `${questions.length} Fragen`;
  byId("quiz-progress").max = questions.length;
  document.title = `${stage.title} · Faktencheck`;
  byId("intro-title").textContent = stage.stage === 1 ? "Schön, dass Sie sich mit mir auf den Weg machen!" : stage.title;
  setIntro(stage.intro?.replace(/^Schön, dass Sie sich mit mir auf den Weg machen!\s*/, ""));
  const reviewNote = byId("stage-review-note");
  if (typeof stage.review === "string" && stage.review.trim()) {
    reviewNote.textContent = `${stage.status === "redaktioneller-entwurf" ? "Redaktioneller Entwurf. " : ""}${stage.review}`;
    reviewNote.hidden = false;
  }
}

function currentDraft() {
  const draft = safeEntry(readProgress()).draft;
  return validDraft(draft, questions, stage.questionVersion) ? draft : null;
}

function saveDraft() {
  const draft = { index, answers: answers.map(selected => [...selected]), questionVersion: stage.questionVersion };
  const progress = mergeDraft(readProgress(), stage.id, draft);
  const saved = writeProgress(progress);
  byId("quiz-save-status").textContent = saved
    ? "Ihr Zwischenstand wird in diesem Browser lokal gespeichert."
    : "Der Browser konnte den Zwischenstand nicht speichern. Sie können die Fragen weiterhin bearbeiten.";
  return saved;
}

function syncVisibleAnswers() {
  answers[index] = [...byId("quiz-choices").querySelectorAll("input")]
    .flatMap((element, itemIndex) => element.checked ? [itemIndex] : []);
}

function renderQuestion() {
  const question = questions[index];
  byId("quiz-progress-text").textContent = `Frage ${index + 1} von ${questions.length}`;
  byId("quiz-progress").value = index + 1;
  const title = byId("quiz-question-title");
  title.textContent = question.title;
  byId("quiz-prompt").textContent = question.prompt;
  byId("quiz-question").textContent = question.question;
  const anchor = byId("quiz-anchor");
  const approvedAnchors = new Set([
    "../../assets/zauber/urwaldmetapher.png",
    "../../assets/zauber/puzzleteile.webp",
    "../../assets/zauber/trauma-trichter.webp",
    "../../assets/zauber/faktencheck-preview/tasse.webp",
    "../../assets/zauber/faktencheck-preview/studio.webp",
    "../../assets/zauber/faktencheck-preview/mobile.webp",
    "../../assets/zauber/faktencheck-preview/sessel.webp",
    "../../assets/zauber/faktencheck-preview/garten.webp",
    "../../assets/zauber/faktencheck-preview/eva-haus.webp"
  ]);
  anchor.hidden = !approvedAnchors.has(question.anchor);
  if (anchor.hidden) anchor.removeAttribute("src");
  else anchor.src = question.anchor;
  const choices = byId("quiz-choices");
  choices.replaceChildren();
  question.options.forEach((option, optionIndex) => {
    const label = document.createElement("label");
    label.className = "quiz-choice";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = answers[index].includes(optionIndex);
    input.addEventListener("change", () => {
      syncVisibleAnswers();
      saveDraft();
      byId("quiz-error").textContent = "";
    });
    const text = document.createElement("span");
    text.textContent = option;
    label.append(input, text);
    choices.append(label);
  });
  byId("quiz-error").textContent = "";
  byId("quiz-prev").disabled = index === 0;
  byId("quiz-next").textContent = index === questions.length - 1 ? "Mein Ergebnis ansehen" : "Weiter";
  saveDraft();
  title.focus();
}

function start(resume = false) {
  const draft = resume ? currentDraft() : null;
  index = draft ? draft.index : 0;
  answers = draft
    ? draft.answers.map(selected => [...selected])
    : questions.map(() => []);
  byId("quiz-intro").hidden = true;
  byId("quiz-result").hidden = true;
  byId("quiz-work").hidden = false;
  renderQuestion();
}

function renderReview(score) {
  const review = byId("quiz-review");
  review.replaceChildren();
  questions.forEach((question, questionIndex) => {
    const perfect = score.scores[questionIndex] === 6;
    const details = document.createElement("details");
    details.className = "quiz-review-item";
    details.open = !perfect;

    const summary = document.createElement("summary");
    summary.className = "quiz-review-heading";
    const icon = document.createElement("span");
    icon.className = perfect ? "quiz-review-check" : "quiz-review-discover";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = perfect ? "✓" : "○";
    const heading = document.createElement("span");
    heading.className = "quiz-review-title";
    const title = document.createElement("strong");
    title.textContent = `Frage ${questionIndex + 1} – ${question.title}`;
    const status = document.createElement("span");
    status.className = "quiz-small";
    status.textContent = perfect ? "Vollständig richtig beantwortet" : "Nicht vollständig richtig beantwortet";
    heading.append(title, status);
    summary.append(icon, heading);
    details.append(summary);

    const body = document.createElement("div");
    body.className = "quiz-review-body";
    const context = document.createElement("p");
    context.textContent = question.prompt;
    const stem = document.createElement("p");
    const stemText = document.createElement("strong");
    stemText.textContent = question.question;
    stem.append(stemText);
    body.append(context, stem);
    const list = document.createElement("ul");
    question.options.forEach((option, optionIndex) => {
      const chosen = answers[questionIndex].includes(optionIndex);
      const correct = question.correct.includes(optionIndex);
      const state = correct ? (chosen ? "hit" : "missed") : (chosen ? "mistake" : "neutral");
      const item = document.createElement("li");
      item.className = `quiz-review-option ${state}`;
      const marker = document.createElement("span");
      marker.className = "quiz-review-mark";
      marker.setAttribute("aria-hidden", "true");
      marker.textContent = { hit: "✓", missed: "+", mistake: "×", neutral: "–" }[state];
      const screenReaderPrefix = document.createElement("span");
      screenReaderPrefix.className = "quiz-sr-only";
      screenReaderPrefix.textContent = {
        hit: "Zutreffend und gewählt: ",
        missed: "Zutreffend, nicht gewählt: ",
        mistake: "Nicht zutreffend und gewählt: ",
        neutral: "Nicht zutreffend, nicht gewählt: ",
      }[state];
      const optionText = document.createElement("span");
      optionText.textContent = option;
      item.append(marker, screenReaderPrefix, optionText);
      if (state === "missed") {
        const note = document.createElement("small");
        note.className = "quiz-missed-note";
        note.textContent = "Trifft ebenfalls zu";
        item.append(note);
      }
      list.append(item);
    });
    const feedback = document.createElement("p");
    feedback.textContent = question.feedback;
    const source = document.createElement("p");
    source.className = "quiz-source";
    const sourceLabel = document.createElement("strong");
    sourceLabel.textContent = "Zum Vertiefen: ";
    source.append(sourceLabel, document.createTextNode(question.source));
    body.append(list, feedback, source);
    details.append(body);
    review.append(details);
  });
}

function finish() {
  const score = scoreStage(questions, answers);
  const passed = isPassed(score.percent, stage.passPercent);
  const progress = mergeFinished(readProgress(), stage.id, score.percent, passed);
  const saved = writeProgress(progress);
  const allProgress = readProgress();
  const completed = manifest.stages.filter(item => allProgress[item.id]?.completed === true).length;
  const overallPercent = Math.round(completed / manifest.totalStages * 100);

  byId("quiz-work").hidden = true;
  byId("quiz-intro").hidden = true;
  byId("quiz-result").hidden = false;
  byId("quiz-achievement").hidden = !passed;
  byId("quiz-result-title").textContent = passed
    ? "Herzlichen Glückwunsch!"
    : "Ein paar Gedanken verdienen noch einen zweiten Blick.";
  byId("quiz-summary").textContent = `${formatPercent(score.percent)} %`;
  byId("quiz-message").textContent = passed
    ? "Sie haben diesen Faktencheck erfolgreich abgeschlossen. Die Erläuterungen und Buchverweise können Sie anschließend noch einmal in Ruhe ansehen."
    : "Schauen Sie sich die Erläuterungen in Ruhe an. Vielleicht begegnen Ihnen dabei noch ein paar neue Zusammenhänge.";
  byId("quiz-overall").textContent = `${completed} von ${manifest.totalStages} Faktenchecks geschafft · ${overallPercent} % Ihres Weges${saved ? "" : " · Der Browser konnte den Fortschritt nicht speichern."}`;
  byId("quiz-review-summary").textContent = `${score.scores.filter(value => value === 6).length} von ${questions.length} vollständig richtig beantwortet · ${questions.length - score.scores.filter(value => value === 6).length} noch einmal genauer ansehen`;
  renderReview(score);
  byId("quiz-result-title").focus();
}

async function loadStage() {
  const query = new URLSearchParams(location.search);
  const id = query.get("id") || (location.pathname.endsWith("/delia.html") ? "delia" : null);
  if (!id || !/^[a-z0-9-]+$/.test(id)) {
    throw new Error("Die angeforderte Etappe ist ungültig.");
  }
  const manifestResponse = await fetch("./data/manifest.json", { cache: "no-store", credentials: "same-origin" });
  if (!manifestResponse.ok) throw new Error("Die Etappenübersicht konnte nicht geladen werden.");
  manifest = await manifestResponse.json();
  if (manifest.schemaVersion !== 1 || manifest.totalStages !== 12 || manifest.totalQuestions !== 139
    || !Array.isArray(manifest.stages) || manifest.stages.length !== 12) {
    throw new Error("Die Review-Dateien sind unvollständig. Bitte die Vorschau später erneut öffnen.");
  }
  stage = manifest.stages.find(item => item.id === id);
  if (!stage) throw new Error("Diese Etappe wurde in der Review-Fassung nicht gefunden.");
  const dataResponse = await fetch(`./data/${encodeURIComponent(id)}.json`, { cache: "no-store", credentials: "same-origin" });
  if (!dataResponse.ok) throw new Error("Die Fragen dieser Etappe konnten nicht geladen werden.");
  const data = await dataResponse.json();
  if (!validStageData(data, stage)) {
    throw new Error("Die Quelldaten dieser Etappe sind unvollständig oder ungültig.");
  }
  questions = data.questions;
  stage = { ...stage, ...data };
  renderHeader();
  const draft = currentDraft();
  if (draft) {
    byId("quiz-start").textContent = "Weiter auf meinem Weg";
    byId("quiz-new").hidden = false;
  }
  byId("stage-loading").hidden = true;
  byId("quiz-intro").hidden = false;
}

byId("quiz-start").addEventListener("click", () => start(true));
byId("quiz-new").addEventListener("click", () => start(false));
byId("quiz-prev").addEventListener("click", () => {
  if (index > 0) {
    syncVisibleAnswers();
    index -= 1;
    renderQuestion();
  }
});
byId("quiz-next").addEventListener("click", () => {
  syncVisibleAnswers();
  if (!answers[index].length) {
    byId("quiz-error").textContent = "Wählen Sie bitte mindestens eine Antwort aus.";
    return;
  }
  if (index < questions.length - 1) {
    index += 1;
    renderQuestion();
  } else {
    finish();
  }
});
byId("quiz-save-exit").addEventListener("click", () => {
  syncVisibleAnswers();
  if (saveDraft()) location.assign("./index.html#gespeichert");
});
byId("quiz-retry").addEventListener("click", () => start(false));

loadStage().catch(error => {
  byId("stage-loading").hidden = true;
  byId("stage-error-message").textContent = error instanceof Error ? error.message : "Die Review-Fassung konnte nicht geladen werden.";
  byId("stage-error").hidden = false;
});
