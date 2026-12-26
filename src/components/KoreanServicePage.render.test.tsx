// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { getKoreanServicePage } from '@/lib/service-pages.kr';
import { KoreanServicePage } from './KoreanServicePage';

const page = getKoreanServicePage('ocean-freight-korea')!;

describe('KoreanServicePage render', () => {
  afterEach(cleanup);

  it('shows who does what in a table a screen reader can walk by row and column', () => {
    render(<KoreanServicePage page={page} />);
    const table = screen.getByRole('table', { name: page.responsibility.title });
    expect(within(table).getAllByRole('columnheader').map((cell) => cell.textContent)).toEqual(['단계', '화주', 'KSWAYS']);
    expect(within(table).getAllByRole('rowheader')).toHaveLength(5);
    for (const { step, shipper, ksways } of page.responsibility.steps) {
      const cells = within(within(table).getByRole('rowheader', { name: step }).closest('tr')!).getAllByRole('cell');
      expect(cells[0].textContent).toContain(shipper);
      expect(cells[1].textContent).toContain(ksways);
    }
  });

  it('keeps the reader in Korean: header, quote buttons, breadcrumb and footer', () => {
    const { container } = render(<KoreanServicePage page={page} />);
    const banner = within(screen.getByRole('banner'));
    expect(banner.getByRole('link', { name: 'Toggle language' })).toHaveAttribute('href', '/services/ocean-freight-korea');
    expect(banner.getByRole('link', { name: '견적 문의' })).toHaveAttribute('href', '/kr/quote');
    const quotes = [...container.querySelectorAll('a[href*="quote"]')].map((link) => link.getAttribute('href'));
    expect(quotes.length).toBeGreaterThanOrEqual(3);
    expect(new Set(quotes)).toEqual(new Set(['/kr/quote']));
    expect(within(screen.getByRole('navigation', { name: '현재 위치' })).getByRole('link', { name: '서비스' })).toHaveAttribute('href', '/kr#services');
  });

  it('labels the one link that leaves for an English page', () => {
    render(<KoreanServicePage page={page} />);
    const hub = screen.getByRole('link', { name: /인코텀즈 11개 규칙 자세히 보기 \(영문\)/ });
    expect(hub).toHaveAttribute('href', '/services/incoterms-korea');
    expect(hub).toHaveAttribute('hreflang', 'en');
  });

  it('prints every condition, checklist item and answer, and the same FAQ in the structured data', () => {
    const { container } = render(<KoreanServicePage page={page} />);
    const visible = container.querySelector('main')!.textContent!;
    const parts = [page.lead, page.responsibility.note, ...page.comparison.rows.flat(), ...page.scope.items.flatMap((item) => [item.body, item.condition]), ...page.incoterms.groups.map((group) => group.body), ...page.checklist.items, ...page.faqs.map((faq) => faq.answer)];
    parts.forEach((part) => expect(visible).toContain(part));

    const jsonLd = [...container.querySelectorAll('script[type="application/ld+json"]')].map((node) => JSON.parse(node.textContent!));
    expect(jsonLd.map((item) => item['@type'])).toEqual(['Service', 'BreadcrumbList', 'FAQPage']);
    expect(jsonLd[2].mainEntity.map((entry: { name: string }) => entry.name)).toEqual(page.faqs.map((faq) => faq.question));
    expect(jsonLd[1].itemListElement.at(-1).item).toBe('https://ksways.co/kr/services/ocean-freight-korea');
  });
});
