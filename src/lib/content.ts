import { privacyPolicyLink, type Locale } from './i18n';

/** Network marks the hero proof strip can show. Rendered by `NetworkBadge`. */
export type NetworkMarkVariant = 'inter-global' | 'mpl' | 'ean';

type Service = {
  title: string;
  body: string;
  href?: string;
};

/** Home service cards. `core` cards carry a photo (src/lib/service-photos.ts); `more` cards carry an icon. */
export type ServiceKey = 'fcl' | 'lcl' | 'air' | 'special' | 'incoterms' | 'bridgelogis';
export type ServiceCard = Service & { key: ServiceKey; tier: 'core' | 'more'; href: string };

/** WCAworld member benefits KSWAYS works through. Copy rules: COPY.md "WCAworld member tools". */
export type WcaMemberTool = {
  key: 'wqs' | 'partnerpay';
  name: string;
  body: string;
};

export type HomeCopy = {
  nav: {
    company: string;
    services: string;
    network: string;
    solutions: string;
    contact: string;
    quote: string;
    langToggle: string;
    menuLabel: string;
    /** Accessible name of the sun/moon button; aria-pressed carries the on/off state. */
    themeToggle: string;
    skipToContent: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    /** One-line positioning under the slogan (UX brief §3). */
    subline: string;
    lead: string;
    /** Short service and network tags under the lead. Plain text, not links. */
    tags: string[];
    primaryCta: string;
    secondaryCta: string;
    /**
     * `marks` 가 있으면 값 텍스트 대신 공식 네트워크 마크를 순서대로 같은 높이로 그린다.
     * 각 마크의 대체 텍스트는 `marks[].label`, `value` 는 셀 전체의 요약이다.
     */
    proof: Array<{ label: string; value: string; marks?: Array<{ variant: NetworkMarkVariant; label: string }> }>;
  };
  company: {
    /** Shown beside the trust strip; the anchor `#company` stays for the nav and footer links. */
    headline: string;
    body: string;
  };
  operating: {
    headline: string;
    body: string;
    moreHeading: string;
    photoCredits: string;
    services: ServiceCard[];
  };
  network: {
    headline: string;
    body: string;
    points: string[];
    tools: { heading: string; items: WcaMemberTool[] };
  };
  solutions: {
    headline: string;
    body: string;
    steps: Service[];
  };
  contact: {
    headline: string;
    body: string;
    email: string;
    phone: string;
    fax: string;
    quote: string;
    partner: string;
    schedule: string;
  };
  footer: {
    tagline: string;
    companyName: string;
    businessRegistration: string;
    /** Seoul office, one entry per printed line (Korean wording owner confirmed 2026-12-26). */
    address: string[];
    /** Busan branch (owner confirmed 2026-12-25; postal code and Korean wording 2026-12-26). */
    branch: { label: string; lines: string[] };
    email: string;
    phone: string;
    fax: string;
    credentials: Array<{ label: string; value: string }>;
    /** Accessible names of the footer network marks, in the page language. */
    marks: { wcaWorld: string; mpl: string; ean: string };
    columns: Array<{ title: string; links: Array<{ label: string; href: string }> }>;
    legal: string;
    /** Privacy policy in the page language. Drawn apart from the other links (guideline Article 20). */
    privacy: { label: string; href: string };
  };
};

export type FooterCopy = HomeCopy['footer'];

