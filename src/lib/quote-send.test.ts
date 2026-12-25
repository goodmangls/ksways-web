import { describe, expect, it, vi } from 'vitest';
import { buildQuoteEmailText, getMissingRequiredQuoteFields, getQuoteFormFields, isQuoteEmail, parseQuoteDraft, quoteFormFields } from './quote-form';
import { getQuoteSendConfig, parseQuoteSubmission, sendQuoteEmail, type QuoteSubmission } from './quote-send';

const values = {
  transportMode: 'Ocean',
  shipmentType: 'FCL',
  cargoNature: 'General cargo',
  companyName: 'Acme Trading',
  contactName: 'Jane Lee',
  emailOrPhone: 'jane@acme.test',
  phone: '+82 10 0000 0000',
  origin: 'Busan',
  destination: 'Los Angeles',
  commodity: 'Cosmetics',
};
const submissionId = '5b0c2d8e-3f0a-4f6e-9a53-0a4cf5c2a111';
const body = (change: object = {}, rest: object = {}) => ({ locale: 'en', submissionId, trap: '', values: { ...values, ...change }, ...rest });

function accepted(input: unknown): QuoteSubmission {
  const submission = parseQuoteSubmission(input);
  if (!submission) throw new Error('expected the submission to be accepted');
  return submission;
}

describe('email and phone as two fields when the page sends by itself', () => {
  it('leaves the mailto form as it is, and splits the field only for direct sending', () => {
    expect(getQuoteFormFields('en')).toBe(quoteFormFields);
    expect(quoteFormFields.some((field) => field.name === 'phone')).toBe(false);

    for (const locale of ['en', 'kr'] as const) {
      const fields = getQuoteFormFields(locale, true);
      const email = fields.findIndex((field) => field.name === 'emailOrPhone');
      expect(fields[email]).toMatchObject({ label: locale === 'kr' ? '이메일' : 'Email', required: true });
      expect(fields[email + 1]).toMatchObject({ name: 'phone', section: 'company' });
      expect(fields[email + 1].required).toBeFalsy();
      expect(JSON.stringify(fields)).not.toMatch(/prepared email|이메일 초안/);
    }
    expect(getMissingRequiredQuoteFields({}, 'en', true)).toContain('Email');
  });

  it('keeps both on the one line the quote ledger reads', () => {
    expect(buildQuoteEmailText(values)).toContain('- Email / phone: jane@acme.test / +82 10 0000 0000\n');
    expect(buildQuoteEmailText(values, 'kr')).toContain('- 이메일 / 전화: jane@acme.test / +82 10 0000 0000\n');
    expect(buildQuoteEmailText({ ...values, phone: '' })).toContain('- Email / phone: jane@acme.test\n');
  });

  it('restores a typed phone number with the draft', () => {
    expect(parseQuoteDraft(JSON.stringify({ phone: '+82' }))).toEqual({ phone: '+82' });
  });

  it('accepts one plain email address only', () => {
    ['jane@acme.test', "o'neil+rfq@mail.acme.co.kr"].forEach((address) => expect(isQuoteEmail(address), address).toBe(true));
    ['', 'jane', 'jane@acme', '+82 10 0000 0000', 'a@b.co, c@d.co', 'a@b.co c@d.co', 'Jane <a@b.co>', 'a@b.co\r\nBcc: c@d.co', `${'a'.repeat(250)}@b.co`].forEach(
      (address) => expect(isQuoteEmail(address), address).toBe(false),
    );
  });
});

