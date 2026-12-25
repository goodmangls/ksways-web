import type { Metadata } from 'next';
import type { Locale } from './i18n';

export const siteUrl = 'https://ksways.co';
// Registered legal entity and business registration number (사업자등록번호), as supplied
// by KS WAYS on 2026-11-01. `brandName` stays the public-facing name.
export const companyName = 'KSWAYS CO.,LTD.';
export const businessRegistrationNumber = '196-81-01177';

/** Date the company was incorporated (owner confirmed 2026-12-25). Company age, not industry experience. */
export const foundingDate = '2018-03-19';
export const brandName = 'KS WAYS';
/**
 * Short company name for structured data only (owner decision 2026-12-24): the Organization is named
 * by its registered entity, `KSWAYS CO.,LTD.`, with `KSWAYS` as the short form. Visible copy keeps
 * the brand spelling `KS WAYS`, which stays in alternateName so the two can be matched.
 */
export const companyShortName = 'KSWAYS';
export const contactEmail = 'info@ksways.co';
export const contactTelephone = '+82 2 6961 5778';
export const contactFax = '+82 2 6961 5765';

// Cal.com consultation booking page, set per environment via NEXT_PUBLIC_KSWAYS_BOOKING_URL.
// When it is unset, the schedule CTAs fall back to a prefilled meeting-request email.
// Only https URLs are accepted, so a mistyped value can never become a javascript: link.
// The parsed href is returned, not the raw text: a lenient parse such as "https:/cal.com/x"
// would otherwise reach the page as a relative path on ksways.co.
export function resolveBookingUrl(raw: string | undefined): string | undefined {
  const value = raw?.trim();
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export const bookingUrl = resolveBookingUrl(process.env.NEXT_PUBLIC_KSWAYS_BOOKING_URL);
export const shareImage = {
  url: '/assets/ksways-logo-color.png',
  width: 1200,
  height: 630,
  alt: 'KS WAYS global ocean and air logistics',
};

// (en)/(kr) 루트 레이아웃이 공유하는 기본 메타데이터. 페이지별 metadata 가 덮어쓴다.
export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'KS WAYS — The Smart Way to Global Logistics',
  description:
    'KS WAYS is a global ocean and air logistics company with sea freight strength and WCA and MPL member network cooperation.',
  alternates: {
    canonical: '/',
    languages: {
      en: '/',
      'ko-KR': '/kr',
      'x-default': '/',
    },
  },
  openGraph: {
    title: 'KS WAYS — The Smart Way to Global Logistics',
    description: 'Global ocean and air logistics with sea freight strength and WCA and MPL member network cooperation.',
    url: siteUrl,
    siteName: brandName,
    type: 'website',
  },
};

