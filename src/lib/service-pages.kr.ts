import type { Metadata } from 'next';
import { koreanTwinPath, twinLanguages } from './i18n';
import { brandName, shareImage, siteUrl, type FaqItem } from './seo';

/** One step of the export job and who does what in it. */
export type ResponsibilityStep = {
  step: string;
  shipper: string;
  ksways: string;
};

/**
 * A Korean service page is written for Korean exporters. It is not a translation of the English page
 * with the same slug, which speaks to overseas buyers and forwarders. Copy rules: COPY.md §7.2a.
 */
export type KoreanServicePageData = {
  slug: string;
  /** Date (YYYY-MM-DD) of the last real change to the visible copy; the sitemap uses it as lastmod. */
  contentUpdated: string;
  meta: Metadata;
  /** Breadcrumb label and the name in the structured data. */
  name: string;
  title: string;
  lead: string;
  responsibility: { title: string; body: string; steps: ResponsibilityStep[]; note: string };
  comparison: { title: string; body: string; columns: string[]; rows: string[][] };
  scope: { title: string; items: Array<{ title: string; body: string; condition: string }> };
  incoterms: { title: string; body: string; groups: Array<{ codes: string[]; title: string; body: string }>; linkLabel: string; href: string };
  checklist: { title: string; items: string[] };
  faqTitle: string;
  faqs: FaqItem[];
};

const oceanEnglishPath = '/services/ocean-freight-korea';
const oceanPath = koreanTwinPath(oceanEnglishPath)!;
const oceanTitle = '해상 수출 운송 — FCL·LCL 포워딩 | KSWAYS';
const oceanDescription = 'FCL·LCL 부킹, 공장 픽업, 컨테이너 적입, 통관 조율, 해외 문전 배송(법인 수하인)까지. 수출 화주가 할 일과 KSWAYS가 할 일을 단계별로 안내합니다.';

/** One sentence for the scope section and the FAQ, so the two can never say different things. */
const cargoInsuranceOffer = '적하보험 가입을 안내하고 연결해 드립니다.';

