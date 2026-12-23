import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('quote page route integration', () => {
  it('adds a dedicated /quote page with the structured quote form component', () => {
    const page = readFileSync(join(process.cwd(), 'src/app/(en)/quote/page.tsx'), 'utf8');
    const shared = readFileSync(join(process.cwd(), 'src/components/QuotePage.tsx'), 'utf8');

    expect(page).toContain('metadata');
    expect(page).toContain('<QuotePage locale="en"');
    // 영문·국문 견적서는 같은 페이지 본문(QuotePage)과 같은 폼을 쓴다.
    expect(shared).toContain('Freight Quote Request');
    expect(shared).toContain('<QuoteForm');
  });

  it('connects /quote from sitemap and homepage quote CTAs', () => {
    const sitemap = readFileSync(join(process.cwd(), 'src/app/sitemap.ts'), 'utf8');
    const homePage = readFileSync(join(process.cwd(), 'src/components/HomePage.tsx'), 'utf8');
    const readme = readFileSync(join(process.cwd(), 'README.md'), 'utf8');

    expect(sitemap).toContain("'/quote'");
    expect(sitemap).toContain("'/kr/quote'");
    // 국문 홈의 견적 버튼은 /kr/quote 로 간다 — 경로는 locale 에서 만든다.
    expect(homePage).toContain("const quoteHref = getLocalizedPath('/quote', locale)");
    expect(readme).toContain('/quote — structured freight quote request form');
  });

  it('routes special cargo service CTAs to the contextual quote form', () => {
    const serviceLandingPage = readFileSync(join(process.cwd(), 'src/components/ServiceLandingPage.tsx'), 'utf8');
    const quotePage = readFileSync(join(process.cwd(), 'src/components/QuotePage.tsx'), 'utf8');

    expect(serviceLandingPage).toContain("/quote?service=${page.quoteServiceKey}");
    expect(serviceLandingPage).toContain('quoteServiceKey');
    // /quote 를 정적으로 유지하기 위해 searchParams 는 서버 페이지가 아니라
    // Suspense 아래 클라이언트 래퍼(QuoteFormFromSearch)가 읽는다.
    expect(quotePage).toContain('<Suspense');
    expect(quotePage).toContain('QuoteFormFromSearch');
    const wrapper = readFileSync(join(process.cwd(), 'src/components/QuoteFormFromSearch.tsx'), 'utf8');
    expect(wrapper).toContain('useSearchParams');
    expect(wrapper).toContain('getQuoteInitialValues');
  });

  it('adds a Korean /kr/quote page on the shared quote page with Korean metadata and hreflang', () => {
    const page = readFileSync(join(process.cwd(), 'src/app/(kr)/kr/quote/page.tsx'), 'utf8');
    const enPage = readFileSync(join(process.cwd(), 'src/app/(en)/quote/page.tsx'), 'utf8');

    expect(page).toContain('<QuotePage locale="kr"');
    expect(page).toContain("canonical: '/kr/quote'");
    expect(page).toContain('견적 요청');
    for (const source of [page, enPage]) {
      expect(source).toContain("'ko-KR': '/kr/quote'");
      expect(source).toContain("en: '/quote'");
    }
  });

  it('keeps Korean words whole on /kr/quote, like the Korean home page', () => {
    // Without break-keep, Hangul wraps between any two syllables ("특/수 화물", "견적/을").
    const shared = readFileSync(join(process.cwd(), 'src/components/QuotePage.tsx'), 'utf8');
    expect(shared).toContain("${isKr ? 'break-keep' : ''}");
  });
});
