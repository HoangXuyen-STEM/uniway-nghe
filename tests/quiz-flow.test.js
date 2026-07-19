import { describe, expect, it } from 'vitest';
import questions from '../src/data/questions.json';
import {
  areAllQuestionsComplete,
  areRequiredQuestionsComplete,
  buildProgressState,
  createQuestionOrder,
  createQuizSession,
  getQuestionValue,
  getSectionProgress,
  hasSavedAnswers,
  isValidQuestionOrder,
  normalizeQuizProgress
} from '../src/utils/quizFlow.js';

const answerFor = question => {
  if (question.section === 'A') return 3;
  if (question.section === 'B') return question.options[0].score;
  return question.options[0].key;
};

describe('quiz flow — thứ tự câu', () => {
  it('chỉ xáo Phần A; Phần B/C giữ nguyên thứ tự', () => {
    const order = createQuestionOrder(questions, () => 0);
    const partAIds = questions.filter(q => q.section === 'A').map(q => q.id);
    const remainingIds = questions.filter(q => q.section !== 'A').map(q => q.id);

    expect(order).toHaveLength(27);
    expect(new Set(order.slice(0, 20))).toEqual(new Set(partAIds));
    expect(order.slice(20)).toEqual(remainingIds);
    expect(order.slice(0, 20)).not.toEqual(partAIds);
    expect(isValidQuestionOrder(order, questions)).toBe(true);
  });

  it('khôi phục nguyên order và currentIndex đã lưu', () => {
    const initial = createQuizSession(questions, () => 0.25);
    const saved = buildProgressState(initial, {
      answers: { [initial.order[0]]: 4 },
      currentIndex: 1
    });
    const restored = normalizeQuizProgress(saved, questions, () => 0.9);

    expect(restored.order).toEqual(saved.order);
    expect(restored.currentIndex).toBe(1);
    expect(restored.answers).toEqual(saved.answers);
    expect(hasSavedAnswers(restored)).toBe(true);
  });

  it('progress lỗi order thì tạo order hợp lệ mới nhưng giữ answers an toàn', () => {
    const restored = normalizeQuizProgress({
      order: ['o1', 'o1'],
      answers: { o1: 5 },
      currentIndex: 999
    }, questions, () => 0.5);

    expect(isValidQuestionOrder(restored.order, questions)).toBe(true);
    expect(restored.answers).toEqual({ o1: 5 });
    expect(restored.currentIndex).toBe(0);
  });
});

describe('quiz flow — mapping đáp án và validation', () => {
  it('Phần B lưu score; Phần C lưu key', () => {
    const f3 = questions.find(q => q.id === 'f3');
    const cHp = questions.find(q => q.id === 'c_hp');
    const cDm = questions.find(q => q.id === 'c_dm');

    expect(getQuestionValue(f3, f3.options[2])).toBe(3);
    expect(getQuestionValue(cHp, cHp.options[0])).toBe('duoi20');
    expect(getQuestionValue(cDm, cDm.options[0])).toBe('A00-A01');
  });

  it('không hoàn thành khi thiếu Phần A/B hoặc Phần C', () => {
    const requiredAnswers = Object.fromEntries(
      questions
        .filter(q => q.section === 'A' || q.section === 'B')
        .map(q => [q.id, answerFor(q)])
    );
    expect(areRequiredQuestionsComplete(questions, requiredAnswers)).toBe(true);
    expect(areAllQuestionsComplete(questions, requiredAnswers)).toBe(false);

    const missingRequired = { ...requiredAnswers };
    delete missingRequired.f4;
    expect(areRequiredQuestionsComplete(questions, missingRequired)).toBe(false);
  });

  it('“Chưa rõ” và “Khác” là câu trả lời hợp lệ, không ép tiết lộ', () => {
    const answers = Object.fromEntries(questions.map(q => [q.id, answerFor(q)]));
    answers.c_hp = 'chua_ro';
    answers.c_kv = 'dau_cung_duoc';
    answers.c_dm = 'Khác';

    expect(areAllQuestionsComplete(questions, answers)).toBe(true);
  });

  it('progress ba đoạn đếm theo số câu đã trả lời', () => {
    const answers = { o1: 3, f1: 2, c_hp: 'chua_ro' };
    expect(getSectionProgress(questions, answers)).toEqual([
      { section: 'A', answered: 1, total: 20 },
      { section: 'B', answered: 1, total: 4 },
      { section: 'C', answered: 1, total: 3 }
    ]);
  });
});
