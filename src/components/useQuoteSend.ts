import { useRef, useState } from 'react';
import type { QuoteFormValues, QuoteLocale } from '@/lib/quote-form';

const SEND_TIMEOUT_MS = 20_000;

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
      submissionId.current ||= crypto.randomUUID();
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locale, submissionId: submissionId.current, trap: trapRef.current?.value ?? '', values }),
        signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
      });
      if (!response.ok) return false;
      submissionId.current = '';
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
