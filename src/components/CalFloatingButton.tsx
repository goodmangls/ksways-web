import Script from 'next/script';
import { buildCalEmbedScript } from '@/lib/cal-embed';

type Props = {
  calLink: string;
  lang: 'en' | 'ko-KR';
};

// lazyOnload runs after the window load event, so the embed never competes with the hero
// image for LCP. The button is position: fixed, so it causes no layout shift when it appears.
export function CalFloatingButton({ calLink, lang }: Props) {
  return (
    <Script id="cal-floating-button" strategy="lazyOnload">
      {buildCalEmbedScript(calLink, lang)}
    </Script>
  );
}
