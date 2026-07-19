import { readFileSync } from 'node:fs';

const VALID_VITALITY = new Set(['phat_trien', 'on_dinh', 'tai_cau_truc', 'thu_hep']);
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
let failures = 0;
let sourceWarnings = 0;

function fail(message) {
  console.error(`FAIL: ${message}`);
  failures += 1;
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    fail(`không đọc/parse được ${path}: ${error.message}`);
    return null;
  }
}

console.log('--- VERIFYING UNIWAY NGHE DATA CONTRACT ---');
const catalog = readJson('src/data/major_catalog.json');
const majorsDocument = readJson('src/data/majors.json');

if (catalog && majorsDocument) {
  const catalogById = new Map(catalog.majors.map(major => [major.id, major]));
  const majors = majorsDocument.majors;

  if (!Array.isArray(majors)) {
    fail('src/data/majors.json phải có mảng majors.');
  } else {
    for (const major of majors) {
      if (!catalogById.has(major.id)) fail(`major_id "${major.id}" không tồn tại trong catalog.`);
      if (!DATE_PATTERN.test(major.updated_at || '')) fail(`major "${major.id}" có updated_at không theo YYYY-MM-DD.`);
      if (!major.reviewed_by || !major.review_status) fail(`major "${major.id}" thiếu reviewed_by hoặc review_status.`);
      if (!VALID_VITALITY.has(major.suc_song)) fail(`major "${major.id}" có suc_song không hợp lệ.`);
      if (!Array.isArray(major.to_hop_mon)) fail(`major "${major.id}" thiếu mảng to_hop_mon.`);
      if (!major.bigFiveProfile || !['O', 'C', 'E', 'A', 'S'].every(key => Number.isFinite(major.bigFiveProfile[key]))) {
        fail(`major "${major.id}" thiếu bigFiveProfile hợp lệ.`);
      }
      if (!Array.isArray(major.duong_chuyen_huong)) fail(`major "${major.id}" thiếu mảng duong_chuyen_huong.`);
      for (const targetId of major.duong_chuyen_huong || []) {
        if (!catalogById.has(targetId)) fail(`major "${major.id}" trỏ tới đường chuyển hướng không tồn tại: "${targetId}".`);
      }
      if (!Array.isArray(major.sources) || major.sources.length === 0) {
        fail(`major "${major.id}" thiếu sources.`);
      } else {
        for (const source of major.sources) {
          if (!source.title || !source.accessed_at) fail(`major "${major.id}" có source thiếu title hoặc accessed_at.`);
          if (!source.url) sourceWarnings += 1;
        }
      }
    }
  }
}

if (sourceWarnings > 0) {
  console.warn(`WARN: ${sourceWarnings} source đã approved chưa có URL; cần PO/Data team bổ sung trước khi công bố dữ liệu đầy đủ.`);
}

if (failures > 0) {
  console.error(`QA CHECK FAILED (${failures} lỗi).`);
  process.exit(1);
}

console.log('QA CHECK PASSED.');
