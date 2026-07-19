import { describe, it, expect } from 'vitest';
import questions from '../src/data/questions.json';
import majorsData from '../src/data/majors.json';
import { calculateScores } from '../src/utils/scoring.js';
import { getArchetypeResult } from '../src/utils/archetype.js';
import { matchMajors } from '../src/utils/matching.js';

// Luồng thật: trả lời quiz → tính hồ sơ → kiểu-hình → ghép ngành (top 6).
describe('pipeline smoke — dữ liệu thật (30 ngành)', () => {
  it('ra hồ sơ + kiểu-hình + độ gần 0–100, trả top 6 ngành', () => {
    // Trả lời: Likert = 4, Phần B chọn option điểm 3, Phần C chọn option đầu.
    const answers = {};
    for (const q of questions) {
      if (q.section === 'A') answers[q.id] = 4;
      else if (q.section === 'B') answers[q.id] = q.options.find(o => o.score === 3)?.score ?? q.options[0].score;
      else if (q.section === 'C') answers[q.id] = q.options[0].key;
    }

    const { profile, fdeScore, context } = calculateScores(answers, questions);
    for (const dim of ['O', 'C', 'E', 'A', 'S']) {
      expect(profile[dim]).toBeGreaterThanOrEqual(0);
      expect(profile[dim]).toBeLessThanOrEqual(100);
    }
    expect(fdeScore).toBeGreaterThanOrEqual(0);
    expect(fdeScore).toBeLessThanOrEqual(12);
    expect(Array.isArray(context.c_dm)).toBe(true);

    const { primary } = getArchetypeResult(profile);
    expect(primary).toBeTruthy();

    const matches = matchMajors(profile, primary, context, majorsData.majors);
    expect(matches).toHaveLength(6); // top 6 (SPEC 6.2)
    for (const m of matches) {
      expect(m.matchScore).toBeGreaterThanOrEqual(0);
      expect(m.matchScore).toBeLessThanOrEqual(100);
    }
    // Sắp xếp giảm dần
    expect(matches[0].matchScore).toBeGreaterThanOrEqual(matches[5].matchScore);
  });
});
