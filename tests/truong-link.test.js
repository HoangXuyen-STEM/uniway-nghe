import { describe, it, expect } from 'vitest';
import { buildTruongLink } from '../src/utils/truong-link.js';

const DOMAIN = 'truong.example.vn';
const base = `https://${DOMAIN}/schools?major=`;

describe('buildTruongLink — hp/kv chỉ trong fragment (DATA_CONTRACT mục 7)', () => {
  it('không có context → chỉ query major', () => {
    expect(buildTruongLink('tri-tue-nhan-tao', {}, DOMAIN)).toBe(`${base}tri-tue-nhan-tao`);
  });

  it('có hp và kv → fragment "#hp=..&kv=.."', () => {
    const url = buildTruongLink('ke-toan', { c_hp: 'tren50', c_kv: 'gannha' }, DOMAIN);
    expect(url).toBe(`${base}ke-toan#hp=tren50&kv=gannha`);
  });

  it('chỉ hp', () => {
    expect(buildTruongLink('ke-toan', { c_hp: 'duoi20' }, DOMAIN)).toBe(`${base}ke-toan#hp=duoi20`);
  });

  it('chỉ kv', () => {
    expect(buildTruongLink('ke-toan', { c_kv: 'tplon' }, DOMAIN)).toBe(`${base}ke-toan#kv=tplon`);
  });

  it('giá trị "chua_ro"/"dau_cung_duoc" → bỏ, không thành enum', () => {
    expect(buildTruongLink('ke-toan', { c_hp: 'chua_ro', c_kv: 'dau_cung_duoc' }, DOMAIN)).toBe(`${base}ke-toan`);
  });

  it('BẤT BIẾN: hp/kv không bao giờ nằm trong query string', () => {
    const url = buildTruongLink('x', { c_hp: 'tren50', c_kv: 'gannha' }, DOMAIN);
    const [query, fragment] = url.split('#');
    expect(query).not.toContain('hp=');
    expect(query).not.toContain('kv=');
    expect(fragment).toContain('hp=tren50');
    expect(fragment).toContain('kv=gannha');
  });
});
