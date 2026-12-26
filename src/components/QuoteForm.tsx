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
  getQuoteFormFields,
  getQuoteOptionLabel,
  getTransportModeOptions,
  getVisibleQuoteSections,
  isDgCargo,
  isQuoteEmail,
  parseQuoteDraft,
  QUOTE_DRAFT_STORAGE_KEY,
  QUOTE_MAILTO_LENGTH_LIMIT,
  requiredQuoteFieldNames,
  type QuoteFormValues,
  type QuoteLocale,
  type QuoteSectionProgress,
} from '@/lib/quote-form';
import { privacyPolicyLink } from '@/lib/i18n';
import { getQuoteFormUi, quoteDirectUi, quoteFormUi, type QuoteFormUi } from '@/lib/quote-form-ui';
import { bookingUrl as defaultBookingUrl, contactEmail } from '@/lib/seo';
import { QuoteField } from './QuoteField';
import { QuoteSentPanel } from './QuoteSentPanel';
import { BodyText, SectionHeading } from './Typography';
import { useQuoteSend } from './useQuoteSend';

type QuoteSectionKey = keyof QuoteFormUi['sectionLabels'];

const sectionAnchor = (section: QuoteSectionKey) => `quote-section-${section}`;

// 완료 표시는 bronze 위 ink 텍스트(DESIGN.md 대비 규칙). 두 갈래를 한 줄에 두면
// brand-palette 가드가 한 줄 안의 bronze·white 를 짝으로 오인하므로 줄을 나눈다.
const stepMarkerClass = 'inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-black';
const stepMarkerDoneClass = 'bg-accent text-navy';
const stepMarkerPendingClass = 'border border-white/24 text-white/70';
const asideSecondaryButtonClass = 'mt-3 inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/16 px-6 text-center font-black text-white transition hover:border-accent-soft/70 hover:bg-white/[.08]';

function getStepStatus({ requiredTotal, requiredDone, filledCount, complete }: QuoteSectionProgress, ui: QuoteFormUi) {
  if (requiredTotal === 0) {
    return filledCount > 0 ? ui.stepAdded(filledCount) : ui.stepOptional;
  }

  return complete ? ui.stepDone : ui.stepRequired(requiredDone, requiredTotal);
}

/** 사이드바 요약 — 견적 판단에 쓰이는 핵심 항목만. 비어 있는 행은 내보내지 않는다. */
function getSummaryRows(values: QuoteFormValues, ui: QuoteFormUi, locale: QuoteLocale): Array<[string, string]> {
  const origin = values.origin?.trim();
  const destination = values.destination?.trim();
  const mode = values.transportMode && values.transportMode !== 'Not sure' ? getQuoteOptionLabel(values.transportMode, locale) : '';
  const rows: Array<[string, string]> = [
    [ui.summary.mode, mode],
    [ui.summary.route, origin || destination ? `${origin || '—'} → ${destination || '—'}` : ''],
    [ui.summary.commodity, formatQuoteFieldValue(values, 'commodity')],
    [ui.summary.weight, formatQuoteFieldValue(values, 'grossWeight')],
    [ui.summary.volume, formatQuoteFieldValue(values, 'cbm')],
  ];

  return rows.filter(([, rowValue]) => rowValue);
}

function readStoredDraft(): QuoteFormValues {
  try {
    return parseQuoteDraft(window.sessionStorage.getItem(QUOTE_DRAFT_STORAGE_KEY)) ?? {};
  } catch {
    // 저장소를 막은 브라우저에서는 복원 없이 빈 폼으로 시작한다.
    return {};
  }
}

