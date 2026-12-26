// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { getKoreanServicePage, koreanServicePages } from '@/lib/service-pages.kr';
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

  it('answers the deadline question first on the air page, and keeps the ocean page in its own order', () => {
    const order = (container: HTMLElement) => [...container.querySelectorAll('main > section[aria-labelledby]')].map((node) => node.getAttribute('aria-labelledby'));
    const { container } = render(<KoreanServicePage page={getKoreanServicePage('air-freight-korea')!} />);
    expect(order(container)).toEqual(['service-heading', 'schedule-heading', 'responsibility-heading', 'scope-heading', 'special-cargo-heading', 'comparison-heading', 'incoterms-heading', 'checklist-heading', 'service-faq-heading']);
    cleanup();
    expect(order(render(<KoreanServicePage page={page} />).container)).toEqual(['service-heading', 'responsibility-heading', 'comparison-heading', 'scope-heading', 'incoterms-heading', 'checklist-heading', 'service-faq-heading']);
  });

  it('links each way to ship to its next step, and opens BridgeLogis in a new tab', () => {
    render(<KoreanServicePage page={getKoreanServicePage('air-freight-korea')!} />);
    const table = within(screen.getByRole('table', { name: /항공 화물, 특송, 해상\s중 무엇이 맞을까/ }));
    expect(table.getByRole('link', { name: '항공 견적 요청' })).toHaveAttribute('href', '/kr/quote');
    expect(table.getByRole('link', { name: '해상 수출 안내' })).toHaveAttribute('href', '/kr/services/ocean-freight-korea');
    const courier = table.getByRole('link', { name: 'BridgeLogis 바로가기' });
    expect(courier).toHaveAttribute('href', 'https://bridgelogis.com');
    expect(courier).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it.each(koreanServicePages.map((entry) => [entry.slug, entry] as const))('prints every condition, checklist item and answer on %s, and the same FAQ in the structured data', (slug, page) => {
    const { container } = render(<KoreanServicePage page={page} />);
    const visible = container.querySelector('main')!.textContent!;
    const parts = [page.lead, page.responsibility.note, ...(page.schedule?.items.map((item) => item.body) ?? []), ...[...page.comparison.rows, ...(page.specialCargo?.rows ?? [])].flat().map((cell) => (typeof cell === 'string' ? cell : cell.text)), ...page.scope.items.flatMap((item) => [item.body, item.condition]), ...page.incoterms.groups.map((group) => group.body), ...page.checklist.items, ...page.faqs.map((faq) => faq.answer)];
    parts.forEach((part) => expect(visible).toContain(part));

    const jsonLd = [...container.querySelectorAll('script[type="application/ld+json"]')].map((node) => JSON.parse(node.textContent!));
    expect(jsonLd.map((item) => item['@type'])).toEqual(['Service', 'BreadcrumbList', 'FAQPage']);
    expect(jsonLd[2].mainEntity.map((entry: { name: string }) => entry.name)).toEqual(page.faqs.map((faq) => faq.question));
    expect(jsonLd[1].itemListElement.at(-1).item).toBe(`https://ksways.co/kr/services/${slug}`);
  });
});
