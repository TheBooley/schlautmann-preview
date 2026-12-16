const REVIEW_STATES = Object.freeze({
  hit: {
    marker: "✓",
    spoken: "Zutreffend und gewählt: ",
    missed: false,
  },
  missed: {
    marker: "+",
    spoken: "Zutreffend, nicht gewählt: ",
    missed: true,
  },
  mistake: {
    marker: "×",
    spoken: "Nicht zutreffend und gewählt: ",
    missed: false,
  },
  neutral: {
    marker: "–",
    spoken: "Nicht zutreffend, nicht gewählt: ",
    missed: false,
  },
});

const PRIVATE_QUESTION_FIELDS = [
  "correct",
  "feedback",
  "source",
  "anchor",
  "anchorId",
  "answer_key",
  "solution",
];

export function isSafePublicQuestion(question) {
  if (!question || typeof question !== "object" || Array.isArray(question)) return false;
  if (PRIVATE_QUESTION_FIELDS.some((field) => Object.hasOwn(question, field))) return false;
  if (typeof question.id !== "string" || !/^[a-z0-9-]+$/.test(question.id)) return false;
  for (const field of ["title", "prompt", "question"]) {
    if (typeof question[field] !== "string" || !question[field].trim()) return false;
  }
  return Array.isArray(question.options)
    && question.options.length === 4
    && question.options.every((option) => typeof option === "string" && option.trim().length > 0);
}

export function selectedOptionIndexes(container) {
  return Array.from(
    container.querySelectorAll('input[type="checkbox"]:checked'),
    (input) => Number(input.value),
  ).filter(Number.isInteger).sort((left, right) => left - right);
}

export function renderQuestionChoices(
  container,
  options,
  selectedIndexes = [],
  onChange = () => {},
  { choiceClass = "quiz-choice", inputName = "answer" } = {},
) {
  container.replaceChildren();
  const selected = new Set(selectedIndexes);
  options.forEach((text, index) => {
    const label = document.createElement("label");
    label.className = choiceClass;
    const input = document.createElement("input");
    input.type = "checkbox";
    input.name = inputName;
    input.value = String(index);
    input.checked = selected.has(index);
    input.addEventListener("change", () => onChange(index, input.checked));
    const content = document.createElement("span");
    content.textContent = text;
    label.append(input, content);
    container.append(label);
  });
}

export function renderQuestionReview(container, entries) {
  container.replaceChildren();
  if (!Array.isArray(entries)) return;

  entries.forEach((entry, index) => {
    const fullyCorrect = entry.fully_correct === true;
    const details = document.createElement("details");
    details.className = "quiz-review-item review-item";
    details.open = !fullyCorrect;

    const summary = document.createElement("summary");
    summary.className = "quiz-review-heading";
    const icon = document.createElement("span");
    icon.className = fullyCorrect ? "quiz-review-check" : "quiz-review-discover";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = fullyCorrect ? "✓" : "○";
    const heading = document.createElement("span");
    heading.className = "quiz-review-title";
    const title = document.createElement("strong");
    title.textContent = `Frage ${index + 1} – ${entry.title || `Frage ${index + 1}`}`;
    const status = document.createElement("span");
    status.className = "quiz-small";
    status.textContent = fullyCorrect
      ? "Vollständig richtig beantwortet"
      : "Nicht vollständig richtig beantwortet";
    heading.append(title, status);
    summary.append(icon, heading);
    details.append(summary);

    const body = document.createElement("div");
    body.className = "quiz-review-body review-body";
    if (typeof entry.prompt === "string" && entry.prompt) {
      const context = document.createElement("p");
      context.textContent = entry.prompt;
      body.append(context);
    }
    if (typeof entry.question === "string" && entry.question) {
      const stem = document.createElement("p");
      const stemText = document.createElement("strong");
      stemText.textContent = entry.question;
      stem.append(stemText);
      body.append(stem);
    }

    const list = document.createElement("ul");
    for (const option of Array.isArray(entry.options) ? entry.options : []) {
      const state = Object.hasOwn(REVIEW_STATES, option.state) ? option.state : "neutral";
      const item = document.createElement("li");
      item.className = `quiz-review-option ${state} review-option review-${state}`;
      const marker = document.createElement("span");
      marker.className = "quiz-review-mark";
      marker.setAttribute("aria-hidden", "true");
      marker.textContent = REVIEW_STATES[state].marker;
      const spoken = document.createElement("span");
      spoken.className = "quiz-sr-only";
      spoken.textContent = REVIEW_STATES[state].spoken;
      const optionText = document.createElement("span");
      optionText.textContent = typeof option.text === "string" ? option.text : "";
      item.append(marker, spoken, optionText);
      if (REVIEW_STATES[state].missed) {
        const note = document.createElement("small");
        note.className = "quiz-missed-note";
        note.textContent = "Trifft ebenfalls zu";
        item.append(note);
      }
      list.append(item);
    }
    body.append(list);

    if (typeof entry.feedback === "string" && entry.feedback) {
      const feedback = document.createElement("p");
      feedback.className = "review-feedback";
      feedback.textContent = entry.feedback;
      body.append(feedback);
    }
    if (typeof entry.source === "string" && entry.source) {
      const source = document.createElement("p");
      source.className = "quiz-source review-source";
      const label = document.createElement("strong");
      label.textContent = "Zum Vertiefen: ";
      source.append(label, document.createTextNode(entry.source));
      body.append(source);
    }

    details.append(body);
    container.append(details);
  });
}
