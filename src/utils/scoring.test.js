import { describe, it, expect, beforeEach } from 'vitest';
import {
  calculateScores,
  getOpenProblemLevel,
  saveResult,
  loadResult,
  clearResult,
  saveProgress,
  loadProgress,
  clearProgress
} from './scoring';

// Bộ câu Phần A tối thiểu: 4 câu/chiều, 1 câu reverse/chiều.
const buildDimQuestions = (dim) => [
  { id: `${dim}1`, section: 'A', dimension: dim, reverse: false },
  { id: `${dim}2`, section: 'A', dimension: dim, reverse: false },
  { id: `${dim}3`, section: 'A', dimension: dim, reverse: false },
  { id: `${dim}4`, section: 'A', dimension: dim, reverse: true }
];
const allA = ['O', 'C', 'E', 'A', 'S'].flatMap(buildDimQuestions);
const answerAll = (val) =>
  Object.fromEntries(allA.map(q => [q.id, q.reverse ? 6 - val : val]));

describe('calculateScores — chuẩn hoá 0–100 (SPEC 5.4)', () => {
  it('mặc định 0 khi không có câu trả lời', () => {
    const r = calculateScores({}, []);
    expect(r.profile).toEqual({ O: 0, C: 0, E: 0, A: 0, S: 0 });
    expect(r.fdeScore).toBe(0);
    expect(r.context).toEqual({ c_hp: null, c_kv: null, c_dm: [] });
  });

  it('reverse: 6 − giá trị', () => {
    const qs = [
      { id: 'o1', section: 'A', dimension: 'O', reverse: false },
      { id: 'o2', section: 'A', dimension: 'O', reverse: true }
    ];
    // o1=5 → 5; o2=1 → 6-1=5; mean 5 → (5-1)/4*100 = 100
    expect(calculateScores({ o1: 5, o2: 1 }, qs).profile.O).toBe(100);
  });

  it('biên: toàn 1 → 0, toàn 3 → 50, toàn 5 → 100', () => {
    expect(calculateScores(answerAll(1), allA).profile.O).toBe(0);
    expect(calculateScores(answerAll(3), allA).profile.C).toBe(50);
    expect(calculateScores(answerAll(5), allA).profile.S).toBe(100);
  });
});

describe('Phần B (fdeScore) + mức bài toán mở', () => {
  const bQuestions = [
    { id: 'f1', section: 'B' },
    { id: 'f2', section: 'B' },
    { id: 'f3', section: 'B' },
    { id: 'f4', section: 'B' }
  ];

  it('fdeScore = tổng 4 câu Phần B', () => {
    expect(calculateScores({ f1: 3, f2: 2, f3: 3, f4: 2 }, bQuestions).fdeScore).toBe(10);
  });

  it('mức đúng theo biên inclusive 4|5 và 8|9', () => {
    expect(getOpenProblemLevel(4).name).toBe('Đang khởi động');
    expect(getOpenProblemLevel(5).name).toBe('Sẵn sàng thử');
    expect(getOpenProblemLevel(8).name).toBe('Sẵn sàng thử');
    expect(getOpenProblemLevel(9).name).toBe('Máu thực chiến');
    expect(getOpenProblemLevel(0).name).toBe('Đang khởi động');
    expect(getOpenProblemLevel(12).name).toBe('Máu thực chiến');
  });
});

describe('Phần C — context', () => {
  const cQuestions = [
    { id: 'c_hp', section: 'C', options: [{ key: 'tren50' }] },
    { id: 'c_kv', section: 'C', options: [{ key: 'gannha' }] },
    { id: 'c_dm', section: 'C', options: [{ key: 'A00-A01', to_hop: ['A00', 'A01'] }, { key: 'Khác', to_hop: [] }] }
  ];

  it('c_hp/c_kv lưu key; c_dm resolve thành mảng to_hop', () => {
    const r = calculateScores({ c_hp: 'tren50', c_kv: 'gannha', c_dm: 'A00-A01' }, cQuestions);
    expect(r.context.c_hp).toBe('tren50');
    expect(r.context.c_kv).toBe('gannha');
    expect(r.context.c_dm).toEqual(['A00', 'A01']);
  });

  it('c_dm = "Khác" → mảng rỗng', () => {
    expect(calculateScores({ c_dm: 'Khác' }, cQuestions).context.c_dm).toEqual([]);
  });
});

describe('localStorage save/load/progress', () => {
  beforeEach(() => {
    const store = {};
    globalThis.localStorage = {
      getItem: (k) => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: (k) => { delete store[k]; }
    };
  });

  it('roundtrip result + clear', () => {
    saveResult({ profile: { O: 50 }, fdeScore: 7, context: {} });
    const loaded = loadResult();
    expect(loaded.profile.O).toBe(50);
    expect(loaded.timestamp).toBeTruthy();
    clearResult();
    expect(loadResult()).toBeNull();
  });

  it('progress lưu và khôi phục', () => {
    const progress = { version: 4, order: ['o1'], answers: { o1: 4 }, currentIndex: 0 };
    saveProgress(progress);
    expect(loadProgress()).toEqual(progress);
    clearProgress();
    expect(loadProgress()).toEqual({});
  });

  it('progress JSON lỗi trả về rỗng thay vì làm hỏng quiz', () => {
    globalThis.localStorage.setItem('uniway_progress_v4', '{not-json');
    expect(loadProgress()).toEqual({});
  });

  it('không throw khi localStorage bị chặn', () => {
    globalThis.localStorage = {
      getItem: () => { throw new Error('blocked'); },
      setItem: () => { throw new Error('blocked'); },
      removeItem: () => { throw new Error('blocked'); }
    };
    expect(() => saveResult({ profile: {} })).not.toThrow();
    expect(loadResult()).toBeNull();
    expect(loadProgress()).toEqual({});
  });
});
