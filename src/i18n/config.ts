export const locales = ['en', 'de', 'fr', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeLabels: Record<Locale, { short: string; name: string }> = {
  en: { short: 'EN', name: 'English' },
  de: { short: 'DE', name: 'Deutsch' },
  fr: { short: 'FR', name: 'Français' },
  es: { short: 'ES', name: 'Español' },
};

export const ogLocales: Record<Locale, string> = {
  en: 'en_GB',
  de: 'de_DE',
  fr: 'fr_FR',
  es: 'es_ES',
};

export const isLocale = (value: unknown): value is Locale => locales.includes(value as Locale);
