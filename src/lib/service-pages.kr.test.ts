import { describe, expect, it } from 'vitest';
import { homeFaqs } from './seo';
import { incotermTerms } from './service-pages';
import { getKoreanServicePage, koreanServicePages } from './service-pages.kr';

const cases = koreanServicePages.map((page) => [page.slug, page] as const);

const copyOf = (page: (typeof koreanServicePages)[number]) => JSON.stringify(page);

describe('Korean service page copy', () => {
  const ocean = getKoreanServicePage('ocean-freight-korea')!;
  const air = getKoreanServicePage('air-freight-korea')!;

  it.each(cases)('makes no promise, price or coverage claim on %s', (_slug, page) => {
    const copy = copyOf(page);
    expect(copy).not.toMatch(/보장|최저가|최고|업계 1위|핸드오프|Industry Experience/);
    // No rates, transit days or volumes: these change per shipment and are given in the quote.
    expect(copy).not.toMatch(/\d+\s*(일|주|원|달러|TEU|CBM|톤|%)|US\$|USD|KRW/);
    expect(copy).not.toMatch(/중국|일본|동북아/);
    expect(copy).toContain('KSWAYS');
    expect(copy).not.toMatch(/KS WAYS|KS Ways|Jways/i);
  });

  it.each(cases)('says KSWAYS coordinates customs, and never that it files the declaration, on %s', (_slug, page) => {
    const copy = copyOf(page);
    expect(copy).toContain('거래 관세사와 조율하거나 협력 관세사 연결');
    expect(copy).not.toMatch(/KSWAYS[가는]? [^.]*(신고합니다|신고를 대행|통관합니다|통관을 대행)/);
  });

  it('offers cargo insurance as an introduction in one shared sentence, never as an agency', () => {
    const offer = '적하보험 가입을 안내하고 연결해 드립니다.';
    expect(ocean.scope.items.find((item) => item.title === '적하보험')?.body).toBe(offer);
    expect(air.scope.items.find((item) => item.title === '적하보험')?.body).toBe(offer);
    expect(ocean.faqs.find((faq) => faq.question.includes('적하보험'))?.answer).toContain(offer);
    cases.forEach(([, page]) => expect(copyOf(page)).not.toMatch(/가입 대행|보험 대리|보험을 판매/));
  });

  it('limits overseas door delivery to corporate consignees wherever it is offered', () => {
    const door = [ocean, air].flatMap((page) => [page.responsibility.note, page.scope.items.find((item) => item.title === '해외 문전 배송')!.condition]);
    door.push(ocean.faqs.find((faq) => faq.question.includes('개인'))!.answer);
    door.forEach((text) => expect(text).toContain('수하인이 법인인 화물만 맡습니다'));
    // Search results and link previews show the description without the page around it.
    for (const text of [ocean, air].flatMap(({ meta }) => [meta.description, meta.openGraph?.description, meta.twitter?.description])) {
      expect(text).toContain('해외 문전 배송(법인 수하인)');
    }
  });

  it('covers all eleven Incoterms 2020 rules once each, in the same order as the hub', () => {
    expect(ocean.incoterms.groups.flatMap((group) => group.codes)).toEqual(incotermTerms().map((term) => term.code));
    expect(copyOf(ocean)).toContain('Incoterms® 2020');
    expect(copyOf(ocean)).not.toMatch(/\bDAT\b|Incoterms(®)? 2010/);
    expect(ocean.incoterms.groups.at(-1)?.body).toContain('DDP는 도착지 파트너와 건별로 검토합니다');
  });

  it('offers only the seven Incoterms rules that fit air, and says why the other four are missing', () => {
    const terms = incotermTerms();
    expect(air.incoterms.groups.flatMap((group) => group.codes)).toEqual(terms.filter((term) => term.mode === 'any').map((term) => term.code));
    for (const { code } of terms.filter((term) => term.mode === 'sea')) expect(air.incoterms.body).toContain(code);
    expect(air.incoterms.groups.at(-1)?.body).toContain('DDP는 도착지 파트너와 건별로 검토합니다');
  });

  it('promises no special cargo: the carrier answers first, and the shipper owns the DG declaration', () => {
    const special = air.specialCargo!;
    expect(special.rows.map((row) => row[0])).toEqual(['위험물(DG)', '리튬배터리', '온도 관리 화물', '고가·대형 화물']);
    expect(special.body).toContain('건별로 확인합니다');
    expect(special.rows[0][2]).toContain('분류와 위험물 신고서는 화주 책임입니다');
  });

  it('arranges air packing instead of claiming to pack, and never offers hand-carry or same-day flights', () => {
    expect(air.scope.items.find((item) => item.title.startsWith('항공 포장'))?.body).toContain('수배합니다');
    expect(copyOf(air)).not.toMatch(/핸드캐리|당일/);
    expect(air.responsibility.steps.map((step) => step.ksways)).toContain('픽업·항공 포장·팔레트 작업 수배, 공항 반입');
    // A flight is never promised: the answer on large cargo depends on aircraft and space.
    expect(copyOf(air)).not.toMatch(/다니면 가능합니다|납기를 (맞춰|지켜)/);
  });

  it('introduces BridgeLogis as the courier for small cargo, without claims about its limits', () => {
    const column = air.comparison.columns.indexOf('BridgeLogis 특송');
    expect(air.comparison.rows.map((row) => row[column])).toContainEqual({ text: 'BridgeLogis 바로가기', href: 'https://bridgelogis.com' });
    expect(copyOf(air)).toContain('Door to Door Courier Express');
  });

  it('asks each question on one page only: home, air and ocean never compete with one FAQ', () => {
    const questions = [...homeFaqs.kr, ...koreanServicePages.flatMap((page) => page.faqs)].map((faq) => faq.question);
    expect(new Set(questions).size).toBe(questions.length);
  });

  it('returns nothing for a service without a Korean page', () => {
    expect(getKoreanServicePage('special-cargo-korea')).toBeUndefined();
  });
});
