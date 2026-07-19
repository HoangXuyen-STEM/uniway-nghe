const SECTIONS = ['A', 'B', 'C'];

export const QUIZ_PROGRESS_VERSION = 4;

export function shuffleIds(ids, random = Math.random) {
  const shuffled = [...ids];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

export function createQuestionOrder(questions, random = Math.random) {
  const partA = questions.filter(question => question.section === 'A').map(question => question.id);
  const remaining = questions.filter(question => question.section !== 'A').map(question => question.id);
  return [...shuffleIds(partA, random), ...remaining];
}

export function isValidQuestionOrder(order, questions) {
  if (!Array.isArray(order) || order.length !== questions.length) return false;
  const expected = new Set(questions.map(question => question.id));
  return new Set(order).size === expected.size && order.every(id => expected.has(id));
}

export function createQuizSession(questions, random = Math.random) {
  return {
    version: QUIZ_PROGRESS_VERSION,
    order: createQuestionOrder(questions, random),
    answers: {},
    currentIndex: 0,
    updatedAt: new Date().toISOString()
  };
}

export function normalizeQuizProgress(progress, questions, random = Math.random) {
  const fresh = createQuizSession(questions, random);
  if (!progress || typeof progress !== 'object') return fresh;

  // Progress cũ chỉ là answers map: giữ đáp án nhưng tạo thứ tự mới an toàn.
  if (!Array.isArray(progress.order)) {
    const answers = Object.fromEntries(
      Object.entries(progress).filter(([id]) => questions.some(question => question.id === id))
    );
    return { ...fresh, answers };
  }

  const orderIsValid = isValidQuestionOrder(progress.order, questions);
  const order = orderIsValid ? progress.order : fresh.order;
  const answers = progress.answers && typeof progress.answers === 'object' ? progress.answers : {};
  const requestedIndex = Number.isInteger(progress.currentIndex) ? progress.currentIndex : 0;
  const currentIndex = orderIsValid
    ? Math.min(Math.max(requestedIndex, 0), questions.length - 1)
    : 0;

  return {
    version: QUIZ_PROGRESS_VERSION,
    order,
    answers,
    currentIndex,
    updatedAt: progress.updatedAt || fresh.updatedAt
  };
}

export function hasSavedAnswers(progress) {
  return Boolean(progress?.answers && Object.keys(progress.answers).length > 0);
}

export function getQuestionValue(question, option) {
  return question.section === 'B' ? option.score : option.key;
}

export function isAnswered(answers, questionId) {
  return Object.prototype.hasOwnProperty.call(answers, questionId) && answers[questionId] !== undefined;
}

export function areRequiredQuestionsComplete(questions, answers) {
  return questions
    .filter(question => question.section === 'A' || question.section === 'B')
    .every(question => isAnswered(answers, question.id));
}

export function areAllQuestionsComplete(questions, answers) {
  return questions.every(question => isAnswered(answers, question.id));
}

export function getSectionProgress(questions, answers) {
  return SECTIONS.map(section => {
    const sectionQuestions = questions.filter(question => question.section === section);
    const answered = sectionQuestions.filter(question => isAnswered(answers, question.id)).length;
    return { section, answered, total: sectionQuestions.length };
  });
}

export function buildProgressState(session, overrides = {}) {
  return {
    version: QUIZ_PROGRESS_VERSION,
    order: session.order,
    answers: session.answers,
    currentIndex: session.currentIndex,
    updatedAt: new Date().toISOString(),
    ...overrides
  };
}
