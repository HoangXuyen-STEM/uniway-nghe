import { readdirSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';

const IMAGE_EXTENSIONS = new Set(['.avif', '.gif', '.jpeg', '.jpg', '.png', '.webp']);
const MAX_IMAGE_BYTES = 200 * 1024;

function imageFiles(directory) {
  const files = [];
  for (const entry of readdirSync(directory)) {
    const path = join(directory, entry);
    const stat = statSync(path);
    if (stat.isDirectory()) files.push(...imageFiles(path));
    else if (IMAGE_EXTENSIONS.has(extname(entry).toLowerCase())) files.push({ path, size: stat.size });
  }
  return files;
}

const images = [...imageFiles('public'), ...imageFiles('src/assets')];
const oversized = images.filter(image => image.size > MAX_IMAGE_BYTES);

if (oversized.length > 0) {
  for (const image of oversized) {
    console.error(`FAIL: ${image.path} có dung lượng ${image.size} bytes, vượt giới hạn 200KB.`);
  }
  process.exit(1);
}

console.log(`PASS: ${images.length} ảnh raster đều không quá 200KB.`);
