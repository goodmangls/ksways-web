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