/** Opens in a new tab: a request opened with ?service= is not restored from the saved draft on the way back. */
function PrivacyLink({ locale, className }: { locale: QuoteLocale; className: string }) {
  const { label, href } = privacyPolicyLink[locale];
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center gap-1.5 text-xs font-bold underline underline-offset-4 ${className}`}>
      {label}
      <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
    </a>
  );
}

type QuoteFormProps = {
  initialValues?: QuoteFormValues;
  navigate?: (href: string) => void;
  bookingUrl?: string;
  /** 화면·이메일 초안 언어. /quote 는 'en', /kr/quote 는 'kr'. */
  locale?: QuoteLocale;
  /** 같은 탭에 저장된 초안을 불러온다(언어 전환·새로고침). ?service= 로 온 경우에는 끈다. */
  restoreDraft?: boolean;
  /** Show "Send request", which posts to /api/quote. On only when the build has RESEND_API_KEY. */
  directSend?: boolean;
};

export function QuoteForm({
  initialValues = { transportMode: 'Not sure', shipmentType: 'Not sure' },
  navigate,
  bookingUrl = defaultBookingUrl,
  locale = 'en',
  restoreDraft = false,
  directSend = false,
}: QuoteFormProps) {
  const ui = getQuoteFormUi(locale, directSend);
  const directUi = quoteDirectUi[locale];
  const fields = getQuoteFormFields(locale, directSend);
  const transportModes = getTransportModeOptions(locale);
  // restoreDraft 는 QuoteFormFromSearch 만 켠다. 그 래퍼는 useSearchParams 때문에 서버에서
  // 프리렌더되지 않고(Suspense fallback 만 HTML 에 들어간다) 브라우저에서 처음 그려지므로,
  // 첫 state 에서 sessionStorage 를 읽어도 수화 불일치가 없고 값이 바뀌며 생기는 레이아웃 이동도 없다.
  const [values, setValues] = useState<QuoteFormValues>(() => (restoreDraft ? { ...initialValues, ...readStoredDraft() } : initialValues));
  const [validationMessage, setValidationMessage] = useState('');
  // Set by the first failed "Choose email app" press; from then on each empty
  // required field carries aria-invalid and its own message until it is filled.
  const [showFieldErrors, setShowFieldErrors] = useState(false);
  const [copyStatus, setCopyStatus] = useState('');
  const [emailOptionsOpen, setEmailOptionsOpen] = useState(false);
  const { sending, sentTo, trapRef, send, reset } = useQuoteSend(locale);
  const formRef = useRef<HTMLFormElement>(null);
  const emailOptionsRef = useRef<HTMLDivElement>(null);
  const emailOptionsTriggerRef = useRef<HTMLButtonElement>(null);
  const href = useMemo(() => buildQuoteMailto(values, locale), [values, locale]);
  const gmailHref = useMemo(() => buildQuoteGmailComposeUrl(values, locale), [values, locale]);
  const outlookHref = useMemo(() => buildQuoteOutlookComposeUrl(values, locale), [values, locale]);
  const emailText = useMemo(() => buildQuoteEmailText(values, locale), [values, locale]);
  const visibleSections = useMemo(() => getVisibleQuoteSections(values), [values]);
  const sectionProgress = useMemo(() => getQuoteSectionProgress(values), [values]);
  const summaryRows = useMemo(() => getSummaryRows(values, ui, locale), [values, ui, locale]);
  const dgSelected = isDgCargo(values);
  const missingRequiredFields = getMissingRequiredQuoteFields(values, locale, directSend);
  const canOpenEmail = missingRequiredFields.length === 0;
  const mailtoOverLimit = href.length > QUOTE_MAILTO_LENGTH_LIMIT;
  // Only a prepared draft can be cut off, so beside "Send request" the warning waits in the dialog.
  const showPageLengthWarning = mailtoOverLimit && !directSend;
  const emailMalformed = directSend && Boolean(values.emailOrPhone?.trim()) && !isQuoteEmail(values.emailOrPhone?.trim());
  const lengthWarning = ui.lengthWarning;
  const sendLabel = sending ? directUi.sending : directUi.sendRequest;
  const primaryLabel = directSend ? sendLabel : ui.chooseEmailApp;

  useEffect(() => {
    try {
      if (sentTo) window.sessionStorage.removeItem(QUOTE_DRAFT_STORAGE_KEY);
      else window.sessionStorage.setItem(QUOTE_DRAFT_STORAGE_KEY, JSON.stringify(values));
    } catch {
      // 저장 실패는 무시한다 — 폼은 그대로 동작한다.
    }
  }, [values, sentTo]);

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
    const firstMissingName = requiredQuoteFieldNames.find((name) => !values[name]?.trim()) ?? (emailMalformed ? 'emailOrPhone' : undefined);
    const field = firstMissingName ? formRef.current?.querySelector<HTMLElement>(`[name="${firstMissingName}"]`) : null;
    field?.focus();
    field?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  /** Shows what is missing and returns false until the request can go out. */
  function checkRequest() {
    if (missingRequiredFields.length === 0 && !emailMalformed) return true;

    setValidationMessage(missingRequiredFields.length > 0 ? ui.missingFields(missingRequiredFields.join(', ')) : directUi.invalidEmail);
    setShowFieldErrors(true);
    focusFirstMissingField();
    return false;
  }

  async function handleSend() {
    if (sending || !checkRequest()) return;

    setValidationMessage('');
    setCopyStatus('');
    if (!(await send(values))) setValidationMessage(directUi.sendFailed(contactEmail));
  }

  function handleSendAnother() {
    setValues(initialValues);
    setShowFieldErrors(false);
    setCopyStatus('');
    reset();
  }

  function handleChooseEmailApp(event: MouseEvent<HTMLButtonElement>) {
    if (!checkRequest()) return;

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
      setCopyStatus(ui.copied);
    } catch {
      setCopyStatus(ui.copyFailed(contactEmail));
    }
  }

  if (sentTo) {
    return (
      <QuoteSentPanel address={sentTo} ui={directUi} copyLabel={ui.copySummary} copyStatus={copyStatus} onCopy={handleCopySummary} onSendAnother={handleSendAnother} />
    );
  }

  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-20 sm:px-10 lg:px-14">
      {/* Below sm the form sits straight on the page: the white card, its padding and the
          grey transport panel cost ~50px of a 375px screen (design review F-004). */}
      <div className="grid gap-8 sm:rounded-[36px] sm:border sm:border-ink/10 sm:bg-raised sm:p-8 sm:shadow-surface lg:grid-cols-[1.2fr_.8fr] lg:p-10">
        <form ref={formRef} className="grid gap-8" aria-label={ui.formLabel} noValidate>
          <div>
            <p className="text-sm font-black uppercase tracking-[.14em] text-accent-text">{ui.eyebrow}</p>
            <SectionHeading size="md" className="mt-3">{ui.heading}</SectionHeading>
            <BodyText size="md" measure="default" className="mt-4">
              {ui.intro}
            </BodyText>
          </div>

          <fieldset disabled={sending} className="sm:rounded-[28px] sm:border sm:border-ink/10 sm:bg-surface sm:p-5">
            <legend className="text-sm font-black uppercase tracking-[.14em] text-accent-text sm:px-2">{ui.transportLegend}</legend>
            {/* Cards are at least 9rem wide, as many per row as fit. Five fixed columns at xl left
                74px for "Multimodal" (101px), which ran past the card edge. */}
            <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] gap-3">
              {transportModes.map((option) => {
                const isActive = (values.transportMode ?? 'Not sure') === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => updateTransportMode(option.value)}
                    className={`rounded-2xl border p-4 text-left transition ${isActive ? 'border-accent-text bg-navy text-white shadow-raised' : 'border-control bg-raised text-ink hover:border-accent'}`}
                  >
                    <span className="block text-lg font-black">{option.label}</span>
                    <span className={`mt-1 block text-xs font-bold leading-snug ${isActive ? 'text-white/64' : 'text-ink/66'}`}>{option.helper}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {visibleSections.map((section) => (
            <fieldset key={section} id={sectionAnchor(section)} disabled={sending} className="grid scroll-mt-8 gap-4">
              <legend className="text-lg font-black tracking-[-.03em] text-ink">{ui.sectionLabels[section]}</legend>
              <p className="text-sm leading-relaxed text-ink/70">{ui.sectionDescriptions[section]}</p>
              <div className="grid gap-4 md:grid-cols-2">
                {fields
                  .filter((field) => field.section === section)
                  .map((field) => (
                    <QuoteField
                      key={field.name}
                      field={field}
                      value={values[field.name] ?? ''}
                      highlighted={dgSelected && (field.name === 'unNumber' || field.name === 'dgClass')}
                      invalid={showFieldErrors && ((Boolean(field.required) && !values[field.name]?.trim()) || (field.name === 'emailOrPhone' && emailMalformed))}
                      errorText={field.name === 'emailOrPhone' && emailMalformed ? directUi.invalidEmail : undefined}
                      onChange={update}
                      locale={locale}
                    />
                  ))}
              </div>
            </fieldset>
          ))}
          {dgSelected ? (
            <div className="rounded-[26px] border border-accent-text/20 bg-tint p-5 text-sm font-bold leading-relaxed text-ink/70">
              {ui.dgNotice}
            </div>
          ) : null}

          <div className="rounded-[28px] border border-ink/10 bg-raised p-5 sm:bg-surface lg:hidden">
            <p className="text-sm font-black uppercase tracking-[.14em] text-accent-text">{ui.review}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/64">
              {canOpenEmail ? ui.allReady : ui.fieldsLeft(missingRequiredFields.length)}
            </p>
            {validationMessage ? <p className="mt-3 text-sm font-black text-alert">{validationMessage}</p> : null}
            {showPageLengthWarning ? (
              <p role="status" className="mt-3 rounded-2xl border border-alert/25 bg-alert/8 p-4 text-sm font-bold leading-relaxed text-alert">
                {lengthWarning}
              </p>
            ) : null}
            <button
              type="button"
              onClick={directSend ? handleSend : handleChooseEmailApp}
              aria-disabled={sending || undefined}
              className="mt-4 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-ink px-6 text-center font-black text-raised transition hover:bg-accent-text"
            >
              {primaryLabel}
            </button>
            {directSend ? (
              <>
                <p className="mt-3 text-xs font-semibold leading-relaxed text-ink/66">{ui.noServer(contactEmail)}</p>
                <PrivacyLink locale={locale} className="text-accent-text" />
              </>
            ) : null}
          </div>
          {directSend ? (
            <div aria-hidden="true" className="sr-only">
              <input ref={trapRef} data-quote-trap type="text" name="ks-extra" tabIndex={-1} autoComplete="off" />
            </div>
          ) : null}
        </form>

        {/* 진행 단계·요약이 붙어 패널이 뷰포트보다 길어질 수 있다. sticky 요소가 뷰포트보다 길면
            아랫부분이 스크롤 끝까지 안 보이므로, 데스크톱에서는 패널 자체가 스크롤되게 한다.
            CTA 는 그래서 진행 단계보다 위에 둔다 — 768px 노트북에서도 첫 화면에 남도록. */}
        <aside className="self-start rounded-[30px] bg-navy p-6 text-white shadow-panel sm:p-7 lg:sticky lg:top-8 lg:max-h-[calc(100dvh-4rem)] lg:overflow-y-auto">
          <p className="font-mono text-xs font-black uppercase tracking-[.18em] text-accent-soft/78">{ui.asideEyebrow}</p>
          <h3 className="mt-4 text-2xl font-black leading-[1.12] tracking-[-.02em]">{ui.asideHeading}</h3>
          <BodyText size="md" tone="inverse" className="mt-4">
            {ui.asideBody(contactEmail)}
          </BodyText>
          {validationMessage ? (
            <div className="mt-5 rounded-2xl border border-warning-bright/40 bg-warning-bright/12 p-4 text-sm font-bold leading-relaxed text-warning-text" role="alert">
              {validationMessage}
            </div>
          ) : null}
          {showPageLengthWarning ? (
            <p role="status" className="mt-4 rounded-2xl border border-warning-bright/40 bg-warning-bright/12 p-4 text-sm font-bold leading-relaxed text-warning-text">
              {lengthWarning}
            </p>
          ) : null}
          <button
            type="button"
            onClick={directSend ? handleSend : handleChooseEmailApp}
            aria-disabled={sending || undefined}
            className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-accent px-6 text-center font-black text-navy shadow-cta transition hover:scale-[1.015]"
          >
            {primaryLabel}
          </button>
          {directSend ? (
            <button type="button" onClick={handleChooseEmailApp} className={asideSecondaryButtonClass}>
              {ui.chooseEmailApp}
            </button>
          ) : null}
          <button
            type="button"
            onClick={handleCopySummary}
            className={asideSecondaryButtonClass}
          >
            {ui.copySummary}
          </button>
          {copyStatus ? <p className="mt-3 text-sm font-bold text-accent-soft">{copyStatus}</p> : null}
          <p className="mt-4 text-xs font-semibold leading-relaxed text-white/66">
            {ui.noServer(contactEmail)}
          </p>
          <PrivacyLink locale={locale} className="text-accent-soft" />
          {bookingUrl ? (
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-black text-accent-soft underline-offset-4 transition hover:underline"
            >
              {ui.bookConsultation}
              <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
            </a>
          ) : null}
          <nav aria-label={ui.progressLabel} className="mt-6">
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
                        <span className="block text-sm font-black text-white">{ui.sectionLabels[step.section]}</span>
                        <span className={`block text-xs font-bold ${done ? 'text-accent-soft' : 'text-white/56'}`}>{getStepStatus(step, ui)}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className="mt-4 border-t border-white/12 pt-4 text-sm leading-relaxed sm:rounded-2xl sm:border sm:bg-white/[.06] sm:p-4">
            <p className="font-black text-white">{ui.soFar}</p>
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
              <p className="mt-2 text-white/66">{ui.nothingYet}</p>
            )}
          </div>
          <div className="mt-4 border-t border-white/12 pt-4 text-sm leading-relaxed text-white/66 sm:rounded-2xl sm:border sm:bg-white/[.06] sm:p-4">
            <p className="font-black text-white">{ui.attachmentsTitle}</p>
            <ul className="mt-3 grid gap-2">
              {ui.attachments.map((item) => (
                <li key={item}>• {item}</li>
              ))}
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
            className="relative max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-[30px] bg-raised p-6 text-ink shadow-dialog sm:p-8"
          >
            <button
              type="button"
              aria-label={ui.closeEmailOptions}
              title={ui.close}
              onClick={closeEmailOptions}
              className="absolute right-5 top-5 inline-flex size-11 items-center justify-center rounded-full border border-ink/12 bg-surface transition hover:border-accent hover:bg-raised"
            >
              <X aria-hidden="true" className="size-5" />
            </button>

            <p className="font-mono text-xs font-black uppercase tracking-[.18em] text-accent-text">{quoteFormUi[locale].asideEyebrow}</p>
            <h2 id="email-options-title" className="mt-3 pr-12 text-2xl font-black leading-[1.12] tracking-[-.02em]">
              {ui.dialogHeading}
            </h2>
            <p className="mt-3 text-sm font-bold text-ink/64">{ui.to}: {contactEmail}</p>

            {mailtoOverLimit ? (
              <p role="status" className="mt-5 rounded-2xl border border-alert/25 bg-alert/8 p-4 text-sm font-bold leading-relaxed text-alert">
                {lengthWarning}
              </p>
            ) : null}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href={href}
                onClick={handleDefaultEmailClick}
                className="flex min-h-[76px] items-center gap-4 rounded-2xl border border-ink/12 bg-ink px-5 py-4 text-raised transition hover:bg-accent-text"
              >
                <Mail aria-hidden="true" className="size-6 shrink-0 text-raised" />
                <span>
                  <span className="block font-black text-raised">{ui.defaultApp}</span>
                  <span className="mt-1 block text-xs font-semibold text-raised/72">{ui.defaultAppHelper}</span>
                </span>
              </a>
              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border border-ink/12 bg-surface px-5 py-4 transition hover:border-accent hover:bg-raised"
              >
                <span className="font-black">Gmail</span>
                <ExternalLink aria-hidden="true" className="size-5 shrink-0" />
              </a>
              <a
                href={outlookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border border-ink/12 bg-surface px-5 py-4 transition hover:border-accent hover:bg-raised"
              >
                <span className="font-black">Outlook Web</span>
                <ExternalLink aria-hidden="true" className="size-5 shrink-0" />
              </a>
              <button
                type="button"
                onClick={handleCopySummary}
                className="flex min-h-[76px] items-center justify-between gap-4 rounded-2xl border border-ink/12 bg-surface px-5 py-4 text-left transition hover:border-accent hover:bg-raised"
              >
                <span className="font-black">{ui.copySummary}</span>
                <Copy aria-hidden="true" className="size-5 shrink-0" />
              </button>
            </div>

            {copyStatus ? <p role="status" className="mt-4 text-sm font-black text-accent-text">{copyStatus}</p> : null}
            <p className="mt-5 text-xs font-semibold leading-relaxed text-ink/66">
              {ui.dialogFootnote}
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
