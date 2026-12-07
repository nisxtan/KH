import { routing } from '@/i18n/routing';

export const SITE_URL = 'https://www.kiranhandicraftenterprises.com.np';
export const SITE_NAME = 'Kiran Handicraft Enterprises';
export const SITE_ALTERNATE_NAMES = ['Kiran Handicraft', 'Kiran Handicraft Enterprise'];

export function getLocalizedUrl(locale: string, pathname = ''): string {
  const normalizedPath = pathname && !pathname.startsWith('/') ? `/${pathname}` : pathname;
  if (locale === routing.defaultLocale) {
    return normalizedPath ? `${SITE_URL}${normalizedPath}` : SITE_URL;
  }
  return `${SITE_URL}/${locale}${normalizedPath}`;
}

export function buildAlternates(locale: string, pathname = '') {
  const languages: Record<string, string> = {};
  for (const loc of routing.locales) {
    languages[loc] = getLocalizedUrl(loc, pathname);
  }
  languages['x-default'] = getLocalizedUrl(routing.defaultLocale, pathname);

  return {
    canonical: getLocalizedUrl(locale, pathname),
    languages,
  };
}
