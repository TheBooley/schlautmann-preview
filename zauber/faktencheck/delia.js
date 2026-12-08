// Faktencheck Delia – verfügbare erste Etappe.
const questions = [
  {
    "title": "Wenn ein Wort immer wieder anders aussieht …",
    "prompt": "Ein Kind schreibt dasselbe Wort innerhalb eines Textes auf unterschiedliche Weise.",
    "question": "Welche fachlichen Schlussfolgerungen sind berechtigt?",
    "options": [
      "Das Wortbild ist möglicherweise noch nicht sicher gespeichert.",
      "Die wechselnden Fehler belegen eine Legasthenie.",
      "Eine qualitative Fehleranalyse ist sinnvoll.",
      "Die Fehler sprechen für eine isolierte orthographische Schwäche."
    ],
    "correct": [
      0,
      2
    ],
    "feedback": "Gerade die wechselnde Schreibweise eines Wortes ist interessant. Sie gibt uns einen Anlass, genauer hinzuschauen: Auf welche Strategien greift das Kind bereits sicher zurück? Wo fehlt es noch an Stabilität? Ein einzelnes Fehlermuster reicht allerdings weder für eine Diagnose noch für die eindeutige Zuordnung zu einer Rechtschreibstrategie.",
    "source": "Deep Dive: Legastheniesymptome erkennen, ab S. 56."
  },
  {
    "title": "Wenn Rechtschreibfehler längst nicht mehr das einzige Problem sind …",
    "prompt": "Primär- und Sekundärsymptomatik – zwei Begriffe, die für unsere Hilfeplanung durchaus einen Unterschied machen.",
    "question": "Was trifft auf eine Sekundärsymptomatik zu?",
    "options": [
      "Sie kann die Primärsymptomatik verstärken.",
      "Sie ist die zeitlich zuletzt beobachtete Auffälligkeit.",
      "Sie kann einen eigenen therapeutischen Handlungsbedarf entwickeln.",
      "Sie kann auch nach einer Verbesserung der Primärsymptomatik fortbestehen."
    ],
    "correct": [
      0,
      2,
      3
    ],
    "feedback": "Sekundär entstanden bedeutet nicht automatisch zweitrangig. Selbst wenn sich die Rechtschreibleistung verbessert, verschwinden Selbstzweifel und Versagensängste nicht zwangsläufig mit den Rechtschreibfehlern. Und die Reihenfolge, in der wir Auffälligkeiten bemerken, sagt uns noch nichts über deren tatsächliche Entstehung.",
    "source": "Deep Dive: Sekundärsymptomatik, ab S. 58."
  },
  {
    "title": "Legasthenie, LRS, Lernentwicklungsstörung – mehr als eine Frage der Begrifflichkeit?",
    "prompt": "Die Begriffe werden in der Fachliteratur nicht immer einheitlich verwendet.",
    "question": "Welche Aussagen treffen zu?",
    "options": [
      "LRS bezeichnet fachübergreifend eine einheitlich definierte Ursache.",
      "Die ICD-11 ordnet Lernentwicklungsstörungen den neuronalen Entwicklungsstörungen zu.",
      "Ein isoliertes Rechtschreibproblem setzt eine Lesebeeinträchtigung voraus.",
      "Ähnliche Symptome können unterschiedliche Entstehungsbedingungen haben."
    ],
    "correct": [
      1,
      3
    ],
    "feedback": "Für unsere Arbeit ist nicht allein entscheidend, welchen Namen wir einer Schwierigkeit geben. Interessant wird es dort, wo wir ihre Entstehungsbedingungen verstehen und daraus eine passende Hilfe ableiten. Die ICD-11 berücksichtigt unterschiedliche Bereiche von Lernentwicklungsstörungen. Und nicht jedes Kind mit Rechtschreibproblemen hat zugleich Schwierigkeiten beim Lesen.",
    "source": "Legasthenie / LRS: Was ist das überhaupt?, S. 30–36."
  },
  {
    "title": "Ein Prozentrang von 35 – eigentlich doch gar nicht so schlecht, oder?",
    "prompt": "Ein Kind erreicht in einem Rechtschreibtest einen Prozentrang von 35. Gleichzeitig zeigt es einen erheblichen schulbezogenen Leidensdruck.",
    "question": "Welche Schlussfolgerungen lassen diese Informationen zu?",
    "options": [
      "Ein hoher Kompensationsaufwand ist denkbar.",
      "Eine emotionale Ursache ist wahrscheinlicher als eine neurobiologische.",
      "Testleistung und Leidensdruck erfassen unterschiedliche Aspekte.",
      "Der Leidensdruck ist nachweislich eine Folge der Rechtschreibprobleme."
    ],
    "correct": [
      0,
      2
    ],
    "feedback": "Der Prozentrang verrät uns, wo ein Kind im Vergleich zur Normgruppe steht – nicht aber, wie viel Kraft es kostet, dort zu stehen. Testleistung und Belastungserleben liefern unterschiedliche Informationen, die wir bei der Hilfeplanung zusammenführen. Über die Ursachen der emotionalen Belastung wissen wir anhand dieser beiden Informationen noch zu wenig.",
    "source": "Diagnose – Delias Befunderhebung, ab S. 40; Fachliche Learnings, S. 71."
  },
  {
    "title": "Was uns ein Rechtschreibtest über die Fehler hinaus verrät",
    "prompt": "Zwei Kinder erreichen in der Hamburger Schreibprobe vergleichbare Gesamtleistungen.",
    "question": "Welche Information liefert uns die Auswertung der Rechtschreibstrategien unmittelbar?",
    "options": [
      "Die Ausprägung der akustischen Differenzierung.",
      "Die Ausprägung der einzelnen Rechtschreibstrategien.",
      "Die allgemeine Leseleistung.",
      "Den individuellen Kompensationsaufwand."
    ],
    "correct": [
      1
    ],
    "feedback": "Zwei vergleichbare Testergebnisse bedeuten noch lange nicht zwei vergleichbare Lernwege. Die HSP ermöglicht uns neben der quantitativen Einordnung auch einen Blick auf die Ausprägung der Rechtschreibstrategien. Das ist für die Förderplanung besonders wertvoll. Wie ein Kind Laute unterscheidet, wie sicher es liest oder wie viel Kraft es für seine Leistung aufbringt, erfahren wir durch diese Strategieauswertung hingegen nicht unmittelbar.",
    "source": "Symptome: Delias Lese-Rechtschreibtest, ab S. 48."
  },
  {
    "title": "Gesunde Ohren – und trotzdem verhören?",
    "prompt": "Ein Kind hört die beiden Wörter „Kasse“ und „Gasse“. Obwohl sein Hörvermögen unauffällig ist, fällt es ihm schwer, die unterschiedlichen Anfangslaute auseinanderzuhalten.",
    "question": "Welche Teilleistung steht hier besonders im Fokus?",
    "options": [
      "Akustisches Gedächtnis",
      "Akustische Differenzierung",
      "Akustische Serialität",
      "Optische Differenzierung"
    ],
    "correct": [
      1
    ],
    "feedback": "Hier geht es weder um das Behalten von Lauten noch um ihre Reihenfolge, sondern um das Unterscheiden ähnlich klingender Laute. Ein gesundes Ohr allein verrät uns noch nicht, wie sicher das Gehörte weiterverarbeitet wird.",
    "source": "Deep Dive: Teilleistungen bei LRS, ab S. 41."
  },
  {
    "title": "Ein Blick in Delias Urwald",
    "prompt": "Erinnern Sie sich an die verschiedenen Teilleistungen, die beim Schreiben eines Diktats zusammenspielen?",
    "question": "Welche Zuordnungen sind korrekt?",
    "options": [
      "Lautreihenfolgen erfassen – akustische Serialität",
      "Gesehene Wortbilder behalten – optisches Gedächtnis",
      "Ähnliche Laute unterscheiden – akustisches Gedächtnis",
      "Gehörte Informationen behalten – akustisches Gedächtnis"
    ],
    "correct": [
      0,
      1,
      3
    ],
    "feedback": "Unterscheiden, behalten und Reihenfolgen erfassen – drei unterschiedliche Anforderungen an unsere Wahrnehmungsverarbeitung. Für eine gezielte Förderung lohnt es sich, diese Bereiche auseinanderzuhalten. Erst dann wissen wir, an welcher Stelle in unserem metaphorischen Urwald wir die Machete schwingen möchten.",
    "source": "Deep Dive: Teilleistungen bei LRS, S. 41–45.",
    "anchor": "../../assets/zauber/urwaldmetapher.png"
  },
  {
    "title": "Viel Sahne, wenig Eis – funktioniert das?",
    "prompt": "Erinnern Sie sich an unseren Rechtschreib-Eisbecher?",
    "question": "Welche Zuordnungen sind korrekt?",
    "options": [
      "Laut-Buchstaben-Zuordnung – alphabetische Strategie",
      "Großschreibung von Nomen – morphematische Strategie",
      "Wortbausteine erkennen – morphematische Strategie",
      "Lautgetreues Verschriften – orthographische Strategie"
    ],
    "correct": [
      0,
      2
    ],
    "feedback": "Die alphabetische Strategie bildet unsere Eiskugel. Die orthographische Strategie, zu der beispielsweise die Großschreibung von Nomen gehört, ist unsere Sahne. Und die Mokkabohne? Das ist die morphematische Strategie. Nehmen wir beispielsweise das Wort Unfreundlichkeit: Wer dessen einzelne Bausteine erkennt, hat bereits ein wertvolles Werkzeug für den Umgang mit komplexeren Wörtern.",
    "source": "Fachliche Learnings – Delia und die Legasthenie, S. 72.",
  },
  {
    "title": "Wenn die Basis noch wackelt",
    "prompt": "Ein Kind kennt zahlreiche Rechtschreibregeln, verschriftet aber selbst einfache lautgetreue Wörter noch unsicher.",
    "question": "Was lässt sich daraus für die Förderplanung ableiten?",
    "options": [
      "Die alphabetische Strategie verdient besondere Aufmerksamkeit.",
      "Das vorhandene Regelwissen belegt eine sichere alphabetische Basis.",
      "Die Rechtschreibstrategien können unterschiedlich weit entwickelt sein.",
      "Die Kenntnis der Regeln belegt deren automatisierte Anwendung."
    ],
    "correct": [
      0,
      2
    ],
    "feedback": "Wissen und sichere Anwendung sind nicht dasselbe. Ein Kind kann bereits einiges an Regelwissen erworben haben, während ihm die alphabetische Strategie noch viel Kraft abverlangt. Genau deshalb lohnt sich der Blick auf das Fundament unseres Eisbechers. Die Förderung sollte dort ansetzen, wo das Kind Unterstützung für seinen weiteren Strategieaufbau benötigt.",
    "source": "Symptome: Delias Lese-Rechtschreibtest, ab S. 48; Fachliche Learnings, S. 72."
  },
  {
    "title": "Nachhilfe oder Lerntherapie?",
    "prompt": "Erinnern Sie sich an Rita und Delia? Beide haben schulische Schwierigkeiten, brauchen aber ganz unterschiedliche Unterstützung.",
    "question": "Welche Befunde sprechen eher für den neurobiologischen Pfad als für den reinen Wissenspfad?",
    "options": [
      "Diagnostisch auffällige phonologische Verarbeitung",
      "Wissenslücken infolge längerer Fehlzeiten",
      "Anhaltende Schwierigkeiten beim lautgetreuen Schreiben trotz verstandener Laut-Buchstaben-Zuordnung",
      "Fehlendes Wissen über Rechtschreibregeln"
    ],
    "correct": [
      0,
      2
    ],
    "feedback": "Rita braucht vor allem Zugang zu Wissen. Delia hingegen braucht Unterstützung bei den Voraussetzungen, unter denen sie dieses Wissen erwerben und anwenden kann. Natürlich wird auch in der Lerntherapie erklärt und geübt. Der entscheidende Unterschied liegt nicht allein in der Tätigkeit, sondern darin, auf welcher Ebene wir ansetzen.",
    "source": "Pfad 1: Der Wissenspfad – Rita, S. 296–297; Pfad 2: Der neurobiologische Weg, S. 297–298."
  },
  {
    "title": "Was braucht dieses Kind gerade wirklich?",
    "prompt": "Ein Kind macht lerntherapeutisch erste fachliche Fortschritte. Dennoch reagiert es beim Schreiben weiterhin mit großer Anspannung und Versagensangst.",
    "question": "Welche Überlegungen sind für die weitere Begleitung sinnvoll?",
    "options": [
      "Die emotionale Belastung schließt einen fachlichen Lernfortschritt aus.",
      "Die emotionale Stabilisierung kann ein eigener Förderschwerpunkt sein.",
      "Die fachlichen Fortschritte sprechen gegen einen weiteren emotionalen Unterstützungsbedarf.",
      "Eine ergänzende psychotherapeutische Begleitung kann angezeigt sein."
    ],
    "correct": [
      1,
      3
    ],
    "feedback": "Wie schön wäre es, wenn sich mit jedem richtig geschriebenen Wort auch ein bisschen Versagensangst verabschieden würde. Leider funktioniert Entwicklung nicht immer so geradlinig. Manchmal braucht ein Kind neben der fachlichen Förderung einen ganz eigenen Raum für seine emotionalen Erfahrungen. Welche Unterstützung hier sinnvoll ist, hängt von seiner individuellen Situation ab.",
    "source": "Warum legasthene Kinder oft (auch) Anderes brauchen, ab S. 62."
  },
  {
    "title": "Zwei Lernorte, ein Kind",
    "prompt": "Die Lehrkraft beobachtet im Unterricht andere Schwierigkeiten als die Lerntherapeutin im geschützten Einzelsetting.",
    "question": "Welchen fachlichen Nutzen kann der Austausch haben?",
    "options": [
      "Kontextabhängige Unterschiede werden sichtbar.",
      "Die unterschiedlichen Beobachtungen lassen sich zu einem umfassenderen Bild verbinden.",
      "Die Beobachtungen erlauben bereits eine eindeutige Ursachenzuordnung.",
      "Fördermaßnahmen können besser aufeinander abgestimmt werden."
    ],
    "correct": [
      0,
      1,
      3
    ],
    "feedback": "Ein Kind zeigt uns nicht in jedem Umfeld dieselben Fähigkeiten und Schwierigkeiten. Was im geschützten Setting gelingt, kann unter den Anforderungen des Schulalltags noch schwerfallen. Gerade die Unterschiede zwischen den Beobachtungen sind deshalb wertvoll. Sie helfen uns, die Bedingungen erfolgreichen Lernens besser zu verstehen.",
    "source": "Fachliche Learnings – Delia und die Legasthenie, S. 72."
  },
  {
    "title": "Fair ist nicht immer gleich",
    "prompt": "Ein Kind erhält aufgrund seiner Rechtschreibproblematik bei bestimmten schulischen Aufgaben mehr Bearbeitungszeit.",
    "question": "Was kann dieser Nachteilsausgleich leisten?",
    "options": [
      "Die zugrunde liegende Lernproblematik therapeutisch bearbeiten.",
      "Erschwerte Bedingungen bei der Leistungsdarstellung ausgleichen.",
      "Den Förderbedarf anhand der gewährten Zusatzzeit bestimmen.",
      "Den zeitbedingten Leistungsdruck reduzieren."
    ],
    "correct": [
      1,
      3
    ],
    "feedback": "Der Nachteilsausgleich verändert die Bedingungen, unter denen ein Kind seine Leistung zeigen kann. Er verändert nicht automatisch dessen Lernvoraussetzungen. Genau darin liegt der Unterschied zwischen einem Nachteilsausgleich und einer gezielten Förderung. Beide können für dasselbe Kind wertvoll sein.",
    "source": "Fachliche Learnings – Delia und die Legasthenie, S. 72."
  },
  {
    "title": "Was kostet eine Förderstunde eigentlich?",
    "prompt": "Zwei lerntherapeutische Praxen bieten eine vergleichbare Monatspauschale an. Sind die Angebote deshalb auch vergleichbar?",
    "question": "Welche Informationen fehlen uns für einen sinnvollen Vergleich?",
    "options": [
      "Der Umfang der vereinbarten Förderzeit.",
      "Die Ferien- und Ausfallregelungen.",
      "Die enthaltenen Zusatzleistungen.",
      "Die vereinbarte Vertragslaufzeit."
    ],
    "correct": [
      0,
      1,
      2,
      3
    ],
    "feedback": "Eine Monatspauschale allein verrät uns erstaunlich wenig darüber, welche Leistungen eine Familie dafür erhält. Förderzeit, Ferienregelungen, Elterngespräche, Berichte und weitere Leistungen können einen erheblichen Unterschied machen. Auch die Vertragslaufzeit lohnt einen Blick: Wie lange bindet sich die Familie an das Angebot?",
    "source": "Delias Start als Privatzahler, S. 28–30; Checkliste Anbieter – Vergleich, ab S. 342."
  }
];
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
const passRate = .8;
function scoreQuestion(q, selected) {
  const right = selected.filter(i => q.correct.includes(i)).length;
  const wrong = selected.length - right;
  const distractors = q.options.length - q.correct.length;
  // All-correct questions have no distractors; selecting all is then the correct solution.
  return Math.max(0, right * 6 / q.correct.length - (distractors ? wrong * 6 / distractors : 0));
}
const byId = id => document.getElementById(id);
const format = n => new Intl.NumberFormat("de-DE", {maximumFractionDigits: 2}).format(n);
function node(tag, value, className) {
  const el = document.createElement(tag);
  if (value) el.textContent = value;
  if (className) el.className = className;
  return el;
}
function initQuiz() {
  // Direct review links for the development preview only; never persist test data.
  const previewMode = location.hostname === "preview.schlautmann.net"
    ? new URLSearchParams(location.search).get("ansicht") : null;
  const match = /^(frage|auswertung)-(\d{1,2})$/.exec(previewMode || "");
  const previewIndex = match && Number(match[2]) >= 1 && Number(match[2]) <= questions.length ? Number(match[2]) - 1 : null;
  const previewQuestion = match?.[1] === "frage" ? previewIndex : null;
  const previewReview = match?.[1] === "auswertung" ? previewIndex : null;
  const isPreview = previewQuestion !== null || previewReview !== null;
  let index = 0;
  let answers = questions.map(() => []);
  const intro = byId("quiz-intro"), work = byId("quiz-work"), result = byId("quiz-result");
  const title = byId("quiz-question-title"), choices = byId("quiz-choices"), error = byId("quiz-error");
  const prev = byId("quiz-prev"), next = byId("quiz-next");
  const startButton = byId("quiz-start"), newButton = byId("quiz-new");
  const getDraft = () => {
    const draft = readProgress().delia?.draft;
    return draft && Array.isArray(draft.answers) && draft.answers.length === questions.length &&
      draft.answers.every(a => Array.isArray(a) && new Set(a).size === a.length && a.every(i => Number.isInteger(i) && i >= 0 && i < 4)) &&
      Number.isInteger(draft.index) && draft.index >= 0 && draft.index < questions.length ? draft : null;
  };
  function saveDraft() {
    const status = byId("quiz-save-status");
    if (isPreview) {
      status.textContent = "Diese Designvorschau speichert keine Antworten.";
      return false;
    }
    const progress = readProgress();
    progress.delia = {...progress.delia, draft: {index, answers}};
    const saved = writeProgress(progress);
    status.textContent = saved
      ? "Ihr Zwischenstand wird in diesem Browser automatisch gespeichert."
      : "Ihr Browser konnte den Zwischenstand nicht speichern. Sie können die Fragen weiterhin bearbeiten.";
    return saved;
  }
  function render() {
    const q = questions[index];
    byId("quiz-progress-text").textContent = "Frage " + (index + 1) + " von " + questions.length;
    byId("quiz-progress").value = index + 1;
    title.textContent = q.title;
    byId("quiz-prompt").textContent = q.prompt;
    byId("quiz-question").textContent = q.question;
    const anchor = byId("quiz-anchor");
    anchor.hidden = !q.anchor;
    if (q.anchor) anchor.src = q.anchor; else anchor.removeAttribute("src");

    choices.replaceChildren();
    q.options.forEach((option, i) => {
      const label = node("label", "", "quiz-choice");
      const input = node("input");
      input.type = "checkbox";
      input.checked = answers[index].includes(i);
      input.addEventListener("change", () => {
        answers[index] = [...choices.querySelectorAll("input")].flatMap((element, number) => element.checked ? [number] : []);
        saveDraft();
        error.textContent = "";
      });
      label.append(input, node("span", option));
      choices.append(label);
    });
    error.textContent = "";
    prev.disabled = index === 0;
    next.textContent = index === questions.length - 1 ? "Mein Ergebnis ansehen" : "Weiter";
    saveDraft();
    if (!isPreview) title.focus();
  }
  function start(resume = false) {
    const draft = resume ? getDraft() : null;
    index = draft ? draft.index : 0;
    answers = draft ? draft.answers : questions.map(() => []);
    intro.hidden = true;
    result.hidden = true;
    work.hidden = false;
    render();
  }
  function finish() {
    const scores = questions.map((q, i) => scoreQuestion(q, answers[i]));
    const total = scores.reduce((sum, p) => sum + p, 0);
    const passed = total >= questions.length * 6 * passRate;
    const percent = total / (questions.length * 6) * 100;
    const progress = readProgress();
    const previous = progress.delia || {};
    const completed = previous.completed === true || passed;
    progress.delia = {completed, best: Math.max(Number(previous.best) || 0, percent)};
    const saved = isPreview || writeProgress(progress);
    intro.hidden = true;
    work.hidden = true;
    result.hidden = false;
    byId("quiz-achievement").hidden = !passed;
    byId("quiz-result-title").textContent = passed ? "Herzlichen Glückwunsch!" : "Ein paar Gedanken verdienen noch einen zweiten Blick.";
    byId("quiz-summary").textContent = format(percent) + " %";
    byId("quiz-message").textContent = passed
      ? "Sie haben Ihren ersten Faktencheck erfolgreich abgeschlossen. Mit Delia haben Sie bereits einen wichtigen Teil des neurobiologischen Pfades erkundet."
      : "Schauen Sie sich die Erläuterungen in Ruhe an. Vielleicht begegnen Ihnen dabei noch ein paar neue Zusammenhänge.";
    byId("quiz-overall").textContent = (completed ? "1 von 12 Faktenchecks geschafft · 8 % Ihres Weges" : "Ihr Weg steht Ihnen weiterhin offen.") + (saved ? "" : " Ihr Browser konnte den Fortschritt nicht speichern.");
    const full = scores.filter(p => p === 6).length;
    byId("quiz-review-summary").textContent = full + " von 14 vollständig richtig beantwortet · " + (14-full) + " noch einmal genauer ansehen";
    const review = byId("quiz-review");
    review.replaceChildren();
    questions.forEach((q, i) => {
      if (previewReview !== null && i !== previewReview) return;
      const perfect = scores[i] === 6;
      const article = node("details", "", "quiz-review-item");
      article.open = previewReview !== null || !perfect;
      const summary = node("summary", "", "quiz-review-heading");
      const status = node("span", perfect ? "✓" : "○", perfect ? "quiz-review-check" : "quiz-review-discover");
      status.setAttribute("aria-hidden", "true");
      const heading = node("span", "", "quiz-review-title");
      heading.append(node("strong", "Frage " + (i + 1) + " – " + q.title), node("span", perfect ? "Vollständig richtig beantwortet" : "Nicht vollständig richtig beantwortet", "quiz-small"));
      summary.append(status,heading);
      article.append(summary);
      const body = node("div", "", "quiz-review-body");
      const list = node("ul");
      q.options.forEach((opt, j) => {
        const chosen = answers[i].includes(j), correct = q.correct.includes(j);
        const state = correct ? (chosen ? "hit" : "missed") : (chosen ? "mistake" : "neutral");
        const item = node("li", "", "quiz-review-option " + state);
        const mark = node("span", {hit:"✓",missed:"+",mistake:"×",neutral:"–"}[state], "quiz-review-mark");
        mark.setAttribute("aria-hidden", "true");
        const sr = node("span",{hit:"Zutreffend und gewählt: ",missed:"Zutreffend, nicht gewählt: ",mistake:"Nicht zutreffend und gewählt: ",neutral:"Nicht zutreffend, nicht gewählt: "}[state],"quiz-sr-only");
        item.append(mark,sr,node("span", opt));
        if (state === "missed") item.append(node("small","Trifft ebenfalls zu","quiz-missed-note"));
        list.append(item);
      });
      body.append(list, node("p", q.feedback));
      if (q.reviewImage) {
        const img = node("img", "", "quiz-review-image");
        img.src = q.reviewImage; img.alt = q.reviewAlt; img.loading = "lazy";
        body.append(img);
      }
      const source = node("p", "", "quiz-source");
      source.append(node("strong", "Zum Vertiefen: "),document.createTextNode(q.source));
      body.append(source);
      article.append(body);
      review.append(article);
    });
    if (previewReview !== null) {
      byId("quiz-result-title").textContent = "Beispielauswertung – Frage " + (previewReview + 1);
      byId("quiz-achievement").hidden = true;
      byId("quiz-summary").hidden = true;
      byId("quiz-message").textContent = "Beispielansicht mit Testantworten. Ihr persönlicher Fortschritt bleibt unverändert.";
      byId("quiz-overall").hidden = true;
      byId("quiz-review-summary").textContent = "Beispiel: Frage " + (previewReview + 1);
      byId("quiz-review-summary").hidden = true;
      review.previousElementSibling.hidden = true;
      result.querySelector(".quiz-overview-link").hidden = true;
      byId("quiz-retry").hidden = true;
    }
    if (previewReview === null) byId("quiz-result-title").focus();
  }
  const draft = getDraft();
  if (draft) { startButton.textContent = "Weiter auf meinem Weg"; newButton.hidden = false; }
  startButton.addEventListener("click", () => start(true));
  newButton.addEventListener("click", () => start(false));
  byId("quiz-save-exit").addEventListener("click", () => {
    if (saveDraft()) location.assign("./#gespeichert");
  });
  byId("quiz-retry").addEventListener("click", () => start(false));
  prev.addEventListener("click", () => { if (index > 0) { index--; render(); } });
  next.addEventListener("click", () => {
    if (!answers[index].length) {
      error.textContent = "Wählen Sie bitte mindestens eine Antwort aus.";
      return;
    }
    if (index < questions.length - 1) { index++; render(); }
    else finish();
  });
  if (previewQuestion !== null) {
    intro.hidden = true;
    work.hidden = false;
    index = previewQuestion;
    render();
  } else if (previewReview !== null) {
    answers = questions.map(q => [...q.correct]);
    const q = questions[previewReview];
    const wrong = q.options.findIndex((_, i) => !q.correct.includes(i));
    answers[previewReview] = wrong === -1 ? [q.correct[0]] : [q.correct[0], wrong];
    finish();
  }
}
if (typeof document !== "undefined" && byId("quiz-start")) initQuiz();
