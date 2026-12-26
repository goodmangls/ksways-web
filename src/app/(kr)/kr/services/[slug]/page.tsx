import { notFound } from 'next/navigation';
import { KoreanServicePage } from '@/components/KoreanServicePage';
import { getKoreanServicePage, koreanServicePages } from '@/lib/service-pages.kr';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return koreanServicePages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  return getKoreanServicePage((await params).slug)?.meta ?? {};
}

export default async function KoreanServiceRoute({ params }: Props) {
  const page = getKoreanServicePage((await params).slug);
  if (!page) notFound();
  return <KoreanServicePage page={page} />;
}
