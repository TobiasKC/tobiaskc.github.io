import { defaultLocale, isLocale, locales, type Locale } from './config';
import { de } from './ui/de';
import { en } from './ui/en';
import { es } from './ui/es';
import { fr } from './ui/fr';

const dictionaries = { en, de, fr, es } as const;

/** Locale from the first path segment; English (unprefixed) otherwise. */
export function getLocale(url: URL): Locale {
  const first = url.pathname.split('/').filter(Boolean)[0]?.replace(/\.html$/, '');
  return isLocale(first) ? first : defaultLocale;
}

export const t = (locale: Locale) => dictionaries[locale];

/** Replace `{name}` placeholders in a dictionary string. */
export const fmt = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));

/** Prefix a site path ("/", "/#work", "/projects/x") with the locale. English stays unprefixed. */
export function localizePath(path: string, locale: Locale): string {
  if (locale === defaultLocale) return path;
  // Home is built as /de.html (build.format: 'file'), so link to /de rather than /de/.
  if (path === '/' || path.startsWith('/#')) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** The current page's path without its locale prefix or .html suffix. */
export function stripLocale(url: URL): string {
  const segments = url.pathname.replace(/\.html$/, '').split('/').filter(Boolean);
  if (isLocale(segments[0])) segments.shift();
  if (segments[0] === 'index' && segments.length === 1) segments.shift();
  return `/${segments.join('/')}`;
}

export const alternatePaths = (url: URL) =>
  locales.map((locale) => ({ locale, path: localizePath(stripLocale(url), locale) }));

export const localeParams = () => locales.map((locale) => (locale === defaultLocale ? undefined : locale));
