import type { Metadata } from 'next';
import { QuotePage } from '@/components/QuotePage';
import { brandName, shareImage, siteUrl } from '@/lib/seo';

const title = '견적 요청 — KS WAYS';
const description = '해상·항공·특송·복합운송·특수 화물 견적에 필요한 화물 정보를 정리해 KS WAYS 에 이메일로 보내세요.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/kr/quote',
    languages: { en: '/quote', 'ko-KR': '/kr/quote', 'x-default': '/quote' },
  },
  openGraph: {
    title,
    description,
    url: `${siteUrl}/kr/quote`,
    siteName: brandName,
    locale: 'ko_KR',
    type: 'website',
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [shareImage],
  },
};

export default function KoreanQuotePage() {
  return <QuotePage locale="kr" />;
}
