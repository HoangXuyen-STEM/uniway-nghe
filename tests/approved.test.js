import { describe, it, expect } from 'vitest';
import { filterApproved, needsReview, approvedWithReviewFlag } from '../src/utils/approved.js';

const rec = (id, review_status, updated_at) => ({ id, review_status, updated_at });

describe('filterApproved', () => {
  it('chỉ giữ review_status === "approved"', () => {
    const out = filterApproved([
      rec('a', 'approved', '2026-07-19'),
      rec('b', 'pending', '2026-07-19'),
      rec('c', 'reviewed', '2026-07-19'),
      null
    ]);
    expect(out.map(r => r.id)).toEqual(['a']);
  });
});

describe('needsReview — ngưỡng 8 tháng theo updated_at', () => {
  const now = new Date('2026-07-19');
  it('mới cập nhật → false', () => {
    expect(needsReview('2026-07-19', now)).toBe(false);
  });
  it('đúng 8 tháng → false (chỉ > 8 mới cần)', () => {
    expect(needsReview('2025-11-19', now)).toBe(false);
  });
  it('9 tháng → true', () => {
    expect(needsReview('2025-10-19', now)).toBe(true);
  });
  it('updated_at rỗng/không hợp lệ → false', () => {
    expect(needsReview(null, now)).toBe(false);
    expect(needsReview('không-phải-ngày', now)).toBe(false);
  });
});

describe('approvedWithReviewFlag', () => {
  it('gắn cờ can_ra_soat cho record approved', () => {
    const now = new Date('2026-07-19');
    const out = approvedWithReviewFlag([
      rec('moi', 'approved', '2026-07-19'),
      rec('cu', 'approved', '2025-01-01'),
      rec('bo', 'pending', '2025-01-01')
    ], now);
    expect(out.map(r => r.id)).toEqual(['moi', 'cu']);
    expect(out.find(r => r.id === 'moi').can_ra_soat).toBe(false);
    expect(out.find(r => r.id === 'cu').can_ra_soat).toBe(true);
  });
});
