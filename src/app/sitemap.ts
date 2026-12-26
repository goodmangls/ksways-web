import type { MetadataRoute } from 'next';
import { guidePagePath, guidePages } from '@/lib/guide-pages';
import { servicePagePath, servicePages } from '@/lib/service-pages';
import { koreanServicePagePath, koreanServicePages } from '@/lib/service-pages.kr';
import { siteUrl } from '@/lib/seo';

// lastmod is the date the visible copy last changed, maintained by hand next to the content.
// It is never the build time: a lastmod that moves on every deploy tells search engines nothing.
// Bump a date only when the words a reader sees change, and leave it out for a route whose last
// content change can't be confirmed.
const staticRoutes: Array<{ route: string; contentUpdated?: string }> = [
  { route: '/', contentUpdated: '2026-12-26' },
  { route: '/kr', contentUpdated: '2026-12-26' },
  { route: '/quote', contentUpdated: '2026-12-26' },
  { route: '/kr/quote', contentUpdated: '2026-12-26' },
  { route: '/privacy', contentUpdated: '2026-12-26' },
  { route: '/kr/privacy', contentUpdated: '2026-12-26' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceRoutes = servicePages.map((page) => ({ route: servicePagePath(page.slug), contentUpdated: page.contentUpdated }));
  const koreanServiceRoutes = koreanServicePages.map((page) => ({ route: koreanServicePagePath(page.slug), contentUpdated: page.contentUpdated }));
  const guideRoutes = guidePages.map((page) => ({ route: guidePagePath(page.slug), contentUpdated: page.contentUpdated }));

  return [...staticRoutes, ...serviceRoutes, ...koreanServiceRoutes, ...guideRoutes].map(({ route, contentUpdated }) => ({
    url: `${siteUrl}${route === '/' ? '' : route}`,
    ...(contentUpdated ? { lastModified: contentUpdated } : {}),
    changeFrequency: route === '/' || route === '/kr' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : route === '/kr' ? 0.9 : 0.8,
  }));
}
