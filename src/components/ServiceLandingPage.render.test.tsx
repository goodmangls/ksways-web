// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { guidePages } from '@/lib/guide-pages';
import { getServicePage, incotermTerms, servicePages } from '@/lib/service-pages';
import { homeFaqs } from '@/lib/seo';
import { ServiceLandingPage } from './ServiceLandingPage';

const airFreight = getServicePage('air-freight-korea')!;
const specialCargo = servicePages.find((page) => page.quoteServiceKey === 'special-cargo');

describe('ServiceLandingPage render', () => {
  afterEach(cleanup);

  it('shows the WCAworld WQS and PartnerPay seals on the partner network page only', () => {
    const network = getServicePage('korea-agent-network')!;
    render(<ServiceLandingPage page={network} basePath="network" />);

    expect(screen.getByRole('heading', { name: network.memberTools!.title })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'WCAworld Quotation System seal' }).getAttribute('src')).toContain('wca-wqs-seal.png');
    expect(screen.getByRole('img', { name: 'WCAworld PartnerPay seal' }).getAttribute('src')).toContain('wca-partnerpay-seal.png');
    cleanup();

    // 서비스 페이지 고객은 화주라 WCAworld 회원 도구는 해당 없음
    render(<ServiceLandingPage page={airFreight} basePath="services" />);
    expect(screen.queryByRole('img', { name: /seal$/ })).toBeNull();
  });

  it('lists the partner cooperation principles on the network page only', () => {
    const network = getServicePage('korea-agent-network')!;
    render(<ServiceLandingPage page={network} basePath="network" />);

    const section = screen.getByRole('heading', { name: network.principles!.title }).closest('section')!;
    expect(section.querySelectorAll('ol > li')).toHaveLength(network.principles!.items.length);
    // 근거 문서 명시 — 원칙은 KS WAYS 의 자의적 약속이 아니라 WCAworld 윤리강령에서 온 것
    expect(section.textContent).toContain('WCAworld Code of Ethics');
    // 인증서의 회원 ID·만료일은 이메일 서명 전용 정보와 같은 취급 — 사이트 미노출
    expect(document.body.textContent).not.toMatch(/96376|2027/);
    cleanup();

    render(<ServiceLandingPage page={airFreight} basePath="services" />);
    expect(screen.queryByText(/Code of Ethics/)).toBeNull();
  });

  it('explains EXW against Incoterms 2020, never the superseded 2010 rules', () => {
    const exw = getServicePage('exw-pickup-korea')!;
    render(<ServiceLandingPage page={exw} basePath="services" />);

    // EXW 에서 적재·수출통관이 매수인 몫이라는 점이 이 페이지가 존재하는 이유 — 출처 판본을 명시
    expect(document.body.textContent).toContain('Incoterms® 2020 EXW');
    // DAT 는 2020 에서 DPU 로 대체됨 — 2010 차트에서 베껴 오면 잡는다
    const allCopy = JSON.stringify([...servicePages, ...guidePages]);
    expect(allCopy).not.toMatch(/\bDAT\b|Incoterms(®)? 2010/);
  });

  it('lays out all 11 Incoterms 2020 rules on the hub, grouped E/F/C/D with sea-only rules flagged', () => {
    const hub = getServicePage('incoterms-korea')!;
    render(<ServiceLandingPage page={hub} basePath="services" />);

    // EXW 하나만 강조하면 '특정 조건 전문' 으로 읽힌다 — 2020 규칙 11개 전부를 같은 무게로 보여 준다
    const grid = screen.getByRole('heading', { name: hub.incoterms!.title }).closest('section')!;
    const codes = within(grid).getAllByRole('term').map((node) => node.textContent);
    expect(codes).toEqual(['EXW', 'FCA', 'FAS', 'FOB', 'CPT', 'CIP', 'CFR', 'CIF', 'DAP', 'DPU', 'DDP']);

    // 해상·내수로 전용은 FAS·FOB·CFR·CIF 뿐 — 항공에 FOB 를 권하지 않는다(COPY.md Incoterms rules)
    const seaOnly = hub.incoterms!.groups.flatMap((group) => group.terms).filter((term) => term.mode === 'sea').map((term) => term.code);
    expect(seaOnly).toEqual(['FAS', 'FOB', 'CFR', 'CIF']);
    expect(within(grid).getAllByText('Sea & inland waterway only')).toHaveLength(4);

    // EXW 카드는 상세 페이지로, 상세 페이지는 다시 허브로 연결된다
    expect(within(grid).getByRole('link', { name: /EXW pickup in Korea/ }).getAttribute('href')).toBe('/services/exw-pickup-korea');
    expect(document.body.textContent).toContain('Incoterms® 2020');
    cleanup();

    const exw = getServicePage('exw-pickup-korea')!;
    render(<ServiceLandingPage page={exw} basePath="services" />);
    const related = screen.getByRole('complementary', { name: 'Related pages' });
    expect(within(related).getByRole('link', { name: /Incoterms from Korea/ }).getAttribute('href')).toBe('/services/incoterms-korea');
  });

  it('repeats a mode-aware Incoterms strip on freight service pages, linking to the hub', () => {
    // 벤치마킹(SAR): 서비스 페이지마다 같은 인코텀즈 블록 — 한 조건이 서비스 전체를 대표하지 않게
    const stripCodes = () => within(screen.getByRole('list', { name: 'Incoterms rules' })).getAllByRole('listitem').map((li) => li.textContent);

    render(<ServiceLandingPage page={getServicePage('ocean-freight-korea')!} basePath="services" />);
    expect(stripCodes()).toEqual(['EXW', 'FCA', 'FAS', 'FOB', 'CPT', 'CIP', 'CFR', 'CIF', 'DAP', 'DPU', 'DDP']);
    expect(screen.getByRole('link', { name: /How each rule splits cost and risk/ }).getAttribute('href')).toBe('/services/incoterms-korea');
    cleanup();

    // 항공에는 해상 전용 규칙(FAS·FOB·CFR·CIF)을 내놓지 않는다
    render(<ServiceLandingPage page={airFreight} basePath="services" />);
    expect(stripCodes()).toEqual(['EXW', 'FCA', 'CPT', 'CIP', 'DAP', 'DPU', 'DDP']);
    // 빠진 칩과 설명 문구의 제외 목록이 일치해야 한다(Bugbot #86: FAS 누락)
    const strip = screen.getByRole('list', { name: 'Incoterms rules' }).closest('aside')!;
    ['FAS', 'FOB', 'CFR', 'CIF'].forEach((code) => expect(strip.textContent).toContain(code));
    cleanup();

    render(<ServiceLandingPage page={getServicePage('exw-pickup-korea')!} basePath="services" />);
    expect(screen.queryByRole('list', { name: 'Incoterms rules' })).toBeNull();
  });

  it('states the FCA risk point for both kinds of named place', () => {
    // Incoterms® 2020 FCA: 매도인 영업소면 적재 시, 그 밖의 지정 장소면 양하 준비 상태 도착 시 위험 이전(Bugbot #86)
    const fca = incotermTerms().find((term) => term.code === 'FCA')!;
    expect(fca.delivery).toMatch(/seller’s premises.*loaded/);
    expect(fca.delivery).toMatch(/other named place.*ready for unloading/);
  });

  it('names every rule wherever copy claims all eleven', () => {
    // '11개 전부' 라고 하면서 9개만 나열하면 누락으로 읽힌다(Bugbot #86, 홈 FAQ JSON-LD)
    const codes = incotermTerms().map((term) => term.code);
    const claims = [...homeFaqs.en, ...homeFaqs.kr, ...servicePages.flatMap((page) => page.faqs)]
      .map((faq) => faq.answer)
      .filter((answer) => /all eleven|11개 전부/.test(answer));
    expect(claims.length).toBeGreaterThan(0);
    claims.forEach((answer) => codes.forEach((code) => expect(answer).toContain(code)));
  });

  it('frames DDP as a case-by-case review, never a flat promise', () => {
    const hub = getServicePage('incoterms-korea')!;
    const ddp = hub.incoterms!.groups.flatMap((group) => group.terms).find((term) => term.code === 'DDP')!;
    const ddpCopy = [ddp.delivery, ...hub.faqs.filter((faq) => /DDP/.test(faq.question)).map((faq) => faq.answer)].join(' ');
    // DDP 는 매도인이 수입국 관세·통관까지 부담 — 목적지 규정과 파트너에 따라 불가능할 수 있다
    expect(ddpCopy).toMatch(/import duties/);
    expect(ddpCopy).toMatch(/case by case/);
  });

  it('states Gold Medallion enrolment on the network page only, always tied to the programme terms', () => {
    const network = getServicePage('korea-agent-network')!;
    const goldCopy = [network.memberTools!.body, ...network.faqs.flatMap((f) => [f.question, f.answer])].filter((t) => /Gold Medallion/.test(t));
    expect(goldCopy.length).toBeGreaterThan(0);
    goldCopy.forEach((text) => {
      // 보장 한도·청구 결과는 WCAworld 약관이 정한다 — KS WAYS 가 금액이나 지급을 약속하지 않는다
      expect(text).toMatch(/programme’s own terms|Gold Medallion Program\?$/);
      expect(text).not.toMatch(/guarantee|US\$|\$\d|100,000|3,000,000|fully (covered|protected)/i);
    });

    const others = servicePages.filter((page) => page.slug !== 'korea-agent-network');
    expect(JSON.stringify(others)).not.toMatch(/Gold Medallion/);
  });

  it('describes WCAworld tools by what they do, never with savings claims', () => {
    // COPY.md "Words to avoid": guaranteed savings. WCAworld 자체 홍보 문구("saves thousands",
    // "without any fees")는 KS WAYS 가 보증할 수 없는 주장이라 가져오지 않는다.
    const toolCopy = servicePages.flatMap((page) => (page.memberTools ? [page.memberTools.body, ...page.memberTools.items.map((i) => i.body)] : []));
    expect(toolCopy.length).toBeGreaterThan(0);
    toolCopy.forEach((text) => expect(text).not.toMatch(/sav(e|es|ing)|fee|free|cheap|guarantee/i));
  });

  it('renders hero, trust cards, checklist, FAQ, and JSON-LD for a service page', () => {
    const { container } = render(<ServiceLandingPage page={airFreight} basePath="services" />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(airFreight.title);
    expect(screen.getByText('Partner confidence')).toBeInTheDocument();
    expect(screen.getByText(airFreight.checklistTitle)).toBeInTheDocument();
    expect(screen.getByText(airFreight.faqs[0].question)).toBeInTheDocument();
    const types = [...container.querySelectorAll('script[type="application/ld+json"]')].map((node) => JSON.parse(node.textContent ?? '{}'));
    expect(types.map((schema) => schema['@type'])).toEqual(['Service', 'BreadcrumbList', 'FAQPage']);
    // Visible crumb Services → schema Home › Services › page, every item with a URL.
    expect(types[1].itemListElement.map((item: { name: string; item: string }) => [item.name, item.item])).toEqual([
      ['Home', 'https://ksways.co'],
      ['Services', 'https://ksways.co/#services'],
      [airFreight.eyebrow, 'https://ksways.co/services/air-freight-korea'],
    ]);
  });

  it('links the quote CTA to the plain quote route by default', () => {
    render(<ServiceLandingPage page={airFreight} basePath="services" />);

    expect(within(screen.getByRole('banner')).getByRole('link', { name: 'Get a Quote' })).toHaveAttribute('href', '/quote');
  });

  it('propagates quoteServiceKey into the quote CTA when defined', () => {
    if (!specialCargo) return; // 콘텐츠에서 키가 제거되면 이 분기는 검증 대상이 없다

    render(<ServiceLandingPage page={specialCargo} basePath="services" />);

    expect(within(screen.getByRole('banner')).getByRole('link', { name: 'Get a Quote' })).toHaveAttribute('href', '/quote?service=special-cargo');
  });

  it('renders a guide as an article: Article, breadcrumb and FAQ schema, a plain Guides crumb, and no Service claim', () => {
    for (const guide of guidePages) {
      const { container } = render(<ServiceLandingPage page={guide} basePath="guides" />);
      const schemas = [...container.querySelectorAll('script[type="application/ld+json"]')].map((node) => JSON.parse(node.textContent ?? '{}'));

      expect(schemas.map((schema) => schema['@type'])).toEqual(['Article', 'BreadcrumbList', 'FAQPage']);
      expect(schemas[0]).toMatchObject({ headline: guide.title, datePublished: guide.published, dateModified: guide.contentUpdated });
      expect(schemas[0].publisher['@id']).toBe('https://ksways.co/#organization');
      // "Guides" has no page, so the schema trail is Home › guide.
      expect(schemas[1].itemListElement.map((item: { item: string }) => item.item)).toEqual(['https://ksways.co', `https://ksways.co/guides/${guide.slug}`]);
      expect(schemas[2].mainEntity).toHaveLength(guide.faqs.length);
      const breadcrumb = screen.getByRole('navigation', { name: 'Breadcrumb' });
      expect(within(breadcrumb).getByText('Guides')).toBeInTheDocument();
      expect(within(breadcrumb).queryByRole('link')).toBeNull();
      expect(screen.getByRole('link', { name: 'See our services' })).toHaveAttribute('href', '/#services');
      expect(within(screen.getByRole('complementary', { name: 'Related pages' })).getAllByRole('link')).toHaveLength(guide.related!.length);
      cleanup();
    }
  });
});
