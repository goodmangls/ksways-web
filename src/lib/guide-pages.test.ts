import { describe, expect, it } from 'vitest';
import { getGuidePage, guidePagePath, guidePages } from './guide-pages';
import { homeFaqs } from './seo';
import { servicePagePath, servicePages } from './service-pages';

const visible = (page: (typeof guidePages)[number]) =>
  JSON.stringify({
    title: page.title,
    lead: page.lead,
    sections: page.sections,
    related: page.related,
    checklist: page.checklist,
    faqs: page.faqs,
    meta: { title: page.meta.title, description: page.meta.description },
  });

const knownPaths = new Set(['/', '/kr', '/quote', '/kr/quote', ...servicePages.map((p) => servicePagePath(p.slug)), ...guidePages.map((p) => guidePagePath(p.slug))]);

describe('guide pages', () => {
  it('publishes the three SEO-2 guides under /guides', () => {
    expect(guidePages.map((page) => guidePagePath(page.slug))).toEqual([
      '/guides/appoint-korea-origin-forwarder',
      '/guides/lcl-nominated-consolidator-korea',
      '/guides/ship-korean-cosmetics-overseas',
    ]);
  });

  it('answers the question in the first sentence of the lead, which sits next to the H1', () => {
    expect(getGuidePage('appoint-korea-origin-forwarder')!.lead).toMatch(/^To appoint a Korea origin forwarder, the party that contracts the main carriage sends/);
    expect(getGuidePage('lcl-nominated-consolidator-korea')!.lead).toMatch(/^When your LCL cargo from Korea is booked with a consolidator you nominated, the origin task is to get/);
    expect(getGuidePage('ship-korean-cosmetics-overseas')!.lead).toMatch(/^Before cosmetics leave Korea, three things need to be settled/);
  });

  it('keeps to the claim rules: coordination not filing, no prices, no guarantees, no country lists', () => {
    for (const page of guidePages) {
      const copy = visible(page);
      expect(copy, page.slug).not.toMatch(/KS WAYS (clears|files|guarantees)/i);
      expect(copy, page.slug).not.toMatch(/guarantee|cheapest|risk-free|lowest rate/i);
      expect(copy, page.slug).not.toMatch(/[$₩€]|USD|KRW|at cost/i);
      expect(copy, page.slug).not.toMatch(/China|Japan|United States|European Union|\bEU\b|\bFDA\b|CPNP|MoCRA/);
    }
  });

  it('flags sea-only Incoterms rules and gives DDP import clearance to the seller', () => {
    const copy = visible(getGuidePage('appoint-korea-origin-forwarder')!);
    expect(copy).toMatch(/FAS, FOB — the same split, for sea and inland waterway only/);
    expect(copy).toMatch(/CFR, CIF — the seller contracts the main carriage, for sea and inland waterway only/);
    expect(copy).toMatch(/arranged by the seller under DDP/);
    expect(copy).not.toMatch(/for sea freight only|FOB for sea freight\)/);
    expect(getGuidePage('appoint-korea-origin-forwarder')!.checklist).toContain('Destination city, port, or airport');
    // Under F terms the seller delivers to the named place; the buyer only books the main carriage.
    expect(copy).toMatch(/Under FCA the seller delivers to the named place; when that place is the supplier’s premises, the seller loads the collecting vehicle/);
    expect(copy).toMatch(/Under FAS the seller delivers alongside the ship at the named port, and under FOB on board it/);
    expect(copy).not.toMatch(/Under EXW and F terms the carriage is the buyer’s to arrange/);
    expect(getGuidePage('ship-korean-cosmetics-overseas')!.checklist).toContain('Battery details from the manufacturer, for devices with lithium batteries');
    // Under FCA to the CFS the seller delivers; the buyer's forwarder only collects where the rule leaves it to the buyer.
    const lcl = visible(getGuidePage('lcl-nominated-consolidator-korea')!);
    expect(lcl).toMatch(/Where the Incoterms rule leaves that leg to the buyer, as EXW does/);
    expect(lcl).toMatch(/under FCA with the CFS as the named place, the seller delivers it there/);
    expect(copy).not.toMatch(/handled at destination by the consignee or its customs broker\./);
  });

  it('does not claim cosmetics experience the owner has not confirmed', () => {
    const copy = visible(getGuidePage('ship-korean-cosmetics-overseas')!);
    expect(copy).not.toMatch(/experience|track record|years of|we have shipped|trusted by|brands we/i);
    expect(copy).toMatch(/can review cosmetics shipments case by case before booking/);
    // Present tense ("KS WAYS reviews …") reads as an established practice; keep it to "can".
    expect(copy).not.toMatch(/KS WAYS (reviews|ships|handles)\b/);
  });

  it('takes dangerous goods classification from the SDS and the carrier, never from the product category', () => {
    const cosmetics = getGuidePage('ship-korean-cosmetics-overseas')!;
    const copy = visible(cosmetics);
    expect(copy).toMatch(/section 14/);
    expect(copy).toMatch(/IATA Dangerous Goods Regulations/);
    expect(copy).toMatch(/IMDG Code/);
    expect(copy).toMatch(/not from the product category/);
    // Carrier acceptance never decides whether a product is regulated (Codex P2, SEO-2).
    expect(copy).toMatch(/Classification and carrier acceptance are separate checks/);
    expect(copy).not.toMatch(/SDS[^.]*and the carrier’s acceptance/);
    expect(copy).toMatch(/packing group where one is assigned/);
    // No UN numbers: those depend on each formula and are read from the SDS, not printed in a guide.
    expect(copy).not.toMatch(/UN ?\d{4}/);
  });

  it('asks no question that another page already answers', () => {
    // Scoped to guide questions. The home FAQ and the EXW page already share one question
    // ("Can KS WAYS handle EXW pickup in Korea?"); that predates the guides and is listed in the
    // SEO-2 pull request notes for a separate copy fix.
    const normalise = (question: string) => question.toLowerCase().replace(/[^a-z0-9 ]/g, '').trim();
    const elsewhere = new Set([...homeFaqs.en, ...servicePages.flatMap((page) => page.faqs)].map((faq) => normalise(faq.question)));
    const guideQuestions = guidePages.flatMap((page) => page.faqs).map((faq) => normalise(faq.question));

    expect(guideQuestions.filter((question) => elsewhere.has(question))).toEqual([]);
    expect(new Set(guideQuestions).size).toBe(guideQuestions.length);
  });

  it('links each guide to live pages only, and each guide back from at least one service page', () => {
    for (const page of guidePages) {
      expect(page.related?.length, page.slug).toBeGreaterThan(0);
      page.related!.forEach((link) => expect(knownPaths.has(link.href), `${page.slug} → ${link.href}`).toBe(true));

      const path = guidePagePath(page.slug);
      const linkedFrom = servicePages.filter((service) => service.related?.some((link) => link.href === path));
      expect(linkedFrom.length, `${path} has no inbound service link`).toBeGreaterThan(0);
    }
  });

  it('sends guide readers to the plain quote form, so a preset never mislabels the source page', () => {
    guidePages.forEach((page) => expect(page.quoteServiceKey, page.slug).toBeUndefined());
  });
});
