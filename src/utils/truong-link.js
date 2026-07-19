import { TRUONG_DOMAIN } from '../config';

// Enum không mang thông tin lọc → không đính vào fragment (DATA_CONTRACT 7.3).
const HP_SKIP = new Set(['chua_ro']);
const KV_SKIP = new Set(['dau_cung_duoc']);

// Dựng URL sang site Trường. `hp`/`kv` CHỈ nằm trong URL fragment (#...),
// TUYỆT ĐỐI không đặt trong query string — tránh lộ bối cảnh cá nhân qua log server/CDN.
export function buildTruongLink(majorId, context = {}, domain = TRUONG_DOMAIN) {
  const query = `?major=${encodeURIComponent(majorId)}`;

  const fragments = [];
  const hp = context?.c_hp;
  const kv = context?.c_kv;
  if (hp && !HP_SKIP.has(hp)) fragments.push(`hp=${hp}`);
  if (kv && !KV_SKIP.has(kv)) fragments.push(`kv=${kv}`);

  const fragment = fragments.length > 0 ? `#${fragments.join('&')}` : '';
  return `https://${domain}/schools${query}${fragment}`;
}
