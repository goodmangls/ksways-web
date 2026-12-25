import Script from 'next/script';
import { buildCalEmbedScript, type CalEmbedTarget } from '@/lib/cal-embed';

type Props = {
  target: CalEmbedTarget;
  lang: 'en' | 'ko-KR';
};

// lazyOnload runs after the window load event, so the embed never competes with the hero
// image for LCP. The button is position: fixed, so it causes no layout shift when it appears.
export function CalFloatingButton({ target, lang }: Props) {
  return (
    <Script id="cal-floating-button" strategy="lazyOnload">
      {buildCalEmbedScript(target, lang)}
    </Script>
  );
}
