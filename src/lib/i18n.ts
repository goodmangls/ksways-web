export const locales = ['en', 'kr'] as const;
export type Locale = (typeof locales)[number];

export function getLocaleFromPath(pathname: string): Locale {
  return pathname === '/kr' || pathname.startsWith('/kr/') ? 'kr' : 'en';
}

function stripLocale(pathname: string): string {
  if (pathname === '/kr') return '/';
  if (pathname.startsWith('/kr/')) return pathname.slice(3) || '/';
  return pathname || '/';
}

export function getLocalizedPath(pathname: string, locale: Locale): string {
  const cleanPath = stripLocale(pathname);
  if (locale === 'en') return cleanPath;
  return cleanPath === '/' ? '/kr' : `/kr${cleanPath}`;
}

export function getAlternateHref(pathname: string, locale: Locale): string {
  return getLocalizedPath(pathname, locale);
}

/**
 * Where each language reads the privacy policy. Lives here, not next to the policy text, so the quote
 * form can link to it without shipping the whole policy to the browser. The Korean label is the exact
 * name the Standard Personal Information Protection Guidelines (Article 20) require.
 */
export const privacyPolicyLink: Record<Locale, { label: string; href: string }> = {
  en: { label: 'Privacy Policy', href: '/privacy' },
  kr: { label: '개인정보 처리방침', href: '/kr/privacy' },
};

/**
 * English service pages that also exist in Korean. The language toggle, both pages' hreflang and the
 * sitemap read this map, so a new Korean page is announced everywhere or nowhere.
 */
const koreanTwins: Record<string, string> = {
  '/services/air-freight-korea': '/kr/services/air-freight-korea',
  '/services/ocean-freight-korea': '/kr/services/ocean-freight-korea',
};

export function koreanTwinPath(englishPath: string): string | undefined {
  return koreanTwins[englishPath];
}

/** hreflang map for a paired page, or undefined: a page must not claim a translation that does not exist. */
export function twinLanguages(englishPath: string): Record<string, string> | undefined {
  const korean = koreanTwinPath(englishPath);
  return korean ? { en: englishPath, 'ko-KR': korean, 'x-default': englishPath } : undefined;
}