export const homeSeo: Record<Locale, Metadata> = {
  en: {
    title: 'KS WAYS — Global Ocean & Air Logistics Company',
    description: 'KS WAYS is a trusted global forwarding company for global freight forwarders and a WCA and MarcoPoloLine Group (MPL) member, operating as a Korea gateway to global routes with ocean-led execution and 30+ years of industry experience across airline cargo, express logistics, shipping line operations, and global forwarding.',
    alternates: {
      canonical: '/',
      languages: {
        en: '/',
        'ko-KR': '/kr',
        'x-default': '/',
      },
    },
    openGraph: {
      title: 'KS WAYS — Global Ocean & Air Logistics Company',
      description: 'Korea-based ocean and air logistics for global freight forwarders, connecting Korea to global lanes as a WCA and MPL member.',
      url: siteUrl,
      siteName: brandName,
      type: 'website',
      locale: 'en_US',
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'KS WAYS — Global Ocean & Air Logistics Company',
      description: 'Korea-based ocean and air logistics for global freight forwarders, connecting Korea to global lanes as a WCA and MPL member.',
      images: [shareImage],
    },
  },
  kr: {
    title: 'KS WAYS — 글로벌 해상·항공 물류회사',
    description: 'KS WAYS는 WCA·MarcoPoloLine Group(MPL) 회원사이자 한국을 거점으로 글로벌 노선을 연결하는 해상·항공 물류회사로, 항공화물·특송 물류·해운사 운영·글로벌 포워딩 전반의 30년 이상의 업계 경력을 기반으로 합니다.',
    alternates: {
      canonical: '/kr',
      languages: {
        en: '/',
        'ko-KR': '/kr',
        'x-default': '/',
      },
    },
    openGraph: {
      title: 'KS WAYS — 글로벌 해상·항공 물류회사',
      description: '한국 거점에서 글로벌 화물을 연결하는 WCA·MPL 회원 해상·항공 물류회사, 30년 이상 항공사·해운사·글로벌 포워딩 경험.',
      url: `${siteUrl}/kr`,
      siteName: brandName,
      type: 'website',
      locale: 'ko_KR',
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'KS WAYS — 글로벌 해상·항공 물류회사',
      description: '한국 거점에서 글로벌 화물을 연결하는 WCA·MPL 회원 해상·항공 물류회사, 30년 이상 항공사·해운사·글로벌 포워딩 경험.',
      images: [shareImage],
    },
  },
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const homeFaqs: Record<Locale, FaqItem[]> = {
  en: [
    {
      question: 'What does KS WAYS do?',
      answer: 'KS WAYS is a trusted global forwarding company for global freight forwarders, operating as a Korea gateway to global routes with ocean-led execution and 30+ years of industry experience across airline cargo, express logistics, shipping line operations, and global forwarding.',
    },
    {
      question: 'Is KS WAYS a WCA member logistics company?',
      answer: 'Yes. KS WAYS is a member of WCA and of the MarcoPoloLine Group (MPL), and works with global logistics partners for ocean freight, air freight, and practical shipment coordination.',
    },
    {
      question: 'Can KS WAYS handle EXW pickup in Korea?',
      answer: 'KS WAYS can review EXW pickup requirements in Korea, including shipper location, cargo dimensions, loading conditions, vehicle access, stuffing requirements, and local handling needs. Final feasibility depends on the cargo and pickup site conditions.',
    },
    {
      question: 'Which Incoterms does KS WAYS handle from Korea?',
      answer: 'KS WAYS can review Korea-origin shipments under all eleven Incoterms® 2020 rules: EXW, FCA, FAS, FOB, CPT, CIP, CFR, CIF, DAP, DPU, and DDP. Overseas buyers can nominate KS WAYS under EXW, FCA, or FOB; Korean exporters can book with KS WAYS under C and D rules. DDP is reviewed case by case with destination partners.',
    },
    {
      question: 'What information is needed for a freight quote?',
      answer: 'A freight quote usually requires origin, destination, Incoterms, cargo description, dimensions, gross weight, package count, cargo ready date, service mode, pickup conditions, and any special handling requirements.',
    },
    {
      question: 'How can I contact KS WAYS?',
      answer: `For quotation or partnership enquiries, contact KS WAYS through the official group email: ${contactEmail}, call Tel. ${contactTelephone}, or use Fax ${contactFax}.`,
    },
  ],
  kr: [
    {
      question: 'KS WAYS는 어떤 회사인가요?',
      answer: 'KS WAYS는 한국을 거점으로 글로벌 노선을 연결하는 해상·항공 물류회사입니다. 항공화물, 특송 물류, 해운사 운영, 글로벌 포워딩 전반에서 축적한 30년 이상의 업계 경력을 기반으로 합니다.',
    },
    {
      question: 'KS WAYS는 WCA 회원 물류회사인가요?',
      answer: '네. KS WAYS는 WCA와 MarcoPoloLine Group(MPL) 회원사로서 해상 운송, 항공 운송, 실무 중심의 국제 화물 조율을 지원합니다.',
    },
    {
      question: 'KS WAYS는 한국 EXW 픽업을 지원하나요?',
      answer: 'KS WAYS는 한국 내 EXW 픽업 조건을 검토할 수 있습니다. 화주 위치, 화물 규격, 상차 조건, 차량 접근성, 적입 필요 여부, 현장 핸들링 조건에 따라 가능 여부와 방식이 달라집니다.',
    },
    {
      question: 'KS WAYS는 어떤 인코텀즈 조건으로 수출을 지원하나요?',
      answer: 'KS WAYS는 Incoterms® 2020 규칙 11개 전부(EXW, FCA, FAS, FOB, CPT, CIP, CFR, CIF, DAP, DPU, DDP)로 한국발 화물을 검토할 수 있습니다. EXW·FCA·FOB는 해외 바이어나 포워더가 KS WAYS를 지정하고, C·D 조건은 한국 수출자가 KS WAYS에 운송을 맡깁니다. DDP는 목적지 파트너와 함께 건별로 검토합니다.',
    },
    {
      question: '운임 견적에는 어떤 정보가 필요한가요?',
      answer: '운임 견적에는 출발지, 도착지, Incoterms, 화물명, 규격, 총중량, 포장 수량, 화물 준비일, 운송 모드, 픽업 조건, 특수 취급 필요 여부가 필요합니다.',
    },
    {
      question: 'KS WAYS에 어떻게 문의할 수 있나요?',
      answer: `견적 또는 파트너십 문의는 공식 그룹 이메일 ${contactEmail}, 대표 전화 Tel. ${contactTelephone}, Fax ${contactFax}로 연락해 주시면 됩니다.`,
    },
  ],
};

/** One node id for the company, shared by the en and kr home pages and referenced from every other page. */
export const organizationId = `${siteUrl}/#organization`;

/** Registered office as shown in the site footer. Only verified addresses go here. */
export const registeredOffice = {
  '@type': 'PostalAddress',
  streetAddress: 'RM 909, Gangseo IT Valley, 82, Hwagok-ro 68-gil, Gangseo-gu',
  addressLocality: 'Seoul',
  postalCode: '07566',
  addressCountry: 'KR',
} as const;

/** Busan branch as shown in the site footer (owner confirmed 2026-12-25). No postal code until the owner gives one. */
export const busanBranchAddress = {
  '@type': 'PostalAddress',
  streetAddress: '#1606, A-dong, 97, Centum jungang-ro, Haeundae-gu',
  addressLocality: 'Busan',
  addressCountry: 'KR',
} as const;

const organizationLogo = {
  '@type': 'ImageObject',
  url: `${siteUrl}/assets/ksways-logo-color.png`,
  width: 1127,
  height: 407,
} as const;

/**
 * A reference to the Organization node. The full node is only emitted on the home pages, so other
 * pages repeat name and url next to the @id rather than relying on a bare cross-page reference.
 */
export function organizationRef() {
  return { '@type': 'Organization', '@id': organizationId, name: companyName, url: siteUrl } as const;
}

export function organizationJsonLd(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name: companyName,
    legalName: companyName,
    alternateName: [companyShortName, brandName],
    taxID: businessRegistrationNumber,
    foundingDate,
    url: siteUrl,
    logo: organizationLogo,
    image: organizationLogo.url,
    address: registeredOffice,
    department: [{ '@type': 'Organization', name: `${companyName} Busan Branch`, address: busanBranchAddress }],
    email: contactEmail,
    telephone: contactTelephone,
    faxNumber: contactFax,
    // Network memberships stated on the site. sameAs (social or directory profiles) stays out until
    // the owner confirms the URLs.
    memberOf: [
      { '@type': 'Organization', name: 'WCA Inter Global', url: 'https://www.wcaworld.com' },
      { '@type': 'Organization', name: 'MarcoPoloLine Group (MPL)', url: 'https://www.marcopololine.com' },
    ],
    description:
      locale === 'kr'
        ? 'KS WAYS는 한국을 거점으로 글로벌 노선을 연결하는 해상·항공 물류회사로, 항공화물·특송 물류·해운사 운영·글로벌 포워딩 전반의 30년 이상의 업계 경력을 기반으로 합니다.'
        : 'KS WAYS is a trusted global forwarding company for global freight forwarders, operating as a Korea gateway to global routes with ocean-led execution and 30+ years of industry experience across airline cargo, express logistics, shipping line operations, and global forwarding.',
    areaServed: 'Worldwide',
    knowsAbout: [
      'Freight forwarding',
      'Air freight',
      'Ocean freight',
      'Cross-border logistics',
      'EXW pickup',
      'Incoterms 2020 (EXW, FCA, FOB, CIF, DAP, DDP)',
      'Korea logistics',
      'Partner network',
    ],
  };
}

export function faqJsonLd(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function serviceJsonLd({ name, description, url }: { name: string; description: string; url: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    provider: organizationRef(),
    areaServed: 'Worldwide',
    url,
    serviceType: name,
  };
}

/** BreadcrumbList for a detail page. Every item but the last needs a URL, so pages without an index stop at Home. */
export function breadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: item.url })),
  };
}

export function articleJsonLd({ headline, description, url, datePublished, dateModified }: { headline: string; description: string; url: string; datePublished: string; dateModified: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description,
    url,
    mainEntityOfPage: url,
    // No per-guide image yet. The company logo is not a representative article image, so it stays in
    // publisher.logo only and image is left out until each guide has its own picture.
    datePublished,
    dateModified,
    author: organizationRef(),
    publisher: { ...organizationRef(), logo: organizationLogo },
  };
}