export const homeContent: Record<Locale, HomeCopy> = {
  en: {
    nav: {
      company: 'Company',
      services: 'Services',
      network: 'Network',
      solutions: 'Solutions',
      contact: 'Contact sales',
      quote: 'Get a Quote',
      langToggle: 'KR',
      menuLabel: 'Menu',
      themeToggle: 'Dark mode',
      skipToContent: 'Skip to content',
    },
    hero: {
      eyebrow: 'Global ocean and air logistics. WCA, MPL and EAN member.',
      headline: 'The smart way to global logistics',
      subline: 'Your Korea Gateway for Ocean & Air Freight.',
      lead: 'A trusted global forwarding company in Korea for global freight forwarders, working with WCA, MarcoPoloLine Group (MPL) and EAN Networks partners on global routes.',
      tags: ['FCL · LCL', 'Air Freight', 'Special Cargo', 'WCA · MPL · EAN member'],
      primaryCta: 'Get a Quote',
      secondaryCta: 'Explore Partner Network',
      proof: [
        {
          label: 'Global networks',
          value: 'WCA Inter Global, MPL and EAN member',
          marks: [
            { variant: 'inter-global', label: 'WCA Inter Global member' },
            { variant: 'mpl', label: 'MarcoPoloLine Group (MPL) member' },
            { variant: 'ean', label: 'EAN Networks member' },
          ],
        },
        { label: 'Core services', value: 'Ocean · Air' },
        { label: 'Industry Experience', value: '30+ years' },
      ],
    },
    company: {
      headline: 'A global logistics company built for ocean and air freight execution.',
      body: 'KSWAYS CO.,LTD. combines 30+ years of industry experience across airline cargo, express logistics, shipping line operations, and global forwarding with WCA, MPL and EAN partner access across global trade lanes.',
    },
    operating: {
      headline: 'Ocean-led freight solutions with fast air cargo support.',
      body: 'KSWAYS supports ocean freight, air freight, special cargo review, and cross-border flows with a clean operating rhythm: understand the shipment, select the route, coordinate the handoff, and keep partners informed.',
      moreHeading: 'More from Korea',
      photoCredits: 'Photos',
      services: [
        { key: 'fcl', tier: 'core', title: 'FCL Ocean Freight', body: 'Full-container bookings from Korea with carrier coordination, loading review, and partner handoff.', href: '/services/ocean-freight-korea' },
        { key: 'lcl', tier: 'core', title: 'LCL Ocean Freight', body: 'Shared-container sea freight for smaller shipments, with cargo details reviewed before booking and a clear handoff to the destination partner.', href: '/services/ocean-freight-korea' },
        { key: 'air', tier: 'core', title: 'Air Freight', body: 'Urgent, high-value, and time-sensitive cargo routing with clear quote requirements and milestone follow-up.', href: '/services/air-freight-korea' },
        { key: 'special', tier: 'more', title: 'Special Cargo', body: 'Case-by-case review for DG, perishables, oversized cargo, high-value goods, and project constraints.', href: '/services/special-cargo-korea' },
        { key: 'incoterms', tier: 'more', title: 'Incoterms & Pickup', body: 'EXW, FCA, FOB, CIF, DAP, or DDP: we confirm where cost and risk change hands, then plan pickup, stuffing, and handoff in Korea.', href: '/services/incoterms-korea' },
        { key: 'bridgelogis', tier: 'more', title: 'BridgeLogis', body: 'Express courier for documents, samples, and small parcels — booked and coordinated digitally, with clear handoff from pickup to delivery.', href: 'https://bridgelogis.com' },
      ],
    },
    network: {
      headline: 'Partner networks behind every Korea-origin shipment.',
      body: 'KSWAYS is a member of WCA, the MarcoPoloLine Group (MPL) and EAN Networks. From its Korea base on global routes, it works with partner forwarders across these networks on ocean and air cargo, with practical routing, responsive updates, and partner-safe handoff control.',
      points: ['WCA Inter Global member', 'MPL member', 'EAN Global · Critical · Exclusive member', 'Korea gateway · Global routes', 'Ocean · Air cargo coordination'],
      tools: {
        heading: 'Work with us through WCAworld',
        items: [
          { key: 'wqs', name: 'WCAworld Quotation System', body: 'Send RFQs to KSWAYS through WCAworld’s member-only quotation platform.' },
          { key: 'partnerpay', name: 'WCAworld PartnerPay', body: 'Settle shipments with KSWAYS through WCAworld’s member-to-member payment system.' },
        ],
      },
    },
    solutions: {
      headline: 'A clearer path for every enquiry.',
      body: 'From the first request to final delivery, KSWAYS keeps the process focused on the facts that matter: cargo readiness, route feasibility, cost, risk, timing, and handoff responsibility.',
      steps: [
        { title: '01 · Review', body: 'Cargo details, Incoterms, pickup conditions, dimensions, weight, commodity sensitivity, and deadline.' },
        { title: '02 · Route', body: 'Mode selection, carrier options, partner coordination, customs needs, and practical alternatives.' },
        { title: '03 · Execute', body: 'Booking, documentation, milestone updates, exception handling, and delivery handoff.' },
      ],
    },
    contact: {
      headline: 'Ready to move smarter?',
      body: 'Start with the right path: global freight forwarders can send structured cargo details, introduce partner lanes, or request a Google Meet / Cal.com consultation through info@ksways.co for a clear first review.',
      email: 'info@ksways.co',
      phone: 'Tel. +82 2 6961 5778',
      fax: 'Fax +82 2 6961 5765',
      quote: 'Get a Quote',
      partner: 'Become a partner',
      schedule: 'Schedule consultation',
    },
    footer: {
      tagline: 'A trusted global ocean and air logistics / global forwarding company for global freight forwarders: Korea’s strategic gateway to global routes, ocean-led execution, WCA, MPL and EAN partner cooperation, and 30+ years of airline, shipping line, and global forwarding experience.',
      companyName: 'KSWAYS CO.,LTD.',
      businessRegistration: 'Business Registration No. 196-81-01177',
      address: ['RM 909, Gangseo IT Valley, 82, Hwagok-ro 68-gil, Gangseo-gu', 'Seoul 07566, Republic of Korea'],
      branch: { label: 'Busan Branch', lines: ['#1606, A-dong, 97, Centum jungang-ro, Haeundae-gu', 'Busan 48058, Republic of Korea'] },
      email: 'info@ksways.co',
      phone: 'Tel. +82 2 6961 5778',
      fax: 'Fax +82 2 6961 5765',
      credentials: [
        { label: 'WCA · MPL · EAN Member', value: 'Global partner networks' },
        { label: 'Ocean strength', value: 'FCL · LCL execution' },
        { label: 'Industry Experience', value: 'Airline cargo · Express logistics · Shipping lines' },
      ],
      marks: { wcaWorld: 'WCAworld member', mpl: 'MarcoPoloLine Group (MPL) member', ean: 'EAN Networks member' },
      columns: [
        {
          title: 'Company',
          links: [
            { label: 'About KSWAYS', href: '/#company' },
            { label: 'Partner network', href: '/#network' },
            { label: 'How we work', href: '/#solutions' },
          ],
        },
        {
          title: 'Services',
          links: [
            { label: 'Ocean Freight', href: '/services/ocean-freight-korea' },
            { label: 'Air Freight', href: '/services/air-freight-korea' },
            { label: 'Special Cargo Korea', href: '/services/special-cargo-korea' },
            { label: 'Incoterms from Korea', href: '/services/incoterms-korea' },
            { label: 'EXW Pickup Korea', href: '/services/exw-pickup-korea' },
            { label: 'BridgeLogis', href: 'https://bridgelogis.com' },
          ],
        },
        {
          title: 'Contact',
          links: [
            { label: 'Get a Quote', href: '/quote' },
            { label: 'info@ksways.co', href: 'mailto:info@ksways.co' },
          ],
        },
      ],
      legal: 'Global ocean freight, air freight, and WCA, MPL and EAN partner cooperation.',
      privacy: privacyPolicyLink.en,
    },
  },
  kr: {
    nav: {
      company: '회사',
      services: '서비스',
      network: '네트워크',
      solutions: '솔루션',
      contact: '상담 문의',
      quote: '견적 문의',
      langToggle: 'EN',
      menuLabel: '메뉴',
      themeToggle: '다크 모드',
      skipToContent: '본문으로 건너뛰기',
    },
    hero: {
      eyebrow: '글로벌 해상·항공 물류. WCA·MPL·EAN 네트워크 회원사.',
      headline: '글로벌 물류를 위한 스마트한 길',
      subline: '한국을 거점으로 세계를 연결하는 해상·항공 물류 파트너.',
      lead: 'WCA·MarcoPoloLine Group(MPL)·EAN Networks 회원사로서 글로벌 포워더와 함께 해상·항공·특수 화물을 조율합니다.',
      tags: ['FCL · LCL', '항공 운송', '특수 화물', 'WCA · MPL · EAN 회원사'],
      primaryCta: '견적 문의',
      secondaryCta: '파트너 네트워크 보기',
      proof: [
        {
          label: '글로벌 네트워크',
          value: 'WCA Inter Global·MPL·EAN 회원사',
          marks: [
            { variant: 'inter-global', label: 'WCA Inter Global 회원사' },
            { variant: 'mpl', label: 'MarcoPoloLine Group(MPL) 회원사' },
            { variant: 'ean', label: 'EAN Networks 회원사' },
          ],
        },
        { label: '핵심 서비스', value: '해상 · 항공' },
        { label: '업계 경력', value: '30년 이상' },
      ],
    },
    company: {
      headline: '해상과 항공 운송 실행력을 갖춘 글로벌 물류회사.',
      body: 'KSWAYS CO.,LTD.는 항공화물, 특송 물류, 해운사 운영, 글로벌 포워딩 전반에서 축적한 30년 이상의 업계 경력과 WCA·MPL·EAN 기반의 글로벌 파트너 접근성을 결합합니다.',
    },
    operating: {
      headline: '해상을 중심으로 긴급 항공까지 연결하는 운송 솔루션.',
      body: 'KSWAYS는 해상 운송, 항공 운송, 특수화물 검토, 크로스보더 화물 흐름을 지원하며, 화물 이해·라우트 선정·인계 조율·파트너 커뮤니케이션을 일관된 리듬으로 관리합니다.',
      moreHeading: '그 밖의 서비스',
      photoCredits: '사진',
      services: [
        { key: 'fcl', tier: 'core', title: 'FCL 해상 운송', body: '한국발 컨테이너 단위 화물의 부킹, 운송사 조율, 적입 검토, 파트너 인계.', href: '/kr/services/ocean-freight-korea' },
        { key: 'lcl', tier: 'core', title: 'LCL 해상 운송', body: '컨테이너 한 대에 못 미치는 소량 화물의 해상 운송. 부킹 전에 화물 정보를 검토하고 도착지 파트너에게 명확히 인계합니다.', href: '/kr/services/ocean-freight-korea' },
        { key: 'air', tier: 'core', title: '항공 운송', body: '긴급·고가·시간 민감 화물을 위한 라우팅, 견적 필수정보 확인, 마일스톤 후속관리.', href: '/kr/services/air-freight-korea' },
        { key: 'special', tier: 'more', title: '특수 화물', body: 'DG, 신선화물, 오버사이즈, 고가화물, 프로젝트 제약조건을 케이스별로 검토합니다.', href: '/services/special-cargo-korea' },
        { key: 'incoterms', tier: 'more', title: '인코텀즈·픽업', body: 'EXW·FCA·FOB·CIF·DAP·DDP 등 어떤 조건이든 비용과 위험이 넘어가는 지점을 먼저 확인하고, 픽업·적입·인계를 계획합니다.', href: '/services/incoterms-korea' },
        { key: 'bridgelogis', tier: 'more', title: 'BridgeLogis', body: '서류·샘플·소형 화물을 위한 특송 서비스 — 디지털로 접수·조율하고, 픽업부터 배송까지 명확하게 인계합니다.', href: 'https://bridgelogis.com' },
      ],
    },
    network: {
      headline: '한국발 화물을 잇는 글로벌 파트너 네트워크.',
      body: 'KSWAYS는 WCA, MarcoPoloLine Group(MPL), EAN Networks 회원사입니다. 한국을 거점으로 세 네트워크의 파트너 포워더와 함께 글로벌 노선으로 해상·항공 화물을 운송하며, 실질적인 라우팅, 빠른 커뮤니케이션, 책임 있는 화물 인계를 제공합니다.',
      points: ['WCA Inter Global 회원사', 'MPL 회원사', 'EAN Global·Critical·Exclusive 회원사', '한국 거점 · 글로벌 노선', '해상·항공 화물 조율'],
      tools: {
        heading: 'WCAworld 회원 도구로 협업하기',
        items: [
          { key: 'wqs', name: 'WCAworld Quotation System', body: 'WCAworld 회원 전용 견적 플랫폼으로 KSWAYS에 RFQ를 보내실 수 있습니다.' },
          { key: 'partnerpay', name: 'WCAworld PartnerPay', body: 'WCAworld 회원 간 결제 시스템으로 KSWAYS와 운송 정산을 처리합니다.' },
        ],
      },
    },
    solutions: {
      headline: '모든 문의에 더 명확한 다음 경로를 제시합니다.',
      body: '첫 문의부터 최종 배송까지, KSWAYS는 화물 준비 상태, 라우트 가능성, 비용, 리스크, 일정, 인계 책임이라는 핵심 사실에 집중합니다.',
      steps: [
        { title: '01 · 검토', body: '화물 정보, Incoterms, 픽업 조건, 치수, 중량, 품목 민감도, 마감 일정을 확인합니다.' },
        { title: '02 · 라우팅', body: '운송 모드, 운송사 옵션, 파트너 조율, 통관 필요사항, 현실적인 대안을 검토합니다.' },
        { title: '03 · 실행', body: '부킹, 서류, 진행 상황 업데이트, 예외 상황 대응, 배송 인계까지 관리합니다.' },
      ],
    },
    contact: {
      headline: '더 스마트하게 이동할 준비가 되셨나요?',
      body: '견적, 파트너십, 상담 일정을 목적별로 남겨 주세요. info@ksways.co 그룹 이메일을 통해 화물 정보, 파트너사 프로필, Google Meet / Cal.com 미팅 요청을 명확하게 접수합니다.',
      email: 'info@ksways.co',
      phone: 'Tel. +82 2 6961 5778',
      fax: 'Fax +82 2 6961 5765',
      quote: '견적 문의하기',
      partner: '파트너 문의하기',
      schedule: '상담 일정 잡기',
    },
    footer: {
      tagline: 'KSWAYS는 한국을 거점으로 글로벌 노선을 잇는 실행력, 해운 중심 강점, WCA·MPL·EAN 기반 파트너 협력, 30년 이상 항공사·해운사·글로벌 포워딩 경험을 갖춘 글로벌 해상·항공 물류회사입니다.',
      companyName: 'KSWAYS CO.,LTD.',
      businessRegistration: '사업자등록번호 196-81-01177',
      address: ['(07566) 서울특별시 강서구 화곡로68길 82, 강서IT밸리 909호'],
      branch: { label: '부산지점', lines: ['(48058) 부산광역시 해운대구 센텀중앙로 97 (재송동, 센텀스카이비즈) A동1606호'] },
      email: 'info@ksways.co',
      phone: 'Tel. +82 2 6961 5778',
      fax: 'Fax +82 2 6961 5765',
      credentials: [
        { label: 'WCA·MPL·EAN 회원사', value: '글로벌 파트너 네트워크' },
        { label: '해운 강점', value: 'FCL · LCL 실행' },
        { label: '업계 경력', value: '항공화물 · 특송 물류 · 해운사 운영' },
      ],
      marks: { wcaWorld: 'WCAworld 회원사', mpl: 'MarcoPoloLine Group(MPL) 회원사', ean: 'EAN Networks 회원사' },
      columns: [
        {
          title: '회사',
          links: [
            { label: 'KSWAYS 소개', href: '/kr#company' },
            { label: '파트너 네트워크', href: '/kr#network' },
            { label: '업무 방식', href: '/kr#solutions' },
          ],
        },
        {
          title: '서비스',
          links: [
            { label: '해상 운송', href: '/kr/services/ocean-freight-korea' },
            { label: '항공 운송', href: '/kr/services/air-freight-korea' },
            { label: '특수 화물', href: '/services/special-cargo-korea' },
            { label: '인코텀즈별 수출', href: '/services/incoterms-korea' },
            { label: '한국 EXW 픽업', href: '/services/exw-pickup-korea' },
            { label: 'BridgeLogis', href: 'https://bridgelogis.com' },
          ],
        },
        {
          title: '문의',
          links: [
            { label: '견적 문의', href: '/kr/quote' },
            { label: 'info@ksways.co', href: 'mailto:info@ksways.co' },
          ],
        },
      ],
      legal: '글로벌 해상 운송, 항공 운송, WCA·MPL·EAN 파트너 협력을 지원합니다.',
      privacy: privacyPolicyLink.kr,
    },
  },
};
