// scripts/check-catalog.mjs — chạy: node scripts/check-catalog.mjs
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const CANONICAL_URL = 'https://raw.githubusercontent.com/HoangXuyen-STEM/uniway-data/main/major_catalog.json';
const localPath = process.env.CATALOG_PATH || 'src/data/major_catalog.json';
const hash = value => createHash('sha256').update(value.trim()).digest('hex');

try {
  const local = readFileSync(localPath, 'utf8');
  const response = await fetch(CANONICAL_URL);
  if (!response.ok) throw new Error(`canonical catalog trả HTTP ${response.status}`);
  const remote = await response.text();

  if (hash(local) !== hash(remote)) {
    throw new Error(`catalog "${localPath}" lệch bản gốc uniway-data.`);
  }

  console.log('PASS: catalog khớp bản gốc.');
} catch (error) {
  console.error(`FAIL: ${error.message}`);
  process.exit(1);
}
