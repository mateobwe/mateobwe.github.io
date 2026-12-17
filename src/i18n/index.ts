import en from './en.json';
import fr from './fr.json';
import ja from './ja.json';

export type UIKey = keyof typeof en;

/** Every locale with a dictionary (ja is prepared but empty). */
export const ALL_LOCALES = ['en', 'fr', 'ja'] as const;
export type Locale = (typeof ALL_LOCALES)[number];

/** Locales that actually get pages. Add 'ja' here (and in astro.config.mjs) once ja.json is filled. */
export const PUBLISHED_LOCALES = ['en', 'fr'] as const satisfies readonly Locale[];
export type PublishedLocale = (typeof PUBLISHED_LOCALES)[number];

export const DEFAULT_LOCALE: PublishedLocale = 'en';

export const LOCALE_LABELS: Record<Locale, string> = { en: 'English', fr: 'Français', ja: '日本語' };

const dictionaries: Record<Locale, Partial<Record<UIKey, string>>> = { en, fr, ja };

/** Returns a translator for `locale`, falling back to English for missing keys. */
export function useTranslations(locale: Locale) {
  return (key: UIKey): string => dictionaries[locale][key] ?? en[key];
}

/** Machine-readable value for <time datetime>, matching the displayed precision. */
export function isoDate(date: Date, precision: 'month' | 'year'): string {
  return date.toISOString().slice(0, precision === 'year' ? 4 : 7);
}

/** Prefix a site-relative path with the locale (no prefix for the default locale). */
export function localizePath(path: string, locale: Locale): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return locale === DEFAULT_LOCALE ? clean : `/${locale}${clean === '/' ? '/' : clean}`;
}

/** Strip a leading locale segment from a pathname. */
export function stripLocale(pathname: string): string {
  const m = pathname.match(/^\/(fr|ja)(\/|$)/);
  return m ? pathname.slice(m[1].length + 1) || '/' : pathname;
}

/** Pick a localized field from a content entry's `i18n` block, falling back to the base value. */
export function pick<T extends { i18n?: Partial<Record<Locale, { title?: string; summary?: string } | undefined>> }>(
  data: T,
  field: 'title' | 'summary',
  locale: Locale,
  base: string,
): string {
  return data.i18n?.[locale]?.[field] ?? base;
}

/** Locale-aware date, e.g. "15 March 2026" / "15 mars 2026". Dates from content are UTC midnight. */
export function formatDate(date: Date, locale: Locale, style: 'long' | 'month' | 'year' = 'long'): string {
  const opts: Intl.DateTimeFormatOptions =
    style === 'long'
      ? { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }
      : style === 'month'
        ? { year: 'numeric', month: 'short', timeZone: 'UTC' }
        : { year: 'numeric', timeZone: 'UTC' };
  return new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : locale, opts).format(date);
}
