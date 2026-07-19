// Vẽ ảnh chia sẻ 1080×1350 (tỉ lệ story) hoàn toàn phía client bằng Canvas API.
// KHÔNG gọi mạng, KHÔNG gửi dữ liệu đi đâu — chỉ tạo PNG để người dùng tự tải về.

const W = 1080;
const H = 1350;

const DIM_LABELS = { O: 'Khám phá', C: 'Kỷ luật', E: 'Kết nối', A: 'Đồng hành', S: 'Vững vàng' };
const DIM_ORDER = ['O', 'C', 'E', 'A', 'S'];

function wrapText(ctx, text, maxWidth) {
  const words = String(text).split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// Trả về canvas đã vẽ. Tách riêng để test/kiểm tra không cần tải xuống.
export function renderShareCanvas({ archetype, profile }, doc = globalThis.document) {
  if (!doc) return null;
  const canvas = doc.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Nền
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#2563eb';
  ctx.fillRect(0, 0, W, 16);

  ctx.textAlign = 'left';

  // Nhãn site
  ctx.fillStyle = '#2563eb';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText('UNIWAY NGHỀ', 80, 120);

  // Icon + tên kiểu-hình
  ctx.font = '120px sans-serif';
  ctx.fillText(archetype?.icon || '🧭', 80, 300);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 72px sans-serif';
  ctx.fillText(archetype?.ten || '', 80, 420);

  ctx.fillStyle = '#2563eb';
  ctx.font = '400 40px sans-serif';
  const shortLines = wrapText(ctx, archetype?.mo_ta_ngan || '', W - 160);
  let y = 490;
  for (const l of shortLines.slice(0, 3)) {
    ctx.fillText(l, 80, y);
    y += 54;
  }

  // 5 chiều — thanh ngang
  const barTop = Math.max(y + 40, 700);
  const barX = 320;
  const barW = W - barX - 120;
  DIM_ORDER.forEach((dim, i) => {
    const rowY = barTop + i * 110;
    const value = Math.max(0, Math.min(100, profile?.[dim] ?? 0));

    ctx.fillStyle = '#334155';
    ctx.font = '600 40px sans-serif';
    ctx.fillText(DIM_LABELS[dim], 80, rowY + 40);

    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(barX, rowY + 12, barW, 40);
    ctx.fillStyle = '#3b82f6';
    ctx.fillRect(barX, rowY + 12, (barW * value) / 100, 40);

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 40px sans-serif';
    ctx.fillText(String(value), barX + barW + 20, rowY + 44);
  });

  // Chân
  ctx.fillStyle = '#64748b';
  ctx.font = '400 32px sans-serif';
  ctx.fillText('Hồ sơ khuynh hướng tự khám phá — điểm khởi đầu để tìm hiểu.', 80, H - 70);

  return canvas;
}

// Vẽ và kích hoạt tải PNG. Trả về true nếu tạo được ảnh.
export function downloadShareImage(data, doc = globalThis.document) {
  const canvas = renderShareCanvas(data, doc);
  if (!canvas) return false;
  const url = canvas.toDataURL('image/png');
  const link = doc.createElement('a');
  link.download = `uniway-kieu-hinh-${data?.archetype?.id || 'ho-so'}.png`;
  link.href = url;
  link.click();
  return true;
}
