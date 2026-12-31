import en from './en.json';

export type Locale = 'de' | 'en';
export const english = en;

export function getLocale(pathname: string): Locale {
  const basePath = import.meta.env.BASE_URL;
  const sitePath = pathname.startsWith(basePath) ? `/${pathname.slice(basePath.length)}` : pathname;
  return sitePath === '/en' || sitePath.startsWith('/en/') ? 'en' : 'de';
}

export function getLocalePath(pathname: string, locale: Locale): string {
  const basePath = import.meta.env.BASE_URL;
  const sitePath = pathname.startsWith(basePath) ? `/${pathname.slice(basePath.length)}` : pathname;
  const pathWithoutLocale = sitePath.replace(/^\/en(?=\/|$)/, '') || '/';
  const localePath = locale === 'en'
    ? `/en${pathWithoutLocale === '/' ? '/' : pathWithoutLocale}`
    : pathWithoutLocale;
  return localePath;
}
