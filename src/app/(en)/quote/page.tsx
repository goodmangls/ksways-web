import type { Metadata } from 'next';
import { QuotePage } from '@/components/QuotePage';
import { brandName, shareImage, siteUrl } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Freight Quote Request — KS WAYS',
  description: 'Submit structured cargo details for a KS WAYS ocean, air, express, multimodal, or special cargo quote review.',
  alternates: {
    canonical: '/quote',
    languages: { en: '/quote', 'ko-KR': '/kr/quote', 'x-default': '/quote' },
  },
  openGraph: {
    title: 'Freight Quote Request — KS WAYS',
    description: 'Structured quote request form for ocean freight, air freight, and special cargo review.',
    url: `${siteUrl}/quote`,
    siteName: brandName,
    type: 'website',
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Freight Quote Request — KS WAYS',
    description: 'Structured quote request form for ocean freight, air freight, and special cargo review.',
    images: [shareImage],
  },
};

// Freight Quote Request — the shared page lives in QuotePage (also used by /kr/quote).
export default function EnglishQuotePage() {
  return <QuotePage locale="en" />;
}
