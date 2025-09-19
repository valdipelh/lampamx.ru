import ru from '../locales/ru.json';
import ua from '../locales/ua.json';
import kz from '../locales/kz.json';
import uz from '../locales/uz.json';

export type Locale = 'ru' | 'ua' | 'kz' | 'uz';

export const locales: Record<Locale, any> = {
  ru,
  ua,
  kz,
  uz
};

export const defaultLocale: Locale = 'ru';

export function getLocaleFromUrl(url: string): Locale {
  const segments = url.split('/').filter(Boolean);
  const locale = segments[0] as Locale;
  return locales[locale] ? locale : defaultLocale;
}

export function t(locale: Locale, key: string): string {
  const keys = key.split('.');
  let value = locales[locale];
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value || key;
}

export function detectBrowserLanguage(): Locale {
  if (typeof window === 'undefined') return defaultLocale;
  
  const browserLang = navigator.language.toLowerCase();
  
  if (browserLang.startsWith('uk')) return 'ua';
  if (browserLang.startsWith('kk')) return 'kz';
  if (browserLang.startsWith('uz')) return 'uz';
  if (browserLang.startsWith('ru')) return 'ru';
  
  return defaultLocale;
}

export function getLocalizedUrl(locale: Locale, path: string = ''): string {
  if (locale === defaultLocale) {
    return path || '/';
  }
  return `/${locale}${path}`;
}