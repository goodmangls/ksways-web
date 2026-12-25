import { notFound } from 'next/navigation';
import { ServiceLandingPage } from '@/components/ServiceLandingPage';
import { getGuidePage, guidePages } from '@/lib/guide-pages';

export function generateStaticParams() {
  return guidePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return getGuidePage(slug)?.meta ?? {};
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getGuidePage(slug);
  if (!page) notFound();

  return <ServiceLandingPage page={page} basePath="guides" />;
}
