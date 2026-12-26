// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { privacyPolicies, type PolicyCell } from '@/lib/privacy-policy';
import { PrivacyPolicyPage } from './PrivacyPolicyPage';

const squash = (value: string) => value.replace(/\s+/g, ' ').trim();
const textOf = (cell: PolicyCell) => (typeof cell === 'string' ? cell : squash(`${cell.lead ?? ''} ${cell.text}`));

describe('PrivacyPolicyPage', () => {
  afterEach(cleanup);

  it.each(['en', 'kr'] as const)('prints every sentence, cell and list item of the %s policy', (locale) => {
    const { container } = render(<PrivacyPolicyPage locale={locale} />);
    const policy = privacyPolicies[locale];
    expect(container.textContent).toContain(policy.intro);
    expect(container.textContent).toContain(policy.effectiveDate);
    for (const section of policy.sections) {
      const text = squash(container.querySelector(`#${section.id}`)?.textContent ?? '');
      expect(text).toContain(section.title);
      for (const block of section.blocks) {
        const parts = block.type === 'table' ? [...block.columns, ...block.rows.flat()] : block.type === 'list' ? block.items : [block];
        for (const part of parts) expect(text, section.id).toContain(textOf(part));
      }
    }
  });

  it('links the contents list to every section', () => {
    const { container } = render(<PrivacyPolicyPage locale="en" />);
    const links = within(screen.getByRole('navigation', { name: 'On this page' })).getAllByRole('link');
    expect(links).toHaveLength(12);
    for (const link of links) expect(container.querySelector(link.getAttribute('href')!)).not.toBeNull();
  });

  it('keeps table semantics, with row and column headers', () => {
    render(<PrivacyPolicyPage locale="kr" />);
    const table = screen.getByRole('table', { name: '2. 보유 기간' });
    expect(within(table).getAllByRole('columnheader').map((cell) => cell.textContent)).toEqual(['구분', '보유 기간']);
    expect(within(table).getByRole('rowheader', { name: '상담 예약 정보' })).toBeInTheDocument();
  });

  it('switches to the same policy in the other language, and says which version applies', () => {
    const { unmount } = render(<PrivacyPolicyPage locale="en" />);
    expect(screen.getAllByRole('link', { name: 'Toggle language' })[0]).toHaveAttribute('href', '/kr/privacy');
    expect(screen.getByRole('link', { name: 'Read the Korean version' })).toHaveAttribute('href', '/kr/privacy');
    unmount();
    render(<PrivacyPolicyPage locale="kr" />);
    expect(screen.getAllByRole('link', { name: 'Toggle language' })[0]).toHaveAttribute('href', '/privacy');
  });

  it('makes the officer phone and email usable, and opens the authorities in a new tab', () => {
    const { container } = render(<PrivacyPolicyPage locale="kr" />);
    const officer = within(container.querySelector<HTMLElement>('#privacy-officer')!);
    expect(officer.getByRole('link', { name: '+82 2 6961 5778' })).toHaveAttribute('href', 'tel:+82269615778');
    expect(officer.getByRole('link', { name: 'info@ksways.co' })).toHaveAttribute('href', 'mailto:info@ksways.co');
    const authority = screen.getByRole('link', { name: 'privacy.kisa.or.kr' });
    expect(authority).toHaveAttribute('target', '_blank');
    expect(authority).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
