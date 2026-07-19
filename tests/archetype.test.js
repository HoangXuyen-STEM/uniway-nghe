import { describe, it, expect } from 'vitest';
import { getArchetypeResult, determineArchetype, isTie } from '../src/utils/archetype.js';

const p = (O, C, E, A, S = 50) => ({ O, C, E, A, S });

describe('archetype — cặp trội (top-2 không thứ tự)', () => {
  const cases = [
    ['OC', p(80, 75, 40, 30), 'nguoi-kien-truc'],
    ['OE', p(80, 40, 75, 30), 'nguoi-truyen-lua'],
    ['OA', p(80, 40, 30, 75), 'nguoi-thau-cam-sang-tao'],
    ['CE', p(40, 80, 75, 30), 'nguoi-dan-dat'],
    ['CA', p(40, 80, 30, 75), 'nguoi-gac-den'],
    ['EA', p(40, 30, 80, 75), 'nguoi-ket-noi']
  ];
  it.each(cases)('cặp %s → %s', (_name, profile, id) => {
    const r = getArchetypeResult(profile);
    expect(r.lai).toBe(false);
    expect(r.primary.id).toBe(id);
    expect(r.archetypes).toHaveLength(1);
  });
});

describe('archetype — trội đơn (≥20 và là O hoặc C)', () => {
  it('O trội đơn → nguoi-kham-pha', () => {
    expect(determineArchetype(p(80, 60, 40, 30)).id).toBe('nguoi-kham-pha');
  });
  it('C trội đơn → nguoi-thuc-thi-vang', () => {
    expect(determineArchetype(p(60, 85, 40, 30)).id).toBe('nguoi-thuc-thi-vang');
  });
  it('biên: chênh 20 → trội đơn; chênh 19 → cặp', () => {
    expect(determineArchetype(p(80, 60, 40, 30)).id).toBe('nguoi-kham-pha'); // 20
    expect(determineArchetype(p(79, 60, 40, 30)).id).toBe('nguoi-kien-truc'); // 19 → cặp OC
  });
  it('E/A chênh ≥20 vẫn KHÔNG trội đơn (chỉ O/C được) → cặp', () => {
    // E cao vượt A 30 điểm nhưng E không phải O/C → cặp EA
    expect(determineArchetype(p(40, 30, 90, 60)).id).toBe('nguoi-ket-noi');
  });
});

describe('archetype — hoà (hạng 2 == hạng 3) → kiểu-hình lai', () => {
  it('O trội nhẹ, C và E hoà → lai [kien-truc, truyen-lua]', () => {
    const r = getArchetypeResult(p(65, 60, 60, 40));
    expect(r.lai).toBe(true);
    expect(r.tie).toBe(true);
    expect(r.archetypes.map(a => a.id)).toEqual(['nguoi-kien-truc', 'nguoi-truyen-lua']);
    expect(isTie(p(65, 60, 60, 40))).toBe(true);
  });
  it('hoà 3 chiều → lấy 2 cặp đầu theo thứ tự O→C→E→A (xác định)', () => {
    const r = getArchetypeResult(p(65, 60, 60, 60));
    expect(r.lai).toBe(true);
    expect(r.archetypes.map(a => a.id)).toEqual(['nguoi-kien-truc', 'nguoi-truyen-lua']);
  });
});
