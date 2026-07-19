import { readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

// DATA_CONTRACT mục 6. Chỉ quét mã/asset được render; docs và tests cố ý được loại.
const FORBIDDEN_STRINGS = [
  '% phù hợp',
  'tỷ lệ đỗ',
  'xác suất đỗ',
  'chắc đậu',
  'trắc nghiệm Big Five',
  'bài đo Big Five',
  'trắc nghiệm tâm lý',
  'sinh viên thật đánh giá',
  'review xác thực',
  'An toàn/Vừa tầm/Với cao',
  'ngành chết',
  'ngành hết thời',
  'sắp bị xoá',
  '12.200',
  '10.200',
  '2021–2025',
  '>30%',
  'MBTI',
  'INTJ',
  'ISTJ',
  'ISFJ',
  'INFJ',
  'ISTP',
  'ISFP',
  'INFP',
  'ESTP',
  'ESFP',
  'ENFP',
  'ENTP',
  'ESTJ',
  'ESFJ',
  'ENFJ',
  'ENTJ',
  'Holland',
  'RIASEC'
];

const TEXT_EXTENSIONS = new Set(['.css', '.html', '.js', '.json', '.jsx', '.mjs', '.svg', '.txt']);
const FDE_ALLOWED_PATH = 'src/pages/About.jsx';

function filesIn(directory) {
  const files = [];
  for (const entry of readdirSync(directory)) {
    const path = join(directory, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) files.push(...filesIn(path));
    else if (TEXT_EXTENSIONS.has(extname(entry))) files.push(path);
  }
  return files;
}

let failures = 0;
for (const root of ['src', 'public']) {
  for (const path of filesIn(root)) {
    const content = readFileSync(path, 'utf8');
    const normalized = content.toLocaleLowerCase('vi');

    for (const forbidden of FORBIDDEN_STRINGS) {
      if (normalized.includes(forbidden.toLocaleLowerCase('vi'))) {
        console.error(`FAIL: ${path} chứa chuỗi cấm "${forbidden}".`);
        failures += 1;
      }
    }

    if (path !== FDE_ALLOWED_PATH && /\bFDE\b/.test(content)) {
      console.error(`FAIL: ${path} chứa "FDE"; chỉ ${FDE_ALLOWED_PATH} được phép giải thích thuật ngữ này.`);
      failures += 1;
    }
  }
}

if (failures > 0) {
  console.error(`Forbidden-string check FAILED (${failures} lỗi).`);
  process.exit(1);
}

console.log('PASS: không có chuỗi cấm trong src/ và public/.');
