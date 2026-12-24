import { Analytics } from '@vercel/analytics/next';
import '@/app/globals.css';
import { calEmbedTargetFromBookingUrl } from '@/lib/cal-embed';
import { bookingUrl } from '@/lib/seo';
import { CalFloatingButton } from './CalFloatingButton';
import { CalFloatingVisibility } from './CalFloatingVisibility';

const calTarget = calEmbedTargetFromBookingUrl(bookingUrl);

type RootDocumentProps = {
  lang: 'en' | 'ko-KR';
  children: React.ReactNode;
};

// (en)/(kr) 루트 레이아웃이 공유하는 문서 셸. lang 은 route group 레이아웃이 정적으로
// 지정한다 — headers() 같은 동적 API 를 쓰면 전 라우트가 SSG 를 잃으므로 금지.
export function RootDocument({ lang, children }: RootDocumentProps) {
  const isVercel = process.env.VERCEL === '1';

  return (
    <html lang={lang}>
      <body>
        {children}
        {/* Cal.com floating booking button. Rendered only when the booking URL points at
            cal.com, so local and CI builds without the env var load no third-party script. */}
        {calTarget ? <CalFloatingButton target={calTarget} lang={lang} /> : null}
        {calTarget ? <CalFloatingVisibility /> : null}
        {/* Vercel Analytics 는 Vercel 위에서만 주입한다. /_vercel/insights/* 는 Vercel
            플랫폼이 제공하는 라우트라, 평범한 `next start`(CI e2e·자체 호스팅)에서는
            404 + MIME 거부가 콘솔 에러로 남는다 — smoke 스펙의 "no console errors" 가
            실제로 이걸 잡았다. 프로덕션 비콘은 동일 출처라 CSP 는 'self' 로 충분하다. */}
        {isVercel ? <Analytics /> : null}
      </body>
    </html>
  );
}
