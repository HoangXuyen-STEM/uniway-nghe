import archetypesData from '../data/archetypes.json';

// SPEC 5.5: xếp kiểu-hình từ 4 chiều {O,C,E,A} (chiều S KHÔNG tham gia).
// Thứ tự cố định O→C→E→A dùng làm tiebreak để kết quả xác định.
const FIXED = ['O', 'C', 'E', 'A'];

// Cặp top-2 (không thứ tự) → id kiểu-hình. Khoá canon theo thứ tự FIXED.
const PAIR_TO_ID = {
  OC: 'nguoi-kien-truc',
  OE: 'nguoi-truyen-lua',
  OA: 'nguoi-thau-cam-sang-tao',
  CE: 'nguoi-dan-dat',
  CA: 'nguoi-gac-den',
  EA: 'nguoi-ket-noi'
};

const byId = (id) => archetypesData.archetypes.find(a => a.id === id) || null;

const ranked = (profile) =>
  FIXED
    .map(dim => ({ dim, score: profile?.[dim] ?? 0 }))
    .sort((a, b) => b.score - a.score || FIXED.indexOf(a.dim) - FIXED.indexOf(b.dim));

const pairArchetype = (d1, d2) => {
  const key = [d1, d2].sort((x, y) => FIXED.indexOf(x) - FIXED.indexOf(y)).join('');
  return byId(PAIR_TO_ID[key]);
};

/**
 * Kết quả kiểu-hình đầy đủ.
 * @returns {{ tie: boolean, lai: boolean, archetypes: object[], primary: object }}
 *   - Trội đơn (chiều nhất vượt nhì ≥20 VÀ là O hoặc C) hoặc cặp trội: archetypes = 1 phần tử.
 *   - Hoà (chiều hạng 2 == hạng 3): archetypes = 2 phần tử {top1,tied_a} & {top1,tied_b}, lai=true.
 *   - primary = kiểu-hình dùng cho trọng số matching (phần tử đầu).
 *
 * Quy tắc hoà do PO duyệt ở validation session 1 (spec 5.5 chỉ ghi "hiển thị kiểu-hình lai").
 * Nếu work order S3 của Sol quy định khác thì theo S3 — thay đổi chỉ chạm file này + test.
 */
export const getArchetypeResult = (profile) => {
  const r = ranked(profile);
  const [first, second, third] = r;

  // Trội đơn.
  if (first.score - second.score >= 20 && (first.dim === 'O' || first.dim === 'C')) {
    const single = byId(first.dim === 'O' ? 'nguoi-kham-pha' : 'nguoi-thuc-thi-vang');
    return { tie: false, lai: false, archetypes: [single], primary: single };
  }

  // Hoà: chiều hạng 2 và hạng 3 bằng điểm → kiểu-hình lai.
  if (second.score === third.score) {
    const tiedDims = r
      .filter(x => x.dim !== first.dim && x.score === second.score)
      .map(x => x.dim); // đã theo thứ tự FIXED từ ranked()
    const [tiedA, tiedB] = tiedDims;
    const archetypes = [pairArchetype(first.dim, tiedA), pairArchetype(first.dim, tiedB)];
    return { tie: true, lai: true, archetypes, primary: archetypes[0] };
  }

  // Cặp trội.
  const pair = pairArchetype(first.dim, second.dim);
  return { tie: false, lai: false, archetypes: [pair], primary: pair };
};

// Backward-compat cho các trang hiện dùng 1 archetype + cờ tie.
export const determineArchetype = (profile) => getArchetypeResult(profile).primary;
export const isTie = (profile) => getArchetypeResult(profile).tie;
