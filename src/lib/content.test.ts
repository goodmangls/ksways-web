import { describe, expect, it } from 'vitest';
import { homeContent } from './content';
import { koreanTwinPath } from './i18n';

describe('KSWAYS bilingual homepage content', () => {
  it('keeps English as the default public message', () => {
    expect(homeContent.en.hero.headline).toContain('The smart way to global logistics');
    expect(homeContent.en.hero.primaryCta).toBe('Get a Quote');
    expect(homeContent.en.hero.secondaryCta).toBe('Explore Partner Network');
    expect(homeContent.en.contact.email).toBe('info@ksways.co');
    expect(homeContent.en.contact.phone).toBe('Tel. +82 2 6961 5778');
    expect(homeContent.en.contact.fax).toBe('Fax +82 2 6961 5765');
    expect(homeContent.en.contact.body).toContain('Google Meet / Cal.com');
    expect(homeContent.en.contact.schedule).toBe('Schedule consultation');
    expect(homeContent.en.operating.services.find((service) => service.title === 'Air Freight')?.href).toBe('/services/air-freight-korea');
    expect(homeContent.en.operating.services.find((service) => service.title === 'FCL Ocean Freight')?.href).toBe('/services/ocean-freight-korea');
    expect(homeContent.en.operating.services.find((service) => service.title === 'LCL Ocean Freight')?.href).toBe('/services/ocean-freight-korea');
    expect(homeContent.en.operating.services.find((service) => service.title === 'Special Cargo')?.href).toBe('/services/special-cargo-korea');
    expect(homeContent.en.operating.services.find((service) => service.title === 'Incoterms & Pickup')?.href).toBe('/services/incoterms-korea');
    expect(homeContent.en.operating.services.find((service) => service.title === 'Incoterms & Pickup')?.body).toMatch(/EXW.*FCA.*FOB.*DAP.*DDP/);
    expect(homeContent.en.operating.services.find((service) => service.title === 'BridgeLogis')?.href).toBe('https://bridgelogis.com');
    expect(homeContent.en.footer.tagline).toContain('global ocean and air logistics');
    expect(homeContent.en.footer.credentials.map((item) => item.label)).toEqual(['WCA · MPL · EAN Member', 'Ocean strength', 'Industry Experience']);
    expect(homeContent.en.footer.companyName).toBe('KSWAYS CO.,LTD.');
    expect(homeContent.en.footer.businessRegistration).toBe('Business Registration No. 196-81-01177');
    expect(homeContent.en.footer.address).toEqual(['RM 909, Gangseo IT Valley, 82, Hwagok-ro 68-gil, Gangseo-gu', 'Seoul 07566, Republic of Korea']);
    expect(homeContent.en.footer.branch).toEqual({ label: 'Busan Branch', lines: ['#1606, A-dong, 97, Centum jungang-ro, Haeundae-gu', 'Busan 48058, Republic of Korea'] });
    expect(homeContent.en.footer.email).toBe('info@ksways.co');
    expect(homeContent.en.footer.phone).toBe('Tel. +82 2 6961 5778');
    expect(homeContent.en.footer.fax).toBe('Fax +82 2 6961 5765');

    const englishServicesColumn = homeContent.en.footer.columns.find((column) => column.title === 'Services');
    const englishContactColumn = homeContent.en.footer.columns.find((column) => column.title === 'Contact');
    expect(englishServicesColumn?.links.map((link) => link.label)).toContain('BridgeLogis');
    expect(englishContactColumn?.links.map((link) => link.label)).not.toContain('BridgeLogis');
    expect(englishContactColumn?.links).toContainEqual({ label: 'Get a Quote', href: '/quote' });
    expect(englishContactColumn?.links).toContainEqual({ label: 'info@ksways.co', href: 'mailto:info@ksways.co' });
    expect(englishContactColumn?.links.map((link) => link.label)).not.toContain('Email info@ksways.co');
  });

  it('uses one English quote CTA label in the header, hero, contact section and footer', () => {
    // 헤더·히어로·문의 섹션이 'Get a quote' / 'Get a Quote' / 'Request a quote' 로 갈라져 있었다 (2026-11-01).
    const contactColumn = homeContent.en.footer.columns.find((column) => column.title === 'Contact');
    const footerQuote = contactColumn?.links.find((link) => link.href === '/quote')?.label;
    expect(new Set([homeContent.en.nav.quote, homeContent.en.hero.primaryCta, homeContent.en.contact.quote, footerQuote])).toEqual(new Set(['Get a Quote']));
  });

  it('positions Korea as the origin gateway to global routes, without claiming China/Japan regional coverage', () => {
    const englishCopy = [
      homeContent.en.hero.lead,
      homeContent.en.company.body,
      homeContent.en.hero.subline,
      homeContent.en.network.body,
      ...homeContent.en.network.points,
      homeContent.en.footer.tagline,
      ...homeContent.en.footer.credentials.map((item) => `${item.label} ${item.value}`),
    ].join(' ');
    const koreanCopy = [
      homeContent.kr.hero.lead,
      homeContent.kr.company.body,
      homeContent.kr.hero.subline,
      homeContent.kr.network.body,
      ...homeContent.kr.network.points,
      homeContent.kr.footer.tagline,
      ...homeContent.kr.footer.credentials.map((item) => `${item.label} ${item.value}`),
    ].join(' ');

    // 실제 취급 물량은 한국발 해상·항공이다. copy.md 가 정의한 포지셔닝도
    // "Korea gateway → global routes" 이지 중국·일본 지역 커버리지가 아니다.
    // 아래 not 단언이 그 드리프트의 재발을 막는다(2026-09-17 교정).
    expect(englishCopy).toContain('in Korea');
    expect(englishCopy).toContain('global routes');
    expect(englishCopy).not.toContain('Northeast Asia');
    expect(englishCopy).not.toContain('China');
    expect(englishCopy).not.toContain('Japan');
    expect(englishCopy).toContain('30+ years');
    expect(englishCopy).toContain('Industry Experience');
    expect(englishCopy).toContain('airline cargo');
    expect(englishCopy).toContain('express logistics');
    expect(englishCopy).toContain('shipping line');
    expect(englishCopy).toContain('global forwarding');
    expect(englishCopy).not.toContain('Korean Air');
    expect(englishCopy).not.toContain('Asiana Airlines');
    expect(englishCopy).not.toContain('FedEx');

    expect(koreanCopy).toContain('한국을 거점으로');
    expect(koreanCopy).toContain('글로벌 노선');
    expect(koreanCopy).not.toContain('동북아');
    expect(koreanCopy).not.toContain('중국');
    expect(koreanCopy).not.toContain('일본');
    expect(koreanCopy).toContain('30년 이상');
    expect(koreanCopy).toContain('업계 경력');
    expect(koreanCopy).not.toContain('Industry Experience');
    expect(koreanCopy).not.toContain('핸드오프');
    expect(koreanCopy).toContain('항공화물');
    expect(koreanCopy).toContain('특송 물류');
    expect(koreanCopy).toContain('해운사');
    expect(koreanCopy).toContain('글로벌 포워딩');
    expect(koreanCopy).not.toContain('대한항공');
    expect(koreanCopy).not.toContain('아시아나항공');
    expect(koreanCopy).not.toContain('페덱스');
  });

  it('presents the English site as global without English-default or language-barrier positioning', () => {
    const englishCopy = [
      homeContent.en.hero.lead,
      homeContent.en.company.body,
      homeContent.en.hero.subline,
      homeContent.en.network.body,
      ...homeContent.en.network.points,
      homeContent.en.contact.body,
      homeContent.en.footer.tagline,
      ...homeContent.en.footer.credentials.map((item) => `${item.label} ${item.value}`),
    ].join(' ');

    expect(englishCopy).toContain('global freight forwarders');
    expect(englishCopy).toContain('trusted global forwarding company');
    expect(englishCopy).toContain('partner-safe handoff');
    expect(englishCopy).not.toMatch(/English default/i);
    expect(englishCopy).not.toMatch(/English website/i);
    expect(englishCopy).not.toMatch(/Western/i);
    expect(englishCopy).not.toMatch(/language barrier/i);
    expect(englishCopy).not.toContain('English-first');
    expect(englishCopy).not.toContain('low-friction');
  });

  it('provides Korean content for the /kr route without using /ko', () => {
    expect(homeContent.kr.hero.headline).toContain('글로벌 물류를 위한 스마트한 길');
    expect(homeContent.kr.hero.primaryCta).toBe('견적 문의');
    expect(homeContent.kr.hero.secondaryCta).toBe('파트너 네트워크 보기');
    expect(homeContent.kr.contact.email).toBe('info@ksways.co');
    expect(homeContent.kr.contact.phone).toBe('Tel. +82 2 6961 5778');
    expect(homeContent.kr.contact.fax).toBe('Fax +82 2 6961 5765');
    expect(homeContent.kr.contact.body).toContain('Google Meet / Cal.com');
    expect(homeContent.kr.contact.schedule).toBe('상담 일정 잡기');
    expect(homeContent.kr.operating.services.find((service) => service.title === '항공 운송')?.href).toBe('/kr/services/air-freight-korea');
    expect(homeContent.kr.operating.services.find((service) => service.title === 'FCL 해상 운송')?.href).toBe('/kr/services/ocean-freight-korea');
    expect(homeContent.kr.operating.services.find((service) => service.title === '특수 화물')?.href).toBe('/services/special-cargo-korea');
    // EXW 단독 카드는 '특정 조건 전문' 으로 읽혀 인코텀즈 허브로 바꿨다(2026-11-13)
    expect(homeContent.kr.operating.services.find((service) => service.title === '인코텀즈·픽업')?.href).toBe('/services/incoterms-korea');
    expect(homeContent.kr.footer.tagline).toContain('글로벌 해상·항공 물류회사');
    expect(homeContent.kr.footer.credentials.map((item) => item.label)).toEqual(['WCA·MPL·EAN 회원사', '해운 강점', '업계 경력']);
    expect(homeContent.kr.footer.companyName).toBe('KSWAYS CO.,LTD.');
    expect(homeContent.kr.footer.businessRegistration).toBe('사업자등록번호 196-81-01177');
    expect(homeContent.kr.footer.address).toEqual(['(07566) 서울특별시 강서구 화곡로68길 82, 강서IT밸리 909호']);
    expect(homeContent.kr.footer.branch).toEqual({ label: '부산지점', lines: ['(48058) 부산광역시 해운대구 센텀중앙로 97 (재송동, 센텀스카이비즈) A동1606호'] });
    expect(homeContent.kr.footer.email).toBe('info@ksways.co');
    expect(homeContent.kr.footer.phone).toBe('Tel. +82 2 6961 5778');
    expect(homeContent.kr.footer.fax).toBe('Fax +82 2 6961 5765');

    const koreanServicesColumn = homeContent.kr.footer.columns.find((column) => column.title === '서비스');
    const koreanContactColumn = homeContent.kr.footer.columns.find((column) => column.title === '문의');
    expect(koreanServicesColumn?.links.map((link) => link.label)).toContain('BridgeLogis');
    expect(koreanContactColumn?.links.map((link) => link.label)).not.toContain('BridgeLogis');
    // 국문 꼬리말의 견적 링크는 국문 견적서로 간다(언어 유지, 2026-12-22).
    expect(koreanContactColumn?.links).toContainEqual({ label: '견적 문의', href: '/kr/quote' });
    expect(koreanContactColumn?.links).toContainEqual({ label: 'info@ksways.co', href: 'mailto:info@ksways.co' });
    expect(koreanContactColumn?.links.map((link) => link.label)).not.toContain('info@ksways.co 이메일');
  });

  it('points footer section links at the locale home page, never at a bare fragment', () => {
    // 꼬리말은 상세 페이지·견적서에도 붙는다. '#company' 같은 맨 앵커는 그 페이지에 없는 곳을 가리켰다.
    for (const [locale, home] of [['en', '/'], ['kr', '/kr']] as const) {
      const hrefs = homeContent[locale].footer.columns.flatMap((column) => column.links.map((link) => link.href));
      expect(hrefs.filter((href) => href.startsWith('#'))).toEqual([]);
      for (const id of ['company', 'network', 'solutions']) {
        expect(hrefs).toContain(`${home}#${id}`);
      }
    }
  });

  it('splits home services into three core cards and a secondary group, in both locales (UX brief §4)', () => {
    for (const locale of ['en', 'kr'] as const) {
      const services = homeContent[locale].operating.services;
      expect(services.filter((service) => service.tier === 'core').map((service) => service.key)).toEqual(['fcl', 'lcl', 'air']);
      expect(services.filter((service) => service.tier === 'more').map((service) => service.key)).toEqual(['special', 'incoterms', 'bridgelogis']);
    }
    // Both locales link each card to the same page, in Korean where that page has a Korean twin.
    expect(homeContent.kr.operating.services.map((service) => service.href)).toEqual(homeContent.en.operating.services.map((service) => koreanTwinPath(service.href) ?? service.href));
    const footerServices = (locale: 'en' | 'kr') => homeContent[locale].footer.columns[1].links.map((link) => link.href);
    expect(footerServices('kr')).toEqual(footerServices('en').map((href) => koreanTwinPath(href) ?? href));
  });

  it('opens the hero with the brief’s gateway line and short service tags', () => {
    expect(homeContent.en.hero.subline).toBe('Your Korea Gateway for Ocean & Air Freight.');
    expect(homeContent.kr.hero.subline).toBe('한국을 거점으로 세계를 연결하는 해상·항공 물류 파트너.');
    for (const locale of ['en', 'kr'] as const) {
      expect(homeContent[locale].hero.tags).toHaveLength(4);
      expect(homeContent[locale].hero.tags.join(' ')).toMatch(/FCL · LCL.*WCA · MPL · EAN/);
      // The intro was compressed: one sentence, not the old 40-word paragraph.
      expect(homeContent[locale].hero.lead.split(/[.。]\s/).length).toBe(1);
    }
    expect(homeContent.en.hero.lead.split(/\s+/).length).toBeLessThanOrEqual(25);
  });
});
