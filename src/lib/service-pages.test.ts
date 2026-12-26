import { describe, expect, it } from 'vitest';
import { getServicePage } from './service-pages';

describe('KSWAYS service and network page content', () => {
  it('upgrades the air freight page with ACE-inspired capability categories in KSWAYS voice', () => {
    const page = getServicePage('air-freight-korea');
    expect(page).toBeDefined();

    const visibleCopy = [
      page?.meta.description,
      page?.title,
      page?.lead,
      ...(page?.trustCards?.map((card) => `${card.label} ${card.value} ${card.body}`) ?? []),
      ...(page?.sections.map((section) => `${section.title} ${section.body} ${(section.items ?? []).join(' ')}`) ?? []),
      page?.checklistTitle,
      ...(page?.checklist ?? []),
      ...(page?.faqs.map((faq) => `${faq.question} ${faq.answer}`) ?? []),
    ].join(' ');

    expect(visibleCopy).toContain('Global coverage');
    expect(visibleCopy).toContain('Time-sensitive delivery');
    expect(visibleCopy).toContain('Specialized handling');
    expect(visibleCopy).toContain('Customs-document coordination');
    expect(visibleCopy).toContain('Tracking transparency');
    expect(visibleCopy).toContain('Tailored solutions and Industry Experience');
    expect(visibleCopy).toContain('Industry Experience');
    expect(visibleCopy).toContain('AOG-style');
    expect(visibleCopy).toContain('live animal');
    expect(visibleCopy).toContain('exotic-vehicle');
    expect(visibleCopy).not.toContain('Alliance Cargo Express');
    expect(visibleCopy).not.toContain(' ACE');
  });

  it('positions the Korea agent network page for global partners without language-barrier framing', () => {
    const page = getServicePage('korea-agent-network');
    expect(page).toBeDefined();

    const visibleCopy = [
      // meta/OG description 이 빠져 있었다 — 결함 주입으로 발견(2026-09-17).
      // 검색·AI 답변 엔진이 그대로 인용하는 표면이라 본문보다 오히려 더 위험하다.
      page?.meta.description,
      page?.meta.openGraph?.description,
      page?.title,
      page?.lead,
      ...(page?.sections.map((section) => `${section.title} ${section.body} ${(section.items ?? []).join(' ')}`) ?? []),
      page?.checklistTitle,
      ...(page?.checklist ?? []),
      ...(page?.faqs.map((faq) => `${faq.question} ${faq.answer}`) ?? []),
      ...(page?.trustCards?.map((card) => `${card.label} ${card.value} ${card.body}`) ?? []),
    ].join(' ');

    expect(visibleCopy).toContain('global freight forwarders');
    expect(visibleCopy).toContain('Partner-ready coordination');
    expect(visibleCopy).toContain('Korea-origin');
    expect(visibleCopy).not.toContain('Northeast Asia');
    expect(visibleCopy).not.toContain('China');
    expect(visibleCopy).not.toContain('Japan');
    expect(visibleCopy).toContain('trusted global forwarding company');
    expect(visibleCopy).toContain('WCA');
    expect(visibleCopy).toContain('30+ years');
    expect(visibleCopy).not.toMatch(/English default/i);
    expect(visibleCopy).not.toMatch(/English website/i);
    expect(visibleCopy).not.toMatch(/Western/i);
    expect(visibleCopy).not.toMatch(/language barrier/i);
    expect(visibleCopy).not.toContain('English-first');
    expect(visibleCopy).not.toContain('translation friction');
  });

  it('answers the overseas buyer’s EXW questions on the EXW page, conditionally and without promises', () => {
    const page = getServicePage('exw-pickup-korea');
    expect(page).toBeDefined();
    if (!page) return;

    const titles = page.sections.map((section) => section.title);
    expect(titles).toEqual(expect.arrayContaining(['Appointing a forwarder in Korea', 'Already have an LCL booking?', 'Not booked yet?', 'Export and import clearance are separate', 'What an EXW quote covers']));
    // The direct answer comes first: splitLead puts the first sentence beside the H1 and the Service JSON-LD uses the lead.
    expect(page.lead.split(/(?<=\.)\s+/)[0]).toMatch(/^Overseas buyers can appoint KSWAYS as their Korea-side forwarder under EXW/);

    // The buyer's question and the agreed answer, word for word (SEO/AEO brief 2026-12-23).
    expect(page.faqs[0]).toEqual({
      question: 'Can I appoint a freight forwarder in Korea if I have already nominated my LCL consolidator?',
      answer: 'Yes. KSWAYS can review supplier pickup, local transport and handover to your nominated consolidator, subject to cargo acceptance and the scope agreed in advance. The shipper and supplier confirm the exporter and the declarant in Korea and prepare the export documents.',
    });
    expect(page.sections.find((section) => section.title === 'Already have an LCL booking?')?.body).toContain('do not make a second booking');
    expect(page.checklist).toEqual(expect.arrayContaining(['Commercial invoice', 'Packing list', 'Exporter (supplier) details for the export declaration', 'Consolidator booking number and CFS details, if booked']));
    expect(page.quoteServiceKey).toBe('exw-pickup');
    expect(page.related?.map((link) => link.href)).toContain('/services/incoterms-korea');

    const visibleCopy = JSON.stringify(page);
    // KSWAYS coordinates export clearance; it is not stated that KSWAYS itself files or clears (owner to confirm).
    expect(visibleCopy).not.toMatch(/KSWAYS (clears|files|guarantees)/i);
    expect(visibleCopy).not.toMatch(/guarantee|cheapest|risk-free|lowest rate/i);
    // Fee split is described, but no price and no 'at cost' billing claim, which the owner has not confirmed.
    expect(visibleCopy).not.toMatch(/[$₩€]|USD|KRW|at cost/i);
    expect(visibleCopy).not.toContain('China');
    expect(visibleCopy).not.toContain('Japan');
  });

  it('compares EXW and FCA on the Incoterms hub without telling the reader which to choose', () => {
    const page = getServicePage('incoterms-korea');
    const section = page?.sections.find((item) => item.title === 'EXW or FCA from Korea');
    expect(section?.body).toContain('commercial decision between buyer and seller');
    expect(section?.items).toEqual(expect.arrayContaining([expect.stringContaining('Korean export clearance — EXW: buyer’s side · FCA: seller')]));
    expect(JSON.stringify(section)).not.toMatch(/should use|we recommend|use FCA instead/i);
    expect(page?.faqs.map((faq) => faq.question)).toContain('What is the difference between EXW and FCA for a shipment from Korea?');
  });
});

describe('EAN Networks membership (2026-12-26)', () => {
  const page = getServicePage('korea-agent-network');
  const section = page?.sections.find((item) => item.title === 'For EAN Networks members');

  it('states the three EAN tiers on the network page, year only', () => {
    expect(section?.body).toContain('Since 2026');
    expect(section?.body).toContain('EAN Global, EAN Critical and EAN Exclusive');
    expect(section?.body).not.toMatch(/February|2026-02/);
  });

  it('names the tiers without promising EAN benefits or repeating EAN marketing counts', () => {
    // 등급 이름은 쓰되(2026-12-26 사용자 확인) 재무 보호·독점 같은 혜택은 약속하지 않는다. 회원 수·국가 수는 EAN 자체 마케팅 수치다
    expect(section?.body).not.toMatch(/exclusivity|exclusive (agent|partner|member)|financial protection|guarantee|\d+\+ (countries|members)/i);
  });
});