export const koreanServicePages: KoreanServicePageData[] = [
  {
    slug: 'ocean-freight-korea',
    contentUpdated: '2026-12-26',
    meta: {
      title: oceanTitle,
      description: oceanDescription,
      alternates: { canonical: oceanPath, languages: twinLanguages(oceanEnglishPath) },
      openGraph: { title: oceanTitle, description: oceanDescription, url: `${siteUrl}${oceanPath}`, siteName: brandName, locale: 'ko_KR', type: 'website', images: [shareImage] },
      twitter: { card: 'summary_large_image', title: oceanTitle, description: oceanDescription, images: [shareImage] },
    },
    name: '해상 수출 운송',
    // No-break spaces keep "해외 문전까지" and "해상 수출을" whole when the headline wraps on a phone.
    title: '공장 출고부터 해외\u00a0문전까지, 해상\u00a0수출을 맡기세요.',
    lead: 'FCL·LCL 부킹, 내륙 운송과 적입, 통관 조율, 도착지 배송까지 KSWAYS가 수출 담당자와 일을 나눠 맡습니다.',
    responsibility: {
      title: '화주가 할 일과 KSWAYS가 할 일',
      body: '공장에서 해외 문전까지 맡기실 때의 기본 분담입니다. 어디까지 맡기실지는 견적 단계에서 함께 정합니다.',
      steps: [
        { step: '견적', shipper: '품목, 치수, 중량, 인코텀즈 전달', ksways: 'FCL·LCL 검토, 견적' },
        { step: '부킹', shipper: '출고 가능일 확정', ksways: '선사 부킹, 서류 마감일 안내' },
        { step: '픽업·적입', shipper: '포장, 출고 준비', ksways: '내륙 운송, 적입·고정 수배' },
        { step: '수출 통관', shipper: '인보이스, 패킹리스트 준비', ksways: '거래 관세사와 조율하거나 협력 관세사 연결' },
        { step: '선적·도착', shipper: 'B/L 내용 확인', ksways: '선적 서류, 진행 안내, 현지 파트너와 문전 배송 조율' },
      ],
      note: '실제 분담은 인코텀즈와 현장 여건에 따라 달라집니다. 해외 문전 배송은 수하인이 법인인 화물만 맡습니다.',
    },
    comparison: {
      title: 'FCL과 LCL, 무엇으로 고를까',
      body: '물량만으로 정하지 않습니다. 출고 일정과 화물 특성까지 함께 보고 고릅니다.',
      columns: ['기준', 'FCL (컨테이너 단독)', 'LCL (혼적)'],
      rows: [
        ['물량', '컨테이너 한 대를 채울 만한 물량일 때', '한 대를 채우지 못하는 소량일 때'],
        ['일정', '적입 날짜를 출고 일정과 터미널 반입 마감에 맞춰 잡습니다.', 'CFS 반입 마감에 맞춥니다. 도착지에서 화물을 나누는 작업이 있어 여유가 필요합니다.'],
        ['화물 특성', '무겁거나 파손, 오염, 냄새가 걱정되어 다른 화물과 섞기 어려울 때', '포장이 단단하고 지게차로 다룰 수 있을 때. 위험물과 규격이 큰 화물은 혼적할 수 있는지 먼저 확인합니다.'],
      ],
    },
    scope: {
      title: '맡기실 일과 확인할 조건',
      items: [
        { title: '공장 픽업·내륙 운송', body: '공장이나 창고에서 항만 또는 CFS까지 차량을 수배합니다.', condition: '상차 장비와 차량 진입 여부를 먼저 확인합니다.' },
        { title: '컨테이너 적입·고정', body: '적입 작업과 화물 고정(쇼링·래싱)을 수배합니다.', condition: '작업 방법과 비용은 치수, 중량, 포장 상태에 따라 달라집니다.' },
        { title: '적하보험', body: cargoInsuranceOffer, condition: '담보 범위와 보험료는 보험사가 정한 조건을 따릅니다.' },
        { title: '해외 문전 배송', body: '도착항에서 수하인 문전까지의 배송을 현지 파트너와 조율합니다.', condition: '수하인이 법인인 화물만 맡습니다. 개인에게 가는 화물은 취급하지 않습니다.' },
      ],
    },
    incoterms: {
      title: '인코텀즈에 따라 견적\u00a0범위가 달라집니다',
      body: '어떤 조건을 쓸지는 바이어와의 계약에서 정합니다. KSWAYS는 정해진 조건에 맞춰 견적 범위를 정합니다. 아래는 Incoterms® 2020 기준입니다.',
      groups: [
        { codes: ['EXW', 'FCA', 'FAS', 'FOB'], title: '바이어가 본선 운송을 계약', body: '수출자 견적에는 약속한 인도 장소까지의 국내 구간만 들어갑니다. EXW는 픽업부터 바이어 부담이라, 바이어가 KSWAYS를 지정하면 바이어에게 견적합니다.' },
        { codes: ['CPT', 'CIP', 'CFR', 'CIF'], title: '수출자가 도착지까지 운임을 부담', body: '견적에 본선 운송이 들어갑니다. CIP와 CIF는 수출자가 적하보험도 들어야 합니다. 운임은 도착지까지 내지만 위험은 그보다 먼저 바이어에게 넘어갑니다.' },
        { codes: ['DAP', 'DPU', 'DDP'], title: '수출자가 도착지까지 비용과 위험을 부담', body: '견적에 도착지 구간까지 들어갑니다. DPU는 하차까지, DDP는 수입 통관과 관세까지 수출자 몫입니다. DDP는 도착지 파트너와 건별로 검토합니다.' },
      ],
      linkLabel: '인코텀즈 11개 규칙 자세히 보기',
      href: '/services/incoterms-korea',
    },
    checklist: {
      title: '견적에 필요한 정보',
      items: ['화물명, HS Code(아는 경우)', '포장 종류와 수량', '포장별 치수', '총중량', '출고지 주소와 상차 조건', '도착항 또는 배송지', '인코텀즈', '출고 가능일'],
    },
    faqTitle: '수출 담당자가 자주 묻는 질문',
    faqs: [
      { question: '거래하는 관세사가 있는데 그대로 이용할 수 있나요?', answer: '네. 수출 신고는 거래 관세사에게 그대로 맡기시면 됩니다. KSWAYS는 부킹 일정과 선적 서류를 관세사와 조율합니다. 거래 관세사가 없으면 협력 관세사를 연결해 드립니다.' },
      { question: '컨테이너 한 대를 채우지 못하는 화물도 보낼 수 있나요?', answer: '네. LCL로 보낼 수 있습니다. 치수, 중량, 화물 특성을 보고 LCL과 FCL 중 어느 쪽이 맞는지 함께 검토합니다.' },
      { question: '적하보험도 함께 준비할 수 있나요?', answer: `${cargoInsuranceOffer} 담보 범위와 보험료는 보험사가 정한 조건을 따릅니다. CIP나 CIF 조건이면 수출자가 보험을 들어야 하므로 견적을 요청할 때 알려 주세요.` },
      { question: '공장에 지게차나 도크가 없어도 적입할 수 있나요?', answer: '현장 여건에 따라 다릅니다. 장비를 따로 수배하거나, 화물을 다른 작업장으로 옮겨 적입하는 방법을 검토합니다. 현장 사진과 화물 치수, 중량을 보내 주시면 확인이 빠릅니다.' },
      { question: '해외에 있는 개인에게도 배송해 주나요?', answer: '아니요. 해외 문전 배송은 수하인이 법인인 화물만 맡습니다.' },
    ],
  },
];

export function getKoreanServicePage(slug: string): KoreanServicePageData | undefined {
  return koreanServicePages.find((page) => page.slug === slug);
}

export function koreanServicePagePath(slug: string): string {
  return `/kr/services/${slug}`;
}
