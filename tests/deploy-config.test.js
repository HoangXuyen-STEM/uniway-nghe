import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

describe('Cloudflare Pages SPA configuration', () => {
  it('giữ deep-link bằng fallback index.html', () => {
    expect(readFileSync('public/_redirects', 'utf8').trim()).toBe('/* /index.html 200');
  });
});
