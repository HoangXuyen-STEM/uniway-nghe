import { describe, it, expect } from 'vitest';
import { matchMajors } from '../src/utils/matching.js';

const profile100 = { O: 100, C: 100, E: 100, A: 100, S: 100 };
const archOC = { cap_troi: ['O', 'C'] };

const major = (id, val, to_hop_mon = [], review_status = 'approved') => ({
  id,
  review_status,
  to_hop_mon,
  bigFiveProfile: { O: val, C: val, E: val, A: val, S: val }
});

describe('matching — độ gần (SPEC 6.2)', () => {
  it('tính tay: hồ sơ 100, ngành 90, trội O+C → độ gần 90', () => {
    // Σw = 1.5+1.5+1+1+1 = 6; diff mỗi chiều = 10;
    // weightedDiffSum = 10*1.5*2 + 10*3 = 60; avg = 10; score = 90
    const r = matchMajors(profile100, archOC, { c_dm: [] }, [major('x', 90)]);
    expect(r[0].matchScore).toBe(90);
  });

  it('trọng số 1.5 dồn vào chiều trội: cùng chênh 20 nhưng ở chiều trội → điểm thấp hơn', () => {
    const onDominant = { ...major('p', 100), bigFiveProfile: { O: 80, C: 100, E: 100, A: 100, S: 100 } };
    const onNonDominant = { ...major('q', 100), bigFiveProfile: { O: 100, C: 100, E: 80, A: 100, S: 100 } };
    const [best] = matchMajors(profile100, archOC, { c_dm: [] }, [onDominant, onNonDominant]);
    // Chênh ở E (không trội, w=1) ít phạt hơn chênh ở O (trội, w=1.5) → q đứng trên p
    expect(best.id).toBe('q');
    const scoreP = matchMajors(profile100, archOC, { c_dm: [] }, [onDominant])[0].matchScore;
    const scoreQ = matchMajors(profile100, archOC, { c_dm: [] }, [onNonDominant])[0].matchScore;
    expect(scoreP).toBeLessThan(scoreQ);
  });
});

describe('matching — sắp xếp nhóm ±3 theo c_dm', () => {
  const x = major('x', 90, ['B00']); // score 90, không giao c_dm
  const y = major('y', 89, ['A00', 'A01']); // score 89, giao c_dm

  it('không có c_dm → thuần theo độ gần (x trước y)', () => {
    const r = matchMajors(profile100, archOC, { c_dm: [] }, [x, y]);
    expect(r.map(m => m.id)).toEqual(['x', 'y']);
  });

  it('c_dm giao to_hop_mon trong nhóm ±3 → ngành khớp lên trước (y trước x)', () => {
    const r = matchMajors(profile100, archOC, { c_dm: ['A00'] }, [x, y]);
    expect(r.map(m => m.id)).toEqual(['y', 'x']);
  });
});

describe('matching — chỉ tính record approved', () => {
  it('bỏ qua ngành không approved dù điểm cao', () => {
    const approved = major('a', 90, [], 'approved');
    const pending = major('b', 99, [], 'pending');
    const r = matchMajors(profile100, archOC, { c_dm: [] }, [approved, pending]);
    expect(r.map(m => m.id)).toEqual(['a']);
  });

  it('trả tối đa 6, Chặng 1 có 3 ngành → trả 3', () => {
    const majors = ['a', 'b', 'c'].map((id, i) => major(id, 90 - i));
    expect(matchMajors(profile100, archOC, { c_dm: [] }, majors)).toHaveLength(3);
  });
});
