import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import nextConfig, { buildContentSecurityPolicy } from '../next.config';
import sitemap from '@/app/sitemap';
import { homeSeo, shareImage } from '@/lib/seo';
import { guidePages } from '@/lib/guide-pages';
import { servicePages } from '@/lib/service-pages';
import { homeContent } from '@/lib/content';

/** Every file under `dirs` whose path matches `pattern`, recursively. */
function listSourceFiles(dirs: string[], pattern: RegExp): string[] {
  return dirs.flatMap((dir) =>
    readdirSync(join(process.cwd(), dir), { recursive: true, encoding: 'utf8' })
      .map((entry) => join(dir, entry))
      .filter((file) => pattern.test(file)),
  );
}

/** Brand spellings that must never appear in copy. `KS WAYS` is the only correct form. */
const COLLAPSED_BRAND_SPELLINGS = ['KSWAYS', 'KSWays', 'KS Ways'] as const;

/** The registered legal entity is spelled `KSWAYS CO.,LTD.` (business registration,
 *  supplied 2026-11-01). It is a legal fact, not the brand, so exactly this string is
 *  exempt; `KSWAYS` anywhere else is still a collapsed brand. */
const LEGAL_ENTITY_NAME = 'KSWAYS CO.,LTD.';

/** Positioning DESIGN.md explicitly rules out of public copy. */
const FORBIDDEN_COPY = [
  'MLM',
  'network-marketing',
  'Network Marketing',
  'Goodman GLS family',
  'Korea-based local company',
] as const;

/** Every user-visible string in the copy data, with a path for readable failures. */
function copyStrings(): { path: string; value: string }[] {
  const out: { path: string; value: string }[] = [];
  const walk = (node: unknown, path: string) => {
    if (typeof node === 'string') out.push({ path, value: node });
    else if (Array.isArray(node)) node.forEach((v, i) => walk(v, `${path}[${i}]`));
    else if (node && typeof node === 'object') {
      for (const [k, v] of Object.entries(node)) walk(v, `${path}.${k}`);
    }
  };
  walk(homeContent, 'homeContent');
  walk(servicePages, 'servicePages');
  walk(guidePages, 'guidePages');
  return out;
}

