// @vitest-environment jsdom
import { cleanup, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { QUOTE_DRAFT_STORAGE_KEY } from '@/lib/quote-form';
import { QuoteForm } from './QuoteForm';

vi.mock('@/lib/seo', async (importOriginal) => ({ ...(await importOriginal<typeof import('@/lib/seo')>()), bookingUrl: undefined }));

describe('QuoteForm in Korean, and the draft carried across a language switch', () => {
  beforeEach(() => window.sessionStorage.clear());
  afterEach(cleanup);

  it('renders Korean labels and options while submitting canonical values', async () => {
    const user = userEvent.setup();
    render(<QuoteForm locale="kr" />);

    expect(screen.getByRole('form', { name: 'KS WAYS 견적 요청서' })).toBeInTheDocument();
    const air = screen.getByRole('button', { name: /^항공/ });
    await user.click(air);
    expect(air).toHaveAttribute('aria-pressed', 'true');
    // 항공을 고르면 해상 장비 섹션이 사라진다 — 조건 로직은 정식값 'Air' 로 돈다.
    expect(document.getElementById('quote-section-ocean')).toBeNull();

    const cargoType = document.querySelector<HTMLSelectElement>('select[name="cargoNature"]')!;
    expect(within(cargoType).getByRole('option', { name: '위험물(DG)' })).toHaveValue('DG cargo');
    await user.selectOptions(cargoType, 'DG cargo');
    expect(screen.getByText(/위험물\(DG\)을 선택했습니다/)).toBeInTheDocument();

    await user.click(within(screen.getByRole('complementary')).getByRole('button', { name: '이메일 앱 선택' }));
    expect(screen.getAllByText(/필수 항목을 입력해 주세요: 회사명/).length).toBeGreaterThan(0);
    expect(screen.getByText('회사명을(를) 입력해 주세요.')).toBeInTheDocument();
  });

  it('saves the draft to sessionStorage and restores it on the other language when asked', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<QuoteForm locale="en" restoreDraft />);
    await user.type(document.querySelector<HTMLInputElement>('[name="companyName"]')!, 'Acme Trading');
    await user.click(screen.getByRole('button', { name: /^Air/ }));
    unmount();

    expect(JSON.parse(window.sessionStorage.getItem(QUOTE_DRAFT_STORAGE_KEY)!)).toMatchObject({ companyName: 'Acme Trading', transportMode: 'Air' });

    render(<QuoteForm locale="kr" restoreDraft />);
    await waitFor(() => expect(document.querySelector<HTMLInputElement>('[name="companyName"]')).toHaveValue('Acme Trading'));
    expect(screen.getByRole('button', { name: /^항공/ })).toHaveAttribute('aria-pressed', 'true');
  });

  it('does not restore a draft unless asked (service-page context and the prerender fallback)', async () => {
    window.sessionStorage.setItem(QUOTE_DRAFT_STORAGE_KEY, JSON.stringify({ companyName: 'Old draft' }));
    render(<QuoteForm locale="en" />);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(document.querySelector<HTMLInputElement>('[name="companyName"]')).toHaveValue('');
  });
});
