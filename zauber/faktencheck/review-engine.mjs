export const PROGRESS_KEY = "zauber-faktencheck-progress-v1";
export const POINTS_PER_QUESTION = 6;

function asProgress(value) {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function validStageId(stageId) {
  return typeof stageId === "string" && /^[a-z0-9-]+$/.test(stageId);
}

export function scoreQuestion(question, selected) {
  if (!question || !Array.isArray(question.options) || !Array.isArray(question.correct) || question.correct.length === 0) return 0;
  const chosen = Array.isArray(selected)
    ? [...new Set(selected.filter(index => Number.isInteger(index) && index >= 0 && index < question.options.length))]
    : [];
  const correct = new Set(question.correct);
  const right = chosen.filter(index => correct.has(index)).length;
  const wrong = chosen.length - right;
  const distractors = question.options.length - correct.size;
  return Math.max(0, right * POINTS_PER_QUESTION / correct.size - (distractors ? wrong * POINTS_PER_QUESTION / distractors : 0));
}

export function scoreStage(questions, answers) {
  const items = Array.isArray(questions) ? questions : [];
  const selections = Array.isArray(answers) ? answers : [];
  const scores = items.map((question, index) => scoreQuestion(question, selections[index]));
  const maximum = items.length * POINTS_PER_QUESTION;
  const points = scores.reduce((sum, score) => sum + score, 0);
  return {
    scores,
    points,
    maximum,
    percent: maximum ? points / maximum * 100 : 0,
  };
}

export function isPassed(percent, passPercent = 80) {
  return Number.isFinite(percent) && Number.isFinite(passPercent) && percent >= passPercent;
}

const REQUIRED_REVIEW_QUESTION_FIELDS = ["title", "prompt", "question", "options", "correct", "feedback", "source"];

export function validReviewQuestion(question) {
  if (!question || typeof question !== "object" || Array.isArray(question)) return false;
  if (REQUIRED_REVIEW_QUESTION_FIELDS.some(field => !(field in question))) return false;
  if (REQUIRED_REVIEW_QUESTION_FIELDS.filter(field => field !== "options" && field !== "correct")
    .some(field => typeof question[field] !== "string" || !question[field].trim())) return false;
  if (!Array.isArray(question.options) || question.options.length !== 4
    || question.options.some(option => typeof option !== "string" || !option.trim())) return false;
  if (!Array.isArray(question.correct) || question.correct.length === 0
    || question.correct.some(answer => !Number.isInteger(answer) || answer < 0 || answer >= question.options.length)
    || new Set(question.correct).size !== question.correct.length) return false;
  return true;
}

export function validStageData(data, expected) {
  if (!data || typeof data !== "object" || Array.isArray(data)
    || !expected || typeof expected !== "object" || Array.isArray(expected)) return false;
  if (!validStageId(expected.id)
    || !Number.isInteger(expected.stage) || expected.stage < 1 || expected.stage > 12
    || !Number.isInteger(expected.questionCount) || expected.questionCount < 1) return false;
  const requiredTextFields = ["path", "title", "status"];
  if (requiredTextFields.some(field => typeof expected[field] !== "string" || !expected[field].trim())
    || [...requiredTextFields, "review"].some(field => typeof data[field] !== "string" || !data[field].trim())) return false;
  return data.schemaVersion === 1
    && typeof expected.questionVersion === "string" && /^[a-f0-9]{64}$/.test(expected.questionVersion)
    && data.questionVersion === expected.questionVersion
    && data.id === expected.id
    && data.stage === expected.stage
    && data.path === expected.path
    && data.title === expected.title
    && data.status === expected.status
    && data.totalStages === 12
    && data.passPercent === 80
    && Array.isArray(data.questions)
    && data.questions.length === expected.questionCount
    && data.questions.every(validReviewQuestion);
}

export function mergeDraft(progress, stageId, draft) {
  if (!validStageId(stageId)) throw new TypeError("invalid stage id");
  const current = asProgress(progress);
  return {
    ...current,
    [stageId]: {
      ...(asProgress(current[stageId])),
      draft,
    },
  };
}

export function mergeFinished(progress, stageId, percent, passed) {
  if (!validStageId(stageId)) throw new TypeError("invalid stage id");
  const current = asProgress(progress);
  const previous = asProgress(current[stageId]);
  const best = Math.max(Number.isFinite(previous.best) ? previous.best : 0, Number.isFinite(percent) ? percent : 0);
  const { draft: _draft, ...withoutDraft } = previous;
  return {
    ...current,
    [stageId]: {
      ...withoutDraft,
      completed: previous.completed === true || passed === true,
      best,
    },
  };
}

export function readProgress(storage) {
  try {
    const target = storage ?? globalThis.localStorage;
    const value = JSON.parse(target.getItem(PROGRESS_KEY) || "{}");
    return asProgress(value);
  } catch {
    return {};
  }
}

export function writeProgress(progress, storage) {
  try {
    const target = storage ?? globalThis.localStorage;
    target.setItem(PROGRESS_KEY, JSON.stringify(asProgress(progress)));
    return true;
  } catch {
    return false;
  }
}

export function validDraft(draft, questions, questionVersion) {
  if (typeof questionVersion !== "string" || draft?.questionVersion !== questionVersion) return false;
  if (!draft || !Array.isArray(draft.answers) || !Number.isInteger(draft.index)) return false;
  if (draft.answers.length !== questions.length || draft.index < 0 || draft.index >= questions.length) return false;
  return draft.answers.every((selected, index) => Array.isArray(selected)
    && new Set(selected).size === selected.length
    && selected.every(answer => Number.isInteger(answer) && answer >= 0 && answer < questions[index].options.length));
}
