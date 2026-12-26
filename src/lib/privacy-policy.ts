import type { Metadata } from 'next';
import { privacyPolicyLink, type Locale } from './i18n';
import { privacyPolicyEn } from './privacy-policy.en';
import { privacyPolicyKr } from './privacy-policy.kr';
import { brandName, shareImage, siteUrl } from './seo';

/** One run of policy text. `lead` is printed bold in front of it; `href` turns the text into a link. */
export type PolicyText = { lead?: string; text: string; href?: string };
export type PolicyCell = string | PolicyText;
export type PolicyTable = { type: 'table'; columns: string[]; rows: PolicyCell[][] };
export type PolicyBlock = ({ type: 'paragraph' } & PolicyText) | { type: 'list'; items: PolicyText[] } | PolicyTable;
export type PolicySection = { id: string; title: string; blocks: PolicyBlock[] };
/** The approved policy itself (privacy-policy.en.ts, privacy-policy.kr.ts). */
export type PrivacyPolicyText = { intro: string; sections: PolicySection[] };

type PrivacyPolicy = PrivacyPolicyText & {
  effectiveLabel: string;
  effectiveDate: string;
  home: string;
  contents: string;
  /** English only: which version applies when the two differ. */
  precedence?: { text: string; link: string };
};

export const privacyPolicies: Record<Locale, PrivacyPolicy> = {
  en: {
    ...privacyPolicyEn,
    effectiveLabel: 'Effective date',
    effectiveDate: '1 January 2027',
    home: 'Home',
    contents: 'On this page',
    precedence: { text: 'If the English and Korean versions differ, the Korean version applies.', link: 'Read the Korean version' },
  },
  kr: {
    ...privacyPolicyKr,
    effectiveLabel: '시행일',
    effectiveDate: '2027년 1월 1일',
    home: '홈',
    contents: '목차',
  },
};

const metaCopy: Record<Locale, { title: string; description: string; ogLocale: string }> = {
  en: {
    title: 'Privacy Policy — KSWAYS',
    description: 'What personal data KSWAYS handles for quote inquiries, call bookings and shipments, how long it is kept, and how to have it corrected or deleted.',
    ogLocale: 'en_US',
  },
  kr: {
    title: '개인정보 처리방침 — KSWAYS',
    description: 'KSWAYS가 견적 문의, 상담 예약, 운송 업무에서 처리하는 개인정보의 항목, 보유 기간, 열람·정정·삭제 요청 방법을 안내합니다.',
    ogLocale: 'ko_KR',
  },
};

export function privacyMetadata(locale: Locale): Metadata {
  const { title, description, ogLocale } = metaCopy[locale];
  const { en, kr } = privacyPolicyLink;
  const path = privacyPolicyLink[locale].href;
  return {
    title,
    description,
    alternates: { canonical: path, languages: { en: en.href, 'ko-KR': kr.href, 'x-default': en.href } },
    openGraph: { title, description, url: `${siteUrl}${path}`, siteName: brandName, locale: ogLocale, type: 'website', images: [shareImage] },
    twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  };
}