describe('parseQuoteSubmission', () => {
  it('accepts a complete request and keeps known fields only', () => {
    const submission = accepted(body({ to: 'victim@example.com', subject: 'spam' }));
    expect(submission).toEqual({ locale: 'en', submissionId, values });
  });

  it('turns line breaks in one-line fields into spaces, and keeps them in notes', () => {
    const { values: clean } = accepted(body({ companyName: ' Acme\r\nBcc: x@y.co\u0000 ', additionalNotes: 'one\r\ntwo' }));
    expect(clean.companyName).toBe('Acme Bcc: x@y.co');
    expect(clean.additionalNotes).toBe('one\ntwo');
  });

  it.each([
    ['no object', null],
    ['an unknown language', body({}, { locale: 'fr' })],
    ['no submission id', body({}, { submissionId: 'x' })],
    ['a filled trap field', body({}, { trap: 'https://spam.example' })],
    ['a missing trap field', body({}, { trap: undefined })],
    ['a missing required field', body({ commodity: '  ' })],
    ['a phone number instead of an email', body({ emailOrPhone: '+82 10 0000 0000' })],
    ['an option that is not on the form', body({ transportMode: 'Teleport' })],
    ['a value that is not text', body({ origin: { a: 1 } })],
    ['an overlong field', body({ origin: 'x'.repeat(301) })],
    ['overlong notes', body({ additionalNotes: 'x'.repeat(4001) })],
  ])('rejects %s', (_, input) => {
    expect(parseQuoteSubmission(input)).toBeNull();
  });
});

describe('sendQuoteEmail', () => {
  const config = { apiKey: 'test-key', from: 'KS WAYS Website <quote@ksways.co>' };
  const ok = () => vi.fn<typeof fetch>(async () => Response.json({ id: '1' }));
  const sent = (fetchMock: ReturnType<typeof ok>) => {
    const [url, init] = fetchMock.mock.calls[0];
    return { url, headers: new Headers(init?.headers), json: JSON.parse(String(init?.body)) };
  };

  it('sends to info@ksways.co only, with the customer as reply-to', async () => {
    const fetchMock = ok();
    expect(await sendQuoteEmail(accepted(body()), config, fetchMock)).toBe(true);

    const { url, headers, json } = sent(fetchMock);
    expect(url).toBe('https://api.resend.com/emails');
    expect(headers.get('authorization')).toBe('Bearer test-key');
    expect(json).toEqual({
      from: config.from,
      to: ['info@ksways.co'],
      reply_to: ['jane@acme.test'],
      subject: 'KS WAYS website quote request — Acme Trading',
      text: buildQuoteEmailText(values),
    });
  });

  it('writes the Korean request in Korean', async () => {
    const fetchMock = ok();
    await sendQuoteEmail(accepted(body({}, { locale: 'kr' })), config, fetchMock);
    expect(sent(fetchMock).json.subject).toBe('KS WAYS 웹사이트 견적 요청 — Acme Trading');
  });

  it('reuses one key for a retry of the same request, and a new one once it is edited', async () => {
    const key = async (change = {}) => {
      const fetchMock = ok();
      await sendQuoteEmail(accepted(body(change)), config, fetchMock);
      return sent(fetchMock).headers.get('idempotency-key');
    };
    const first = await key();
    expect(first).toBeTruthy();
    expect(await key()).toBe(first);
    expect(await key({ origin: 'Incheon' })).not.toBe(first);
  });

  it('reports a refusal or a network error as not sent, and logs nothing the customer typed', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(await sendQuoteEmail(accepted(body()), config, async () => Response.json({ message: 'jane@acme.test' }, { status: 403 }))).toBe(false);
    expect(await sendQuoteEmail(accepted(body()), config, async () => { throw new Error('jane@acme.test'); })).toBe(false);
    expect(log).toHaveBeenCalledTimes(2);
    expect(JSON.stringify(log.mock.calls)).not.toMatch(/jane|Acme|test-key/);
    log.mockRestore();
  });
});

describe('getQuoteSendConfig', () => {
  it('is off without a key, and lets the sender be changed', () => {
    expect(getQuoteSendConfig({})).toBeNull();
    expect(getQuoteSendConfig({ RESEND_API_KEY: ' ' })).toBeNull();
    expect(getQuoteSendConfig({ RESEND_API_KEY: 'k' })?.from).toBe('KS WAYS Website <quote@ksways.co>');
    expect(getQuoteSendConfig({ RESEND_API_KEY: 'k', QUOTE_FROM_EMAIL: 'KS <a@send.ksways.co>' })?.from).toBe('KS <a@send.ksways.co>');
  });
});
