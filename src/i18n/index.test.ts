import { describe, expect, it } from 'vitest';
import { getLocale, getLocalePath } from './index';

describe('default English locale routing', () => {
  it('uses German at the root and English under /en/', () => {
    expect(getLocale('/')).toBe('de');
    expect(getLocale('/en/')).toBe('en');
    expect(getLocale('/privacy-policy/')).toBe('de');
    expect(getLocale('/en/privacy-policy/')).toBe('en');
  });

  it('switches between English root routes and Polish prefixed routes', () => {
    expect(getLocalePath('/en/privacy-policy/', 'de')).toBe('/privacy-policy/');
    expect(getLocalePath('/privacy-policy/', 'en')).toBe('/en/privacy-policy/');
    expect(getLocalePath('/en/', 'en')).toBe('/en/');
    expect(getLocalePath('/en/', 'de')).toBe('/');
  });
});
