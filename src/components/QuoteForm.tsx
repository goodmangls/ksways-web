'use client';

import { Check, Copy, ExternalLink, Mail, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import {
  buildQuoteEmailText,
  buildQuoteGmailComposeUrl,
  buildQuoteMailto,
  buildQuoteOutlookComposeUrl,
  formatQuoteFieldValue,
  getMissingRequiredQuoteFields,
  getQuoteSectionProgress,
  getShipmentTypeForTransportMode,
  getVisibleQuoteSections,
  isDgCargo,
  QUOTE_MAILTO_LENGTH_LIMIT,
  quoteFormFields,
  requiredQuoteFieldNames,
  transportModeOptions,
  type QuoteFormValues,
  type QuoteSectionProgress,
} from '@/lib/quote-form';
import { bookingUrl as defaultBookingUrl, contactEmail } from '@/lib/seo';
import { QuoteField } from './QuoteField';
import { BodyText, SectionHeading } from './Typography';

const sectionLabels = {
  company: 'Company contact',
  route: 'Mode & route',
  cargo: 'Cargo details',
  ocean: 'Ocean equipment',
  handling: 'Handling & commercial notes',
} as const;

const sectionDescriptions = {
  company: 'Who should our team contact for the quotation?',
  route: 'Make the transport mode visible first, then capture origin, destination, and Incoterms.',
  cargo: 'Weight, volume, and cargo facts needed for air, LCL, FCL, general cargo, and DG cargo pricing.',
  ocean: 'FCL equipment details aligned with carrier booking screens: DRY, RF, FR, OT, TK, quantity, and OOG gauge status.',
  handling: 'Operational constraints that affect feasibility, DG acceptance, cost, and routing quality.',
} as const;

const sectionAnchor = (section: keyof typeof sectionLabels) => `quote-section-${section}`;

// 완료 표시는 bronze 위 ink 텍스트(DESIGN.md 대비 규칙). 두 갈래를 한 줄에 두면
// brand-palette 가드가 한 줄 안의 bronze·white 를 짝으로 오인하므로 줄을 나눈다.
const stepMarkerClass = 'inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-black';
const stepMarkerDoneClass = 'bg-accent text-navy';
const stepMarkerPendingClass = 'border border-white/24 text-white/70';

function getStepStatus({ requiredTotal, requiredDone, filledCount, complete }: QuoteSectionProgress) {
  if (requiredTotal === 0) {
    return filledCount > 0 ? `${filledCount} added` : 'Optional';
  }

  return complete ? 'Done' : `${requiredDone} of ${requiredTotal} required`;
}

/** 사이드바 요약 — 견적 판단에 쓰이는 핵심 항목만. 비어 있는 행은 내보내지 않는다. */
function getSummaryRows(values: QuoteFormValues): Array<[string, string]> {
  const origin = values.origin?.trim();
  const destination = values.destination?.trim();
  const mode = values.transportMode && values.transportMode !== 'Not sure' ? values.transportMode : '';
  const rows: Array<[string, string]> = [
    ['Mode', mode],
    ['Route', origin || destination ? `${origin || '—'} → ${destination || '—'}` : ''],
    ['Commodity', formatQuoteFieldValue(values, 'commodity')],
    ['Weight', formatQuoteFieldValue(values, 'grossWeight')],
    ['Volume', formatQuoteFieldValue(values, 'cbm')],
  ];

  return rows.filter(([, rowValue]) => rowValue);
}

type QuoteFormProps = {
  initialValues?: QuoteFormValues;
  navigate?: (href: string) => void;
  bookingUrl?: string;
};

export function QuoteForm({
  initialValues = { transportMode: 'Not sure', shipmentType: 'Not sure' },
  navigate,
  bookingUrl = defaultBookingUrl,
}: QuoteFormProps) {
  const [values, setValues] = useState<QuoteFormValues>(initialValues);
  const [validationMessage, setValidationMessage] = useState('');
  // Set by the first failed "Choose email app" press; from then on each empty
  // required field carries aria-invalid and its own message until it is filled.
  const [showFieldErrors, setShowFieldErrors] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const [emailOptionsOpen, setEmailOptionsOpen] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const emailOptionsRef = useRef<HTMLDivElement>(null);
  const emailOptionsTriggerRef = useRef<HTMLButtonElement>(null);
  const href = useMemo(() => buildQuoteMailto(values), [values]);
  const gmailHref = useMemo(() => buildQuoteGmailComposeUrl(values), [values]);
  const outlookHref = useMemo(() => buildQuoteOutlookComposeUrl(values), [values]);
  const emailText = useMemo(() => buildQuoteEmailText(values), [values]);
  const visibleSections = useMemo(() => getVisibleQuoteSections(values), [values]);
  const sectionProgress = useMemo(() => getQuoteSectionProgress(values), [values]);
  const summaryRows = useMemo(() => getSummaryRows(values), [values]);
  const dgSelected = isDgCargo(values);
  const missingRequiredFields = getMissingRequiredQuoteFields(values);
  const canOpenEmail = missingRequiredFields.length === 0;
  const mailtoOverLimit = href.length > QUOTE_MAILTO_LENGTH_LIMIT;
  const lengthWarning = 'This request is long — some email apps may truncate the prepared draft. We recommend “Copy request summary” and pasting the full details into your email instead.';

  useEffect(() => {
    if (!emailOptionsOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    emailOptionsRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      emailOptionsTriggerRef.current?.focus();
    };
  }, [emailOptionsOpen]);

  function update(name: keyof QuoteFormValues, value: string) {
    setValidationMessage('');
    setValues((current) => ({ ...current, [name]: value }));
  }

  function updateTransportMode(value: string) {
    setValidationMessage('');
    setValues((current) => {
      const previousDefault = getShipmentTypeForTransportMode(current.transportMode);
      const shouldSyncShipmentType = !current.shipmentType || current.shipmentType === 'Not sure' || current.shipmentType === previousDefault;

      return {
        ...current,
        transportMode: value,
        shipmentType: shouldSyncShipmentType ? getShipmentTypeForTransportMode(value) : current.shipmentType,
      };
    });
  }

  function focusFirstMissingField() {
    const firstMissingName = requiredQuoteFieldNames.find((name) => !values[name]?.trim());
    const field = firstMissingName ? formRef.current?.querySelector<HTMLElement>(`[name="${firstMissingName}"]`) : null;
    field?.focus();
    field?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function handleChooseEmailApp(event: MouseEvent<HTMLButtonElement>) {
    const missing = getMissingRequiredQuoteFields(values);

    if (missing.length > 0) {
      setValidationMessage(`Please complete required fields: ${missing.join(', ')}.`);
      setShowFieldErrors(true);
      focusFirstMissingField();
      return;
    }

    setCopyStatus('');
    emailOptionsTriggerRef.current = event.currentTarget;
    setEmailOptionsOpen(true);
  }

  function closeEmailOptions() {
    setEmailOptionsOpen(false);
  }

  function handleEmailOptionsKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      closeEmailOptions();
      return;
    }

    if (event.key !== 'Tab') {
      return;
    }

    const dialog = emailOptionsRef.current;
    const focusableElements = dialog
      ? Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'))
      : [];
    const firstElement = focusableElements[0];
    const lastElement = focusableElements.at(-1);

    if (!firstElement || !lastElement) {
      event.preventDefault();
      return;
    }

    if (event.shiftKey && (document.activeElement === firstElement || document.activeElement === dialog)) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }

  function handleDefaultEmailClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!navigate) {
      return;
    }

    event.preventDefault();
    navigate(href);
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(emailText);
      setCopyStatus('Request summary copied.');
    } catch {
      setCopyStatus(`Copy failed. Please email ${contactEmail} directly.`);
    }
  }

  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-20 sm:px-10 lg:px-14">
      {/* Below sm the form sits straight on the page: the white card, its padding and the
          grey transport panel cost ~50px of a 375px screen (design review F-004). */}
      <div className="grid gap-8 sm:rounded-[36px] sm:border sm:border-navy/10 sm:bg-white sm:p-8 sm:shadow-surface lg:grid-cols-[1.2fr_.8fr] lg:p-10">
        <form ref={formRef} className="grid gap-8" aria-label="KS WAYS structured freight quote form" noValidate>
          <div>
            <p className="text-sm font-black uppercase tracking-[.14em] text-accent-ink">Quote details</p>
            <SectionHeading size="md" className="mt-3">Prepare an air or ocean freight request.</SectionHeading>
            <BodyText size="md" measure="default" className="mt-4">
              Choose the transport mode first. The form then keeps the most useful route, cargo, equipment, and special-handling fields visible for KS WAYS review. Nothing is sent automatically; you review the prepared email before sending.
            </BodyText>
          </div>

          <fieldset className="sm:rounded-[28px] sm:border sm:border-navy/10 sm:bg-paper sm:p-5">
            <legend className="text-sm font-black uppercase tracking-[.14em] text-accent-ink sm:px-2">Transport mode *</legend>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
              {transportModeOptions.map((option) => {
                const isActive = (values.transportMode ?? 'Not sure') === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => updateTransportMode(option.value)}
                    className={`rounded-2xl border p-4 text-left transition ${isActive ? 'border-accent-ink bg-navy text-white shadow-raised' : 'border-border-control bg-white text-navy hover:border-accent'}`}
                  >
                    <span className="block text-lg font-black">{option.label}</span>
                    <span className={`mt-1 block text-xs font-bold leading-snug ${isActive ? 'text-white/64' : 'text-navy/66'}`}>{option.helper}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {visibleSections.map((section) => (
            <fieldset key={section} id={sectionAnchor(section)} className="grid scroll-mt-8 gap-4">
              <legend className="text-lg font-black tracking-[-.03em] text-navy">{sectionLabels[section]}</legend>
              <p className="text-sm leading-relaxed text-navy/70">{sectionDescriptions[section]}</p>
              <div className="grid gap-4 md:grid-cols-2">
                {quoteFormFields
                  .filter((field) => field.section === section)
                  .map((field) => (
                    <QuoteField
                      key={field.name}
                      field={field}
                      value={values[field.name] ?? ''}
                      highlighted={dgSelected && (field.name === 'unNumber' || field.name === 'dgClass')}
                      invalid={showFieldErrors && Boolean(field.required) && !values[field.name]?.trim()}
                      onChange={update}
                    />
                  ))}
              </div>
            </fieldset>
          ))}
          {dgSelected ? (
            <div className="rounded-[26px] border border-accent-ink/20 bg-accent-tint p-5 text-sm font-bold leading-relaxed text-navy/70">
              DG cargo selected — please add UN No., DG class, and attach MSDS / DG declaration when the email draft opens.
            </div>
          ) : null}

          <div className="rounded-[28px] border border-navy/10 bg-white p-5 sm:bg-paper lg:hidden">
            <p className="text-sm font-black uppercase tracking-[.14em] text-accent-ink">Review</p>
            <p className="mt-2 text-sm leading-relaxed text-navy/64">
              {canOpenEmail ? 'All required fields are ready.' : `${missingRequiredFields.length} required fields left before opening a clean email draft.`}
            </p>
            {validationMessage ? <p className="mt-3 text-sm font-black text-warning">{validationMessage}</p> : null}
            {mailtoOverLimit ? (
              <p role="status" className="mt-3 rounded-2xl border border-warning/25 bg-warning/8 p-4 text-sm font-bold leading-relaxed text-warning">
                {lengthWarning}
              </p>
            ) : null}
            <button
              type="button"
              onClick={handleChooseEmailApp}
              className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-navy px-6 text-center font-black text-white transition hover:bg-accent-ink"
            >
              Choose email app
            </button>
          </div>
        </form>

        {/* 진행 단계·요약이 붙어 패널이 뷰포트보다 길어질 수 있다. sticky 요소가 뷰포트보다 길면
            아랫부분이 스크롤 끝까지 안 보이므로, 데스크톱에서는 패널 자체가 스크롤되게 한다.
            CTA 는 그래서 진행 단계보다 위에 둔다 — 768px 노트북에서도 첫 화면에 남도록. */}
        <aside className="self-start rounded-[30px] bg-navy p-6 text-white shadow-panel sm:p-7 lg:sticky lg:top-8 lg:max-h-[calc(100dvh-4rem)] lg:overflow-y-auto">
          <p className="font-mono text-xs font-black uppercase tracking-[.18em] text-accent-soft/78">Email handoff</p>
          <h3 className="mt-4 text-2xl font-black leading-[1.12] tracking-[-.02em]">Review the draft, then choose your inbox.</h3>
          <BodyText size="md" tone="onDark" className="mt-4">
            Complete the required basics, then open a prepared email to {contactEmail}. Attach packing list, invoice, MSDS, photos, or equipment drawings in your email client if needed.
          </BodyText>
          {validationMessage ? (
            <div className="mt-5 rounded-2xl border border-warning-bright/40 bg-warning-bright/12 p-4 text-sm font-bold leading-relaxed text-warning-text" role="alert">
              {validationMessage}
            </div>
          ) : null}
          {mailtoOverLimit ? (
            <p role="status" className="mt-4 rounded-2xl border border-warning-bright/40 bg-warning-bright/12 p-4 text-sm font-bold leading-relaxed text-warning-text">
              {lengthWarning}
            </p>
          ) : null}
          <button
            type="button"
            onClick={handleChooseEmailApp}
            className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-accent px-6 text-center font-black text-navy shadow-cta transition hover:scale-[1.015]"
          >
            Choose email app
          </button>
          <button
            type="button"
            onClick={handleCopySummary}
            className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/16 px-6 text-center font-black text-white transition hover:border-accent-soft/70 hover:bg-white/[.08]"
          >
            Copy request summary
          </button>
          {copyStatus ? <p className="mt-3 text-sm font-bold text-accent-soft">{copyStatus}</p> : null}
          <p className="mt-4 text-xs font-semibold leading-relaxed text-white/66">
            The prepared draft is addressed to {contactEmail}. Nothing is submitted to a server from this page.
          </p>
          {bookingUrl ? (
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-black text-accent-soft underline-offset-4 transition hover:underline"
            >
              Prefer to talk it through? Book a consultation
              <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
            </a>
          ) : null}
          <nav aria-label="Quote form progress" className="mt-6">
            <ol className="grid gap-1">
              {sectionProgress.map((step, index) => {
                const done = step.requiredTotal > 0 && step.complete;

                return (
                  <li key={step.section}>
                    <a
                      href={`#${sectionAnchor(step.section)}`}
                      className="flex min-h-11 items-center gap-3 rounded-2xl px-3 py-2 transition hover:bg-white/[.06]"
                    >
                      <span aria-hidden="true" className={`${stepMarkerClass} ${done ? stepMarkerDoneClass : stepMarkerPendingClass}`}>
                        {done ? <Check className="size-4" strokeWidth={3} /> : index + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-black text-white">{sectionLabels[step.section]}</span>
                        <span className={`block text-xs font-bold ${done ? 'text-accent-soft' : 'text-white/56'}`}>{getStepStatus(step)}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className="mt-4 border-t border-white/12 pt-4 text-sm leading-relaxed sm:rounded-2xl sm:border sm:bg-white/[.06] sm:p-4">
            <p className="font-black text-white">Your request so far</p>
            {summaryRows.length > 0 ? (
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
                {summaryRows.map(([label, rowValue]) => (
                  <div key={label} className="contents">
                    <dt className="text-white/56">{label}</dt>
                    <dd className="min-w-0 font-bold text-white [overflow-wrap:anywhere]">{rowValue}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-2 text-white/66">Nothing entered yet.</p>
            )}
          </div>
          <div className="mt-4 border-t border-white/12 pt-4 text-sm leading-relaxed text-white/66 sm:rounded-2xl sm:border sm:bg-white/[.06] sm:p-4">
            <p className="font-black text-white">Recommended attachments</p>
            <ul className="mt-3 grid gap-2">
              <li>• Packing list / commercial invoice</li>
              <li>• MSDS or DG declaration, if applicable</li>
              <li>• Container stuffing plan, cargo photos, drawings</li>
              <li>• Reefer temperature, OOG dimensions, free-time needs</li>
            </ul>
          </div>
        </aside>
      </div>

      {emailOptionsOpen ? (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-navy/72 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeEmailOptions();
            }
          }}
        >
          <div
            ref={emailOptionsRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="email-options-title"
            tabIndex={-1}
            onKeyDown={handleEmailOptionsKeyDown}
            className="relative max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-[30px] bg-white p-6 text-navy shadow-dialog sm:p-8"
          >
            <button
              type="button"
              aria-label="Close email options"
              title="Close"
              onClick={closeEmailOptions}
              className="absolute right-5 top-5 inline-flex size-11 items-center justify-center rounded-full border border-navy/12 bg-paper transition hover:border-accent hover:bg-white"
            >
              <X aria-hidden="true" className="size-5" />
            </button>

            <p className="font-mono text-xs font-black uppercase tracking-[.18em] text-accent-ink">Email handoff</p>
            <h2 id="email-options-title" className="mt-3 pr-12 text-2xl font-black leading-[1.12] tracking-[-.02em]">
              Choose where to open the draft.
            </h2>
            <p className="mt-3 text-sm font-bold text-navy/64">To: {contactEmail}</p>

            {mailtoOverLimit ? (
              <p role="status" className="mt-5 rounded-2xl border border-warning/25 bg-warning/8 p-4 text-sm font-bold leading-relaxed text-warning">
                {lengthWarning}
              </p>
            ) : null}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href={href}
                onClick={handleDefaultEmailClick}
                className="flex min-h-[76px] items-center gap-4 rounded-2xl border border-navy/12 bg-navy px-5 py-4 text-white transition hover:bg-accent-ink"
              >
                <Mail aria-hidden="true" className="size-6 shrink-0 text-white" />
                <span>
                  <span className="block font-black text-white">Default email app</span>
                  <span className="mt-1 block text-xs font-semibold text-white/64">Uses the app configured on this device.</span>
                </span>
              </a>
              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border border-navy/12 bg-paper px-5 py-4 transition hover:border-accent hover:bg-white"
              >
                <span className="font-black">Gmail</span>
                <ExternalLink aria-hidden="true" className="size-5 shrink-0" />
              </a>
              <a
                href={outlookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border border-navy/12 bg-paper px-5 py-4 transition hover:border-accent hover:bg-white"
              >
                <span className="font-black">Outlook Web</span>
                <ExternalLink aria-hidden="true" className="size-5 shrink-0" />
              </a>
              <button
                type="button"
                onClick={handleCopySummary}
                className="flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border border-navy/12 bg-paper px-5 py-4 text-left transition hover:border-accent hover:bg-white"
              >
                <span className="font-black">Copy request summary</span>
                <Copy aria-hidden="true" className="size-5 shrink-0" />
              </button>
            </div>

            {copyStatus ? <p role="status" className="mt-4 text-sm font-black text-accent-ink">{copyStatus}</p> : null}
            <p className="mt-5 text-xs font-semibold leading-relaxed text-navy/66">
              If the default app does not open, use Gmail, Outlook Web, or copy the request into another email service.
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
