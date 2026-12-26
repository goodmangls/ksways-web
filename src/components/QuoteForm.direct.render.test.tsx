// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { QUOTE_DRAFT_STORAGE_KEY, type QuoteLocale } from '@/lib/quote-form';
import { QuoteForm } from './QuoteForm';

const REQUIRED = { companyName: 'Acme Trading', contactName: 'Jane Lee', emailOrPhone: 'jane@acme.test', origin: 'Busan', destination: 'LA', commodity: 'Parts' };
const field = (name: string) => document.querySelector(`[name="${name}"]`) as HTMLInputElement;
const type = (name: string, value: string) => fireEvent.change(field(name), { target: { value } });
const fill = () => Object.entries(REQUIRED).forEach(([name, value]) => type(name, value));
const panelButton = (name: RegExp) => within(screen.getByRole('complementary')).getByRole('button', { name });

describe('QuoteForm sending straight from the page', () => {
  const fetchMock = vi.fn<typeof fetch>();
  const user = userEvent.setup();
  const show = (locale: QuoteLocale = 'en') => render(<QuoteForm directSend locale={locale} />);

  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
    fetchMock.mockReset().mockImplementation(async () => Response.json({ ok: true }));
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    window.sessionStorage.clear();
  });

  it('offers no send button, phone field or privacy note until sending is switched on', () => {
    render(<QuoteForm />);
    expect(screen.queryByRole('button', { name: /Send request/ })).not.toBeInTheDocument();
    expect(field('phone')).toBeNull();
    expect(screen.getByText(/Nothing is submitted to a server/)).toBeInTheDocument();
  });

  it.each(['en', 'kr'] as const)('never says that nothing is sent, and explains how the details are used (%s)', (locale) => {
    const { container } = show(locale);
    expect(container.textContent).not.toMatch(/Nothing is (sent|submitted)|서버로 아무것도|자동으로 전송되는 내용은 없/);
    expect(container.textContent).toMatch(locale === 'en' ? /We use these details to prepare and answer your quote\. To have them deleted, email info@ksways\.co\./ : /입력하신 정보는 견적 작성과 답변에 사용합니다\. 삭제를 원하시면 info@ksways\.co 로 알려 주세요\./);
    // Owner decision 2026-12-26: the page does not name the mail service.
    expect(container.textContent).not.toMatch(/Resend/);
  });

  it.each([['en', 'Privacy Policy', '/privacy'], ['kr', '개인정보 처리방침', '/kr/privacy']] as const)('links the policy beside both send buttons without leaving the form (%s)', (locale, name, href) => {
    show(locale);
    const links = screen.getAllByRole('link', { name });
    expect(links).toHaveLength(2);
    for (const link of links) {
      expect(link).toHaveAttribute('href', href);
      expect(link).toHaveAttribute('target', '_blank');
    }
  });

  it('sends the typed values, confirms, and clears the saved draft', async () => {
    show();
    fill();
    type('phone', '+82 10');
    await user.click(panelButton(/Send request/));

    const heading = await screen.findByRole('heading', { name: /request has been sent/i });
    expect(heading).toHaveFocus();
    expect(screen.getByText(/jane@acme\.test/)).toBeInTheDocument();
    expect(window.sessionStorage.getItem(QUOTE_DRAFT_STORAGE_KEY)).toBeNull();

    const [url, init] = fetchMock.mock.calls[0];
    const sent = JSON.parse(String(init?.body));
    expect(url).toBe('/api/quote');
    expect(sent).toMatchObject({ locale: 'en', trap: '', values: { ...REQUIRED, phone: '+82 10' } });
    expect(sent.submissionId).toMatch(/^[\da-f-]{36}$/);

    await user.click(screen.getByRole('button', { name: /another request/i }));
    expect(field('companyName').value).toBe('');
  });

  it('asks for the missing fields, and for a real email address, before sending', async () => {
    show();
    await user.click(panelButton(/Send request/));
    expect(screen.getByRole('alert')).toHaveTextContent(/Company name/);

    fill();
    type('emailOrPhone', '+82 10 0000 0000');
    await user.click(panelButton(/Send request/));
    expect(screen.getByRole('alert')).toHaveTextContent(/valid email/i);
    expect(field('emailOrPhone')).toHaveAttribute('aria-invalid', 'true');
    expect(field('emailOrPhone')).toHaveFocus();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each([
    ['the server refuses', async () => Response.json({ ok: false }, { status: 502 })],
    ['the network fails', async () => { throw new TypeError('offline'); }],
  ])('keeps every entry and points to email when %s, then retries as the same request', async (_, answer) => {
    fetchMock.mockImplementationOnce(answer);
    show();
    fill();
    await user.click(panelButton(/Send request/));

    expect(await within(screen.getByRole('complementary')).findByRole('alert')).toHaveTextContent(/could not confirm.*info@ksways\.co/i);
    expect(field('companyName').value).toBe('Acme Trading');
    expect(panelButton(/Choose email app/)).toBeInTheDocument();

    await user.click(panelButton(/Send request/));
    await screen.findByRole('heading', { name: /request has been sent/i });
    const ids = fetchMock.mock.calls.map(([, init]) => JSON.parse(String(init?.body)).submissionId);
    expect(ids[0]).toBe(ids[1]);
  });

  it('sends once however often the button is pressed', async () => {
    let finish = (_: Response) => {};
    fetchMock.mockImplementation(() => new Promise((resolve) => { finish = resolve; }));
    show();
    fill();
    await user.click(panelButton(/Send request/));
    await user.click(panelButton(/Sending/));
    expect(fetchMock).toHaveBeenCalledTimes(1);
    // What is on screen must stay what was sent.
    expect(field('destination')).toBeDisabled();
    expect(screen.getByRole('button', { name: /^Ocean/ })).toBeDisabled();
    finish(Response.json({ ok: true }));
    await waitFor(() => expect(screen.getByRole('heading', { name: /request has been sent/i })).toBeInTheDocument());
  });

  it('stays the same request after a reload, and becomes a new one after a confirmed send', async () => {
    fetchMock.mockImplementationOnce(async () => { throw new TypeError('answer lost'); });
    show();
    fill();
    await user.click(panelButton(/Send request/));
    await screen.findByText(/could not confirm/i, { selector: '[role="alert"]' });
    expect(field('destination')).toBeEnabled();

    cleanup();
    render(<QuoteForm directSend restoreDraft />);
    await user.click(panelButton(/Send request/));
    await user.click(await screen.findByRole('button', { name: /another request/i }));
    fill();
    await user.click(panelButton(/Send request/));
    await screen.findByRole('heading', { name: /request has been sent/i });

    const [lost, retried, next] = fetchMock.mock.calls.map(([, init]) => JSON.parse(String(init?.body)).submissionId);
    expect(retried).toBe(lost);
    expect(next).not.toBe(lost);
  });

  it('works in Korean', async () => {
    show('kr');
    fill();
    await user.click(panelButton(/견적 요청 보내기/));
    expect(await screen.findByRole('heading', { name: /견적 요청을 보냈습니다/ })).toBeInTheDocument();
    expect(JSON.parse(String(fetchMock.mock.calls[0][1]?.body)).locale).toBe('kr');
  });

  it('keeps the trap field away from people and assistive technology', () => {
    show();
    const trap = document.querySelector('input[data-quote-trap]') as HTMLInputElement;
    expect(trap.tabIndex).toBe(-1);
    expect(trap.autocomplete).toBe('off');
    expect(trap.closest('[aria-hidden="true"]')).not.toBeNull();
  });
});
