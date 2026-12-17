// Cal.com floating-popup embed. The booking page URL stays the single source of truth
// (NEXT_PUBLIC_KSWAYS_BOOKING_URL); the embed only needs its "user/event" path.

export const CAL_EMBED_ORIGIN = 'https://app.cal.com';
export const CAL_EMBED_SCRIPT_URL = `${CAL_EMBED_ORIGIN}/embed/embed.js`;
const CAL_NAMESPACE = 'ksways';
const CAL_HOSTS = new Set(['cal.com', 'app.cal.com']);

// Brand: bronze surface with ink text. White on bronze is 3.08:1 and fails AA (see DESIGN.md).
const BRAND = { accent: '#b88a5a', accentStrong: '#a5794d', ink: '#001112' } as const;

const BUTTON_TEXT: Record<'en' | 'ko-KR', string> = {
  en: 'Book a consultation',
  'ko-KR': '상담 예약',
};

export type CalEmbedTarget = {
  /** "user/event" path of the booking page. */
  calLink: string;
  /** Booking options from the URL query (e.g. duration=30), forwarded to the popup. */
  params: Record<string, string>;
};

// Splits a cal.com booking URL into the embed's calLink and its query options, or returns
// undefined for any other host so a non-Cal booking URL keeps working as a plain link.
export function calEmbedTargetFromBookingUrl(bookingUrl: string | undefined): CalEmbedTarget | undefined {
  if (!bookingUrl) return undefined;
  try {
    const url = new URL(bookingUrl);
    if (!CAL_HOSTS.has(url.hostname)) return undefined;
    const path = url.pathname.replace(/^\/+|\/+$/g, '');
    if (!/^[\w.-]+(\/[\w.-]+)*$/.test(path)) return undefined;
    return { calLink: path, params: Object.fromEntries(url.searchParams) };
  } catch {
    return undefined;
  }
}

// JSON for an inline <script>: JSON.stringify leaves "</script>" intact, so escape "<".
function toInlineJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

// Official Cal.com loader with every config value passed through toInlineJson, so no value can
// break out of the inline script. The first Cal() call appends embed.js; later calls are queued.
export function buildCalEmbedScript({ calLink, params }: CalEmbedTarget, lang: 'en' | 'ko-KR'): string {
  const ns = toInlineJson(CAL_NAMESPACE);
  const floatingButton = toInlineJson({
    calLink,
    buttonText: BUTTON_TEXT[lang],
    buttonColor: BRAND.accent,
    buttonTextColor: BRAND.ink,
    buttonPosition: 'bottom-right',
    // The embed sends config entries to the booking page as query params, so the booking URL's
    // own options apply in the popup exactly as on the plain link. Layout settings win on conflict.
    config: { ...params, layout: 'month_view', useSlotsViewOnSmallScreen: 'true' },
  });
  const ui = toInlineJson({
    theme: 'light',
    hideEventTypeDetails: false,
    layout: 'month_view',
    cssVarsPerTheme: {
      light: { 'cal-brand': BRAND.accent, 'cal-brand-emphasis': BRAND.accentStrong, 'cal-brand-text': BRAND.ink },
    },
  });

  return [
    `(function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, ${toInlineJson(CAL_EMBED_SCRIPT_URL)}, "init");`,
    `Cal("init", ${ns}, { origin: ${toInlineJson(CAL_EMBED_ORIGIN)} });`,
    'Cal.config = Cal.config || {}; Cal.config.forwardQueryParams = true;',
    `Cal.ns[${ns}]("floatingButton", ${floatingButton});`,
    `Cal.ns[${ns}]("ui", ${ui});`,
  ].join('\n');
}
