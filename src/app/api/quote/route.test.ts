import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from './route';

const submission = {
  locale: 'en',
  submissionId: '5b0c2d8e-3f0a-4f6e-9a53-0a4cf5c2a111',
  trap: '',
  values: { companyName: 'Acme', contactName: 'Jane', emailOrPhone: 'jane@acme.test', origin: 'Busan', destination: 'LA', commodity: 'Parts' },
};

function request(body: unknown = submission, headers: Record<string, string> = {}) {
  return new Request('https://www.ksways.co/api/quote', {
    method: 'POST',
    headers: { host: 'www.ksways.co', origin: 'https://www.ksways.co', 'content-type': 'application/json', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

describe('POST /api/quote', () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    vi.stubEnv('RESEND_API_KEY', 'test-key');
    vi.stubGlobal('fetch', fetchMock);
    fetchMock.mockReset().mockImplementation(async () => Response.json({ id: '1' }));
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('sends a valid request once', async () => {
    const response = await POST(request());
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it.each([
    ['another site', request(submission, { origin: 'https://evil.example' }), 403],
    ['a request without an origin', request(submission, { origin: '' }), 403],
    ['a plain form post', request(submission, { 'content-type': 'text/plain' }), 415],
    ['broken JSON', request('{'), 400],
    ['an incomplete request', request({ ...submission, values: {} }), 400],
    ['an oversized body', request({ ...submission, extra: 'x'.repeat(70_000) }), 413],
  ])('refuses %s without sending', async (_, input, status) => {
    const response = await POST(input);
    expect(response.status).toBe(status);
    expect(await response.json()).toEqual({ ok: false });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('answers 503 when no key is set and 502 when the email service refuses, without details', async () => {
    fetchMock.mockImplementation(async () => Response.json({ message: 'secret detail' }, { status: 403 }));
    const refused = await POST(request());
    expect(refused.status).toBe(502);
    expect(await refused.json()).toEqual({ ok: false });

    vi.stubEnv('RESEND_API_KEY', '');
    expect((await POST(request())).status).toBe(503);
  });
});