describe('site quality hardening', () => {
  it('allows Next/Image to render approved Unsplash CDN images without exposing API keys', () => {
    expect(nextConfig.images?.remotePatterns).toContainEqual({
      protocol: 'https',
      hostname: 'images.unsplash.com',
    });
    expect(JSON.stringify(nextConfig)).not.toContain('UNSPLASH_ACCESS_KEY');
  });

  it('sets baseline production security headers for every route', async () => {
    expect(typeof nextConfig.headers).toBe('function');
    const headers = await nextConfig.headers?.();
    const globalHeaders = headers?.find((entry) => entry.source === '/(.*)')?.headers ?? [];
    const headerMap = new Map(globalHeaders.map((header) => [header.key.toLowerCase(), header.value]));

    expect(headerMap.get('strict-transport-security')).toContain('max-age=63072000');
    expect(headerMap.get('x-content-type-options')).toBe('nosniff');
    expect(headerMap.get('referrer-policy')).toBe('strict-origin-when-cross-origin');
    expect(headerMap.get('permissions-policy')).toContain('camera=()');
    expect(headerMap.get('x-frame-options')).toBe('DENY');
  });

  it('enforces a Content-Security-Policy limited to approved third parties', async () => {
    const headers = await nextConfig.headers?.();
    const globalHeaders = headers?.find((entry) => entry.source === '/(.*)')?.headers ?? [];
    const headerMap = new Map(globalHeaders.map((header) => [header.key.toLowerCase(), header.value]));

    expect(headerMap.get('content-security-policy')).toBeTruthy();

    const prodCsp = buildContentSecurityPolicy(false);
    expect(prodCsp).toContain("default-src 'self'");
    expect(prodCsp).toContain('https://images.unsplash.com');
    // The Intercom chat widget was replaced by the Cal.com booking popup; its origins must not return.
    expect(prodCsp).not.toMatch(/intercom/i);
    // Cal.com is opened for exactly the embed script and its booking iframe, nothing wider.
    expect(prodCsp).toMatch(/script-src [^;]*https:\/\/app\.cal\.com/);
    expect(prodCsp).toContain('frame-src https://app.cal.com;');
    expect(prodCsp).not.toMatch(/\*\.cal\.com/);
    expect(prodCsp).toContain("object-src 'none'");
    expect(prodCsp).toContain("base-uri 'self'");
    expect(prodCsp).toContain("frame-ancestors 'none'");
    expect(prodCsp).not.toContain('unsafe-eval');
    expect(prodCsp).not.toContain(' ws: ');
    // Vercel Analytics 는 프로덕션에서 동일 출처 /_vercel/insights/* 만 쓴다.
    // 개발용 디버그 스크립트 출처가 프로덕션 정책에 새어 들어가면 안 된다.
    expect(prodCsp).not.toContain('va.vercel-scripts.com');

    const devCsp = buildContentSecurityPolicy(true);
    expect(devCsp).toContain("'unsafe-eval'");
    expect(devCsp).toContain('https://va.vercel-scripts.com');
  });

  it('keeps README aligned with the public KS WAYS brand and current route set', () => {
    const readme = readFileSync(join(process.cwd(), 'README.md'), 'utf8');

    expect(readme).toContain('# KS WAYS Web');
    expect(readme).not.toMatch(/\bKSWAYS\b/);
    expect(readme).toContain('/services/air-freight-korea');
    expect(readme).toContain('/services/ocean-freight-korea');
    expect(readme).toContain('/services/exw-pickup-korea');
    expect(readme).toContain('/network/korea-agent-network');
    expect(readme).toContain('DESIGN.md');
  });

  it('never collapses the brand spelling in user-visible copy', () => {
    // There used to be a `scripts/qa-capture.js` (now deleted) that checked this
    // against a live server, and an assertion here that read its source to
    // confirm it still *mentioned* the rule. That was a proxy for a proxy: the
    // script needed Playwright and a running server, so it never ran in CI, and
    // grepping its text proved nothing about the copy.
    //
    // Walking the exported copy data tests the actual strings, and it sidesteps
    // identifier noise — `NEXT_PUBLIC_KSWAYS_BOOKING_URL` and `utm_source=ksways`
    // are code, not copy, and would trip a raw file scan.
    const offenders = copyStrings().filter(({ value }) =>
      COLLAPSED_BRAND_SPELLINGS.some((term) => value.replaceAll(LEGAL_ENTITY_NAME, '').includes(term)),
    );

    expect(offenders).toEqual([]);
  });

  it('never leaks the positioning DESIGN.md rules out', () => {
    // DESIGN.md "Don't": the brand is not a Korea-based local company, and
    // internal or unrelated-business language must not surface in public copy.
    const offenders = copyStrings().filter(({ value }) =>
      FORBIDDEN_COPY.some((term) => value.toLowerCase().includes(term.toLowerCase())),
    );

    expect(offenders).toEqual([]);
  });

  it('defines visible keyboard focus and reduced-motion safeguards globally', () => {
    const css = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8');

    expect(css).toContain(':focus-visible');
    expect(css).toContain('outline: 3px solid var(--ks-accent-soft)');
    expect(css).toContain('@media (prefers-reduced-motion: reduce)');
    expect(css).toContain('scroll-behavior: auto');
    expect(css).toContain('animation-duration: 0.01ms');
  });

  it('keeps colour and opacity feedback under reduced motion instead of killing every transition', () => {
    const css = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8');
    const reduced = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));

    expect(reduced).not.toContain('transition-duration: 0.01ms');
    expect(reduced).toMatch(/transition-property: opacity, color, background-color[^;]*!important;/);
    expect(reduced).not.toMatch(/transition-property:[^;]*\btransform\b/);
  });

  it('pauses the hero slideshow and its credits together', () => {
    const css = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8');

    expect(css).toMatch(/\[data-paused='true'\] \.ks-hero-bg-slide,\s*\[data-paused='true'\] \.ks-hero-bg-attribution\s*\{\s*animation-play-state: paused;/);
  });

  it('keeps shadow and gradient colours in tokens, not raw rgba() inside arbitrary classes', () => {
    // brand-palette.test.ts only sees hex. An rgba() spelling of navy or bronze
    // inside `shadow-[…]` or `bg-[…]` would slip past a palette change, so every
    // such value lives in globals.css (--ks-shadow-*, bg-glow-*) instead.
    const offenders = listSourceFiles(['src/components', 'src/app'], /\.tsx$/)
      .filter((file) => !/\.test\.tsx$/.test(file))
      .flatMap((file) =>
        readFileSync(file, 'utf8')
          .split('\n')
          .map((line, index) => ({ file, line: index + 1, text: line }))
          .filter(({ text }) => /\[[^\]]*(rgba?|hsla?)\(/.test(text)),
      )
      .map(({ file, line }) => `${file}:${line}`);

    expect(offenders).toEqual([]);
  });

  // FAQ affordance·CTA·trustCards·히어로 슬라이드 마크업 검증은 소스-grep에서 렌더 테스트로 이관됨:
  // HomePage.render.test.tsx / ServiceLandingPage.render.test.tsx 참조.
  // max-w 컨테이너 클래스 검증은 시각 회귀 영역으로 descope (component-render-tests design §3.3).
  it('keeps the rotating hero background animation defined in global CSS', () => {
    const css = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8');

    expect(css).toContain('@keyframes ks-hero-bg-cycle');
    expect(css).toContain('animation-delay: calc(var(--ks-slide-index) * 7s)');
  });

  it('sets share-card images and Twitter metadata for home and service pages', () => {
    for (const locale of ['en', 'kr'] as const) {
      expect(homeSeo[locale].twitter).toMatchObject({ card: 'summary_large_image', images: [shareImage] });
      expect(homeSeo[locale].openGraph?.images).toEqual([shareImage]);
    }

    for (const page of [...servicePages, ...guidePages]) {
      expect(page.meta.twitter, `${page.slug} twitter metadata`).toMatchObject({ card: 'summary_large_image', images: [shareImage] });
    }
  });

  it('keeps chat widgets out and loads the Cal.com popup only after page load', () => {
    // Intercom averaged 2-3 conversations a month over six months, so it was replaced by a Cal.com
    // booking popup. The popup must load lazily so it never competes with the hero for LCP.
    const rootDocument = readFileSync(join(process.cwd(), 'src/components/RootDocument.tsx'), 'utf8');
    const calButton = readFileSync(join(process.cwd(), 'src/components/CalFloatingButton.tsx'), 'utf8');

    expect(rootDocument).not.toMatch(/intercom/i);
    expect(rootDocument).not.toContain("from 'next/script'");
    expect(calButton).toContain('strategy="lazyOnload"');
  });

  it('sets SSR document language per locale root layout without dynamic APIs', () => {
    // 정적 렌더링(SSG) 보존 가드: 과거엔 proxy 가 x-ksways-pathname 헤더를 주입하고
    // 루트 레이아웃이 headers() 로 읽어 lang 을 정했는데, headers() 는 동적 API 라서
    // 전 라우트를 요청별 렌더링으로 강제했다. 지금은 (en)/(kr) route group 이 각자
    // 루트 레이아웃에서 lang 을 정적으로 지정한다 — 동적 API 재유입을 여기서 막는다.
    const enLayout = readFileSync(join(process.cwd(), 'src/app/(en)/layout.tsx'), 'utf8');
    const krLayout = readFileSync(join(process.cwd(), 'src/app/(kr)/layout.tsx'), 'utf8');
    const rootDocument = readFileSync(join(process.cwd(), 'src/components/RootDocument.tsx'), 'utf8');

    expect(enLayout).toContain('lang="en"');
    expect(krLayout).toContain('lang="ko-KR"');
    expect(rootDocument).toContain('<html lang={lang} suppressHydrationWarning>');
    for (const source of [enLayout, krLayout, rootDocument]) {
      expect(source).not.toContain('next/headers');
    }
    expect(existsSync(join(process.cwd(), 'src/proxy.ts'))).toBe(false);
    expect(existsSync(join(process.cwd(), 'src/components/HtmlLangSync.tsx'))).toBe(false);
  });

  it('keeps sitemap entries prioritized with service/network routes and no stale static-only policy', () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls).toContain('https://ksways.co');
    expect(urls).toContain('https://ksways.co/kr');
    expect(urls).toContain('https://ksways.co/quote');
    expect(urls).toContain('https://ksways.co/network/korea-agent-network');
    expect(urls.some((url) => url.includes('/services/'))).toBe(true);
    expect(urls).toContain('https://ksways.co/kr/quote');
    expect(entries.length).toBe(4 + servicePages.length + guidePages.length);

    const home = entries.find((entry) => entry.url === 'https://ksways.co');
    expect(home?.priority).toBe(1);
    expect(home?.changeFrequency).toBe('weekly');
    const service = entries.find((entry) => entry.url.includes('/services/'));
    expect(service?.priority).toBe(0.8);
    expect(service?.changeFrequency).toBe('monthly');
  });
});
