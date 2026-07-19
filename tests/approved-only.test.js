import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { filterApproved } from '../src/utils/approved.js';
import { matchMajors } from '../src/utils/matching.js';

const pageSource = path => readFileSync(path, 'utf8');

describe('approved-only gate', () => {
  it('không đưa record draft vào helper hoặc matching', () => {
    const records = [
      { id: 'approved', review_status: 'approved', to_hop_mon: [], bigFiveProfile: { O: 50, C: 50, E: 50, A: 50, S: 50 } },
      { id: 'draft', review_status: 'draft', to_hop_mon: [], bigFiveProfile: { O: 100, C: 100, E: 100, A: 100, S: 100 } }
    ];
    expect(filterApproved(records).map(record => record.id)).toEqual(['approved']);
    expect(matchMajors({ O: 50, C: 50, E: 50, A: 50, S: 50 }, { cap_troi: ['O', 'C'] }, { c_dm: [] }, records)
      .map(record => record.id)).toEqual(['approved']);
  });

  it('mọi trang đọc majors trực tiếp đều đi qua filterApproved hoặc matching', () => {
    const majorsPage = pageSource('src/pages/Majors.jsx');
    const detailPage = pageSource('src/pages/MajorDetail.jsx');
    const resultsPage = pageSource('src/pages/Results.jsx');

    expect(majorsPage).toContain("import { filterApproved } from '../utils/approved'");
    expect(detailPage).toContain("filterApproved, needsReview");
    expect(resultsPage).toContain('matchMajors(');
    expect(majorsPage).not.toContain(".filter(m => m.review_status === 'approved')");
  });
});
