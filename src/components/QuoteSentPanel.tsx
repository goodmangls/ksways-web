import { Check } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { QuoteDirectUi } from '@/lib/quote-form-ui';
import { contactEmail } from '@/lib/seo';
import { BodyText } from './Typography';

type QuoteSentPanelProps = {
  address: string;
  ui: QuoteDirectUi;
  copyLabel: string;
  copyStatus: string;
  onCopy: () => void;
  onSendAnother: () => void;
};

/** Takes the form's place after a confirmed send. Focus moves to the heading so it is read out and in view. */
export function QuoteSentPanel({ address, ui, copyLabel, copyStatus, onCopy, onSendAnother }: QuoteSentPanelProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-20 sm:px-10 lg:px-14">
      <div className="rounded-[30px] bg-navy p-6 text-white shadow-panel sm:p-10">
        <span aria-hidden="true" className="inline-flex size-12 items-center justify-center rounded-full bg-accent text-navy">
          <Check className="size-6" strokeWidth={3} />
        </span>
        <h2 ref={headingRef} tabIndex={-1} className="mt-5 text-2xl font-black leading-[1.12] tracking-[-.02em]">
          {ui.sentHeading}
        </h2>
        <BodyText size="md" tone="inverse" measure="default" className="mt-4 [overflow-wrap:anywhere]">
          {ui.sentBody(address)}
        </BodyText>
        <BodyText size="md" tone="inverse" measure="default" className="mt-3">
          {ui.sentFiles(contactEmail)}
        </BodyText>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-accent px-7 text-center font-black text-navy shadow-cta transition hover:scale-[1.015]"
          >
            {copyLabel}
          </button>
          <button
            type="button"
            onClick={onSendAnother}
            className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/16 px-7 text-center font-black text-white transition hover:border-accent-soft/70 hover:bg-white/[.08]"
          >
            {ui.sendAnother}
          </button>
        </div>
        {copyStatus ? <p role="status" className="mt-4 text-sm font-bold text-accent-soft">{copyStatus}</p> : null}
      </div>
    </section>
  );
}
