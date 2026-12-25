import { useRef, useState } from 'react';
import type { QuoteFormValues, QuoteLocale } from '@/lib/quote-form';

const SEND_TIMEOUT_MS = 20_000;
const SUBMISSION_STORAGE_KEY = 'ksways:quote-submission';

/** Survives a reload, because the draft does too: resending it after a lost answer is still the same request. */
function readSubmissionId() {
  try {
    return window.sessionStorage.getItem(SUBMISSION_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

function storeSubmissionId(id: string) {
  try {
    if (id) window.sessionStorage.setItem(SUBMISSION_STORAGE_KEY, id);
    else window.sessionStorage.removeItem(SUBMISSION_STORAGE_KEY);
  } catch {
    // Storage is blocked: the id then lasts until the page is reloaded.
  }
}

/** Posts the request to /api/quote. Pressing again while sending, or after a lost answer, never sends twice. */
export function useQuoteSend(locale: QuoteLocale) {
  const [sending, setSending] = useState(false);
  /** The address KS WAYS will reply to, once the server has confirmed the request. */
  const [sentTo, setSentTo] = useState<string | null>(null);
  const trapRef = useRef<HTMLInputElement>(null);
  const inFlight = useRef(false);
  const submissionId = useRef('');

  async function send(values: QuoteFormValues): Promise<boolean> {
    if (inFlight.current) return true;
    inFlight.current = true;
    setSending(true);

    try {
      // Kept across retries: the server turns it into the email service's idempotency key.
      submissionId.current ||= readSubmissionId() || crypto.randomUUID();
      storeSubmissionId(submissionId.current);
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale, submissionId: submissionId.current, trap: trapRef.current?.value ?? '', values }),
        signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
      });
      if (!response.ok) return false;
      submissionId.current = '';
      storeSubmissionId('');
      setSentTo(values.emailOrPhone?.trim() ?? '');
      return true;
    } catch {
      // Offline, timed out, or blocked: the caller tells the customer and offers the email app.
      return false;
    } finally {
      inFlight.current = false;
      setSending(false);
    }
  }

  return { sending, sentTo, trapRef, send, reset: () => setSentTo(null) };
}
