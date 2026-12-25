import { Suspense } from 'react';
import { homeContent } from '@/lib/content';
import { getQuoteInitialValues, type QuoteLocale } from '@/lib/quote-form';
import { quoteDirectUi } from '@/lib/quote-form-ui';
import { getQuoteSendConfig } from '@/lib/quote-send';
import { contactEmail } from '@/lib/seo';
import { QuoteForm } from './QuoteForm';
import { QuoteFormFromSearch } from './QuoteFormFromSearch';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { BodyText } from './Typography';

const heroCopy = {
  en: {
    eyebrow: 'Freight Quote Request',
    title: 'Get a quote for ocean, air, and special cargo.',
    body: `Start with the transport mode, complete the key cargo facts, then review a prepared email to ${contactEmail}. Nothing is sent automatically.`,
  },
  kr: {
    eyebrow: '견적 요청',
    title: '해상·항공·특수 화물 견적을 요청하세요.',
    body: `운송 방식을 고르고 핵심 화물 정보를 채운 뒤, ${contactEmail} 앞으로 작성된 이메일을 확인하세요. 자동으로 전송되는 내용은 없습니다.`,
  },
} as const;

/**
 * /quote 와 /kr/quote 가 공유하는 견적 페이지. 폼 UI 와 이메일 작성 로직은 하나이고
 * 언어만 locale 로 바뀐다. 헤더의 언어 버튼은 같은 견적서의 다른 언어로 간다 —
 * 입력한 내용은 같은 탭의 sessionStorage 로 이어진다(QuoteForm restoreDraft).
 */
export function QuotePage({ locale }: { locale: QuoteLocale }) {
  const copy = heroCopy[locale];
  const home = homeContent[locale];
  const isKr = locale === 'kr';
  // Read at build time (the page is static): without a key the page never offers to send by itself.
  const directSend = getQuoteSendConfig(process.env) !== null;

  return (
    // data-cal-hidden: 이 페이지는 폼 안에 상담 예약 링크가 있으므로 떠 있는 Cal.com 버튼을 숨긴다(globals.css).
    <main data-cal-hidden className={`min-h-screen bg-surface text-ink ${isKr ? 'break-keep' : ''}`}>
      <section className="relative overflow-hidden bg-band text-ink">
        <div className="absolute inset-0 bg-glow-hero" />
        <SiteHeader
          nav={home.nav}
          homeHref={isKr ? '/kr' : '/'}
          toggleHref={isKr ? '/quote' : '/kr/quote'}
          quoteHref={isKr ? '/kr/quote' : '/quote'}
        />
        <div id="content" className="relative z-10 mx-auto max-w-[1280px] px-6 pb-8 sm:px-10 lg:px-14">
          <div className="max-w-5xl py-10 lg:py-14">
            <p className="text-sm font-black uppercase tracking-[.16em] text-accent-text">{copy.eyebrow}</p>
            <h1 className="ks-type-hero mt-5 text-[clamp(40px,6vw,82px)] font-black leading-[1.04] tracking-[-.028em] text-balance sm:leading-[1] sm:tracking-[-.03em]">{copy.title}</h1>
            <BodyText measure="default" className="mt-6">
              {directSend ? quoteDirectUi[locale].heroBody(contactEmail) : copy.body}
            </BodyText>
          </div>
        </div>
      </section>

      {/* The fallback is the form itself with default values, so the prerendered HTML already
          reserves its height. A null fallback painted the footer mid-screen and then pushed it
          down when the client form arrived: CLS 0.43 (guarded by e2e/layout-shift.spec.ts). */}
      <Suspense fallback={<QuoteForm initialValues={getQuoteInitialValues(null)} locale={locale} directSend={directSend} />}>
        <QuoteFormFromSearch locale={locale} directSend={directSend} />
      </Suspense>
      <SiteFooter footer={home.footer} />
    </main>
  );
}
