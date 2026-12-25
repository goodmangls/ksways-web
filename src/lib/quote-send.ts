import { createHash } from 'node:crypto';
import {
  buildQuoteEmailDraft,
  getMissingRequiredQuoteFields,
  isQuoteEmail,
  QUOTE_LINE_MAX_LENGTH,
  QUOTE_NOTE_MAX_LENGTH,
  quoteFieldNames,
  quoteFormFields,
  transportModeOptions,
  type QuoteFormValues,
  type QuoteLocale,
} from './quote-form';
import { contactEmail } from './seo';

// Server side of the "Send request" button (POST /api/quote). Nothing is stored: a valid request
// becomes one email to contactEmail. Never log what the customer typed.

export type QuoteSubmission = { locale: QuoteLocale; submissionId: string; values: QuoteFormValues };
export type QuoteSendConfig = { apiKey: string; from: string };

const RESEND_URL = 'https://api.resend.com/emails';
const RESEND_TIMEOUT_MS = 10_000;
const DEFAULT_FROM = 'KS WAYS Website <quote@ksways.co>';
const SUBMISSION_ID = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;

const noteFields = new Set<string>(quoteFormFields.filter((field) => field.type === 'textarea').map((field) => field.name));
const allowedOptions = new Map<string, readonly string[]>([
  ['transportMode', transportModeOptions.map((option) => option.value)],
  ...quoteFormFields.flatMap((field): Array<[string, readonly string[]]> => (field.options ? [[field.name, field.options]] : [])),
]);

/** Null means direct sending is off and the quote page keeps its email-app handoff only. */
export function getQuoteSendConfig(env: Record<string, string | undefined>): QuoteSendConfig | null {
  const apiKey = env.RESEND_API_KEY?.trim();
  return apiKey ? { apiKey, from: env.QUOTE_FROM_EMAIL?.trim() || DEFAULT_FROM } : null;
}

const isRecord = (input: unknown): input is Record<string, unknown> => typeof input === 'object' && input !== null && !Array.isArray(input);

/** Cleaned text, or null when the value cannot have come from the form. */
function cleanValue(name: string, input: unknown): string | null {
  if (typeof input !== 'string') return null;
  const isNote = noteFields.has(name);
  const text = isNote
    ? input.replace(/\r\n?/g, '\n').replace(/[^\P{Cc}\n\t]/gu, '').trim()
    : input.replace(/\p{Cc}+/gu, ' ').trim();
  if (text.length > (isNote ? QUOTE_NOTE_MAX_LENGTH : QUOTE_LINE_MAX_LENGTH)) return null;
  const options = allowedOptions.get(name);
  return text && options && !options.includes(text) ? null : text;
}

/** Accepts only what the form can produce. Unknown keys are dropped; anything else wrong rejects the request. */
export function parseQuoteSubmission(input: unknown): QuoteSubmission | null {
  if (!isRecord(input) || !isRecord(input.values)) return null;
  const { locale, submissionId, trap, values: raw } = input;
  if (locale !== 'en' && locale !== 'kr') return null;
  if (typeof submissionId !== 'string' || !SUBMISSION_ID.test(submissionId)) return null;
  // Hidden from people, so only an automated form filler puts something here.
  if (trap !== '') return null;

  const cleaned = quoteFieldNames.filter((name) => raw[name] !== undefined).map((name) => [name, cleanValue(name, raw[name])] as const);
  if (cleaned.some(([, text]) => text === null)) return null;

  const values: QuoteFormValues = Object.fromEntries(cleaned.filter(([, text]) => text));
  if (getMissingRequiredQuoteFields(values).length > 0 || !isQuoteEmail(values.emailOrPhone)) return null;
  return { locale, submissionId, values };
}

export async function sendQuoteEmail(
  { locale, submissionId, values }: QuoteSubmission,
  { apiKey, from }: QuoteSendConfig,
  fetchImpl: typeof fetch = fetch,
): Promise<boolean> {
  const { subject, body } = buildQuoteEmailDraft(values, locale);
  // Pressing the button again after a lost answer must not send a second email; an edited request must.
  const idempotencyKey = createHash('sha256').update(JSON.stringify([submissionId, subject, body])).digest('hex');

  try {
    const response = await fetchImpl(RESEND_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json', 'Idempotency-Key': idempotencyKey },
      // The recipient is fixed and the customer gets no copy, so this cannot be used to mail strangers.
      body: JSON.stringify({ from, to: [contactEmail], reply_to: [values.emailOrPhone], subject, text: body }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
    if (!response.ok) console.error('[quote] email service refused the request', response.status);
    return response.ok;
  } catch (error) {
    console.error('[quote] email service unreachable', error instanceof Error ? error.name : 'unknown');
    return false;
  }
}
