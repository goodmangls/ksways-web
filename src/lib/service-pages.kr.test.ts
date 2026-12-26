import { describe, expect, it } from 'vitest';
import { homeFaqs } from './seo';
import { incotermTerms } from './service-pages';
import { getKoreanServicePage, koreanServicePages } from './service-pages.kr';

const copyOf = (page: (typeof koreanServicePages)[number]) => JSON.stringify(page);

describe('Korean service page copy', () => {
  const ocean = getKoreanServicePage('ocean-freight-korea')!;

  it.each(koreanServicePages.map((page) => [page.slug, page] as const))('makes no promise, price or coverage claim on %s', (_slug, page) => {
    const copy = copyOf(page);
    expect(copy).not.toMatch(/보장|최저가|최고|업계 1위|핸드오프|Industry Experience/);
    // No rates, transit days or volumes: these change per shipment and are given in the quote.
    expect(copy).not.toMatch(/\d+\s*(일|주|원|달러|TEU|CBM|톤|%)|US\$|USD|KRW/);
    expect(copy).not.toMatch(/중국|일본|동북아/);
    expect(copy).toContain('KSWAYS');
    expect(copy).not.toMatch(/KS WAYS|KS Ways|Jways/i);
  });

  it('says KSWAYS coordinates customs, and never that it files the declaration', () => {
    const copy = copyOf(ocean);
    expect(copy).toContain('거래 관세사와 조율하거나 협력 관세사 연결');
    expect(copy).not.toMatch(/KSWAYS[가는]? [^.]*(신고합니다|신고를 대행|통관합니다|통관을 대행)/);
  });

  it('offers cargo insurance as an introduction in one shared sentence, never as an agency', () => {
    const offer = '적하보험 가입을 안내하고 연결해 드립니다.';
    expect(ocean.scope.items.find((item) => item.title === '적하보험')?.body).toBe(offer);
    expect(ocean.faqs.find((faq) => faq.question.includes('적하보험'))?.answer).toContain(offer);
    expect(copyOf(ocean)).not.toMatch(/가입 대행|보험 대리|보험을 판매/);
  });

  it('limits overseas door delivery to corporate consignees wherever it is offered', () => {
    const door = [ocean.responsibility.note, ocean.scope.items.find((item) => item.title === '해외 문전 배송')!.condition, ocean.faqs.find((faq) => faq.question.includes('개인'))!.answer];
    door.forEach((text) => expect(text).toContain('수하인이 법인인 화물만 맡습니다'));
    // Search results and link previews show the description without the page around it.
    for (const text of [ocean.meta.description, ocean.meta.openGraph?.description, ocean.meta.twitter?.description]) {
      expect(text).toContain('해외 문전 배송(법인 수하인)');
    }
  });

  it('covers all eleven Incoterms 2020 rules once each, in the same order as the hub', () => {
    expect(ocean.incoterms.groups.flatMap((group) => group.codes)).toEqual(incotermTerms().map((term) => term.code));
    expect(copyOf(ocean)).toContain('Incoterms® 2020');
    expect(copyOf(ocean)).not.toMatch(/\bDAT\b|Incoterms(®)? 2010/);
    expect(ocean.incoterms.groups.at(-1)?.body).toContain('DDP는 도착지 파트너와 건별로 검토합니다');
  });

  it('does not repeat a home page question, so two pages never compete with one FAQ', () => {
    const home = new Set(homeFaqs.kr.map((faq) => faq.question));
    expect(ocean.faqs.filter((faq) => home.has(faq.question))).toEqual([]);
  });

  it('returns nothing for a service without a Korean page', () => {
    expect(getKoreanServicePage('air-freight-korea')).toBeUndefined();
  });
});
