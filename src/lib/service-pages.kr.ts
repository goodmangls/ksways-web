import type { Metadata } from 'next';
import { koreanTwinPath, twinLanguages } from './i18n';
import type { PolicyCell } from './privacy-policy';
import { brandName, shareImage, siteUrl, type FaqItem } from './seo';

/** One step of the export job and who does what in it. */
export type ResponsibilityStep = {
  step: string;
  shipper: string;
  ksways: string;
};

type ComparisonData = { title: string; body: string; columns: string[]; rows: PolicyCell[][] };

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
  /** What decides the schedule. Air only: a reader with a deadline asks this before anything else. */
  schedule?: { title: string; body: string; items: Array<{ title: string; body: string }> };
  responsibility: { title: string; body: string; steps: ResponsibilityStep[]; note: string };
  /** Cargo that needs documents and a carrier's answer before booking. */
  specialCargo?: ComparisonData;
  comparison: ComparisonData;
  scope: { title: string; items: Array<{ title: string; body: string; condition: string }> };
  incoterms: { title: string; body: string; groups: Array<{ codes: string[]; title: string; body: string }>; linkLabel: string; href: string };
  checklist: { title: string; items: string[] };
  faqTitle: string;
  faqs: FaqItem[];
};

const oceanEnglishPath = '/services/ocean-freight-korea';
const oceanPath = koreanTwinPath(oceanEnglishPath)!;
const airEnglishPath = '/services/air-freight-korea';

/** Search, link-preview and hreflang metadata from one title and description, so they cannot drift apart. */
function koreanMeta(englishPath: string, title: string, description: string): Metadata {
  const path = koreanTwinPath(englishPath)!;
  return {
    title,
    description,
    alternates: { canonical: path, languages: twinLanguages(englishPath) },
    openGraph: { title, description, url: `${siteUrl}${path}`, siteName: brandName, locale: 'ko_KR', type: 'website', images: [shareImage] },
    twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  };
}

/** One sentence for the scope section and the FAQ, so the two can never say different things. */
const cargoInsuranceOffer = '적하보험 가입을 안내하고 연결해 드립니다.';

export const koreanServicePages: KoreanServicePageData[] = [
  {
    slug: 'air-freight-korea',
    contentUpdated: '2026-12-26',
    meta: koreanMeta(airEnglishPath, '항공 수출 운송 — 급한 화물 포워딩 | KSWAYS', '납기가 급한 수출 화물의 항공편 확인, 공장 픽업, 항공 포장 수배, 통관 조율, 해외 문전 배송(법인 수하인)까지. 화주가 할 일과 KSWAYS가 할 일을 단계별로 안내합니다.'),
    name: '항공 수출 운송',
    // No-break spaces keep "수출 화물" and "보낼 수 있는" whole when the headline wraps.
    title: '납기가 급한 수출\u00a0화물, 보낼\u00a0수\u00a0있는 항공편부터 확인합니다.',
    lead: '화물 정보와 납기일을 알려 주시면 가능한 일정을 먼저 살펴봅니다. 픽업, 포장, 통관 조율, 도착지 배송은 수출 담당자와 KSWAYS가 나눠 맡습니다.',
    schedule: {
      title: '일정을 정하는 네\u00a0가지',
      body: '비행 시간보다 그 앞뒤 준비에서 일정이 갈립니다. 견적을 요청할 때 납기일과 함께 이 네 가지를 알려 주시면 가능한 항공편을 찾기 쉽습니다.',
      items: [
        { title: '출고 가능일', body: '화물을 차량에 실어 보낼 수 있는 날입니다. 포장을 맡기시면 포장 작업 시간까지 더해 공항 반입 마감에 맞는 항공편을 찾습니다.' },
        { title: '치수와 중량', body: '포장한 뒤의 치수와 중량입니다. 포장 전이면 제품 치수와 중량을 먼저 보내 주세요. 여객기에 실리지 않는 크기면 화물기 운항편을 찾아야 합니다.' },
        { title: '화물 특성', body: '위험물, 배터리, 온도 관리 화물은 항공사 확인이 먼저입니다. 이 확인이 끝나야 부킹할\u00a0수\u00a0있습니다.' },
        { title: '도착지 절차', body: '수입 통관과 현지 배송에 시간이 더 걸려, 공항에 도착하는 날과 문전에 도착하는 날이 다릅니다. 배송지와 함께, 납기일이 공항 도착 기준인지 문전 도착 기준인지 알려 주세요.' },
      ],
    },
    responsibility: {
      title: '화주가 할 일과 KSWAYS가 할 일',
      body: '공장에서 해외 문전까지 맡기실 때의 기본 분담입니다. 도착 공항까지만 맡기셔도 됩니다.',
      steps: [
        { step: '견적', shipper: '품목, 치수, 중량, 출고 가능일, 납기일 전달', ksways: '항공편과 운임중량 검토, 견적' },
        { step: '부킹', shipper: '일정과 견적 조건 확정', ksways: '항공사 부킹, 서류와 반입 마감 안내' },
        { step: '포장·공항 반입', shipper: '출고 준비, 위험물은 분류와 신고서 준비', ksways: '픽업·항공 포장·팔레트 작업 수배, 공항 반입' },
        { step: '수출 통관', shipper: '인보이스, 패킹리스트 준비', ksways: '거래 관세사와 조율하거나 협력 관세사 연결' },
        { step: '출발·도착', shipper: '항공운송장(AWB) 내용 확인', ksways: '운송 서류, 진행 안내, 현지 파트너와 문전 배송 조율' },
      ],
      note: '실제 분담은 인코텀즈와 화물 특성에 따라 달라집니다. 해외 문전 배송은 수하인이 법인인 화물만 맡습니다.',
    },
    scope: {
      title: '맡기실 일과 확인할 조건',
      items: [
        { title: '공장 픽업·공항 반입', body: '공장이나 창고에서 공항 화물터미널까지 차량을 수배합니다.', condition: '상차 장비와 차량 진입 여부, 공항 반입 마감을 먼저 확인합니다.' },
        { title: '항공 포장·팔레트 작업', body: '수출 포장, 라벨, 팔레트 작업을 수배합니다.', condition: '포장이 끝난 뒤의 치수와 중량으로 운임을 계산하므로, 포장 방법은 부킹 전에 정합니다.' },
        { title: '적하보험', body: cargoInsuranceOffer, condition: '담보 범위와 보험료는 보험사가 정한 조건을 따릅니다.' },
        { title: '해외 문전 배송', body: '도착 공항에서 수하인 문전까지의 배송을 현지 파트너와 조율합니다.', condition: '수하인이 법인인 화물만 맡습니다. 개인에게 가는 화물은 취급하지 않습니다.' },
      ],
    },
    specialCargo: {
      title: '부킹 전에 확인할 화물',
      body: '아래 화물은 자료를 받은 뒤 항공사와 도착지에서 받아 주는지 건별로 확인합니다. 확인 결과에 따라 항공으로 보내지 못할 수도 있습니다.',
      columns: ['화물', '보내 주실 자료', '확인하는 내용'],
      rows: [
        ['위험물(DG)', 'MSDS(SDS), UN 번호, 위험물 등급(Class)과 포장 등급(PG), 포장 방법', '항공사가 받아 주는지, 여객기에 실을 수 있는지 확인합니다. 분류와 위험물 신고서는 화주 책임입니다.'],
        ['리튬배터리', 'UN38.3 시험 요약서, 배터리 사양과 충전율(SoC), 포장 형태(단독, 장비와 동봉, 장비 내장)', '포장 형태에 맞는 운송 조건과 라벨을 확인합니다. 배터리가 든 완제품도 미리 알려 주세요.'],
        ['온도 관리 화물', '유지할 온도 범위, 포장 방식, 포장만으로 온도를 유지할 수 있는 시간', '공항 보관 조건과 환적 여부를 봅니다. 드라이아이스를 쓰면 위험물 규정도 함께 확인합니다.'],
        ['고가·대형 화물', '물품 가액, 포장 후 치수와 중량, 도면이나 사진', '실을 수 있는 기종, 상하차 장비, 보관과 인계 방법을 확인합니다.'],
      ],
    },
    comparison: {
      title: '항공 화물, 특송, 해상\u00a0중 무엇이 맞을까',
      body: '급하다고 모두 항공 화물로 보낼 필요는 없습니다. 크기와 납기에 따라 맞는 방법이 다릅니다.',
      columns: ['기준', '항공 화물', 'BridgeLogis 특송', '해상 운송'],
      rows: [
        ['맞는 화물', '납기가 급하고, 특송으로 보내기에는 크거나 무거운 화물', '서류, 샘플, 소형 화물', '일정에 여유가 있고 부피나 중량이 큰 화물'],
        ['맡는 구간', '도착 공항까지 또는 해외 문전까지', '픽업부터 문전까지 가는 국제 특송(Door to Door Courier Express)', '도착항까지 또는 해외 문전까지'],
        ['비용 기준', '운임중량, 출발 일정, 작업 범위', '운임중량과 배송지', '컨테이너 대수 또는 혼적 물량, 작업 범위'],
        ['다음 단계', { text: '항공 견적 요청', href: '/kr/quote' }, { text: 'BridgeLogis 바로가기', href: 'https://bridgelogis.com' }, { text: '해상 수출 안내', href: oceanPath }],
      ],
    },
    incoterms: {
      title: '항공에 쓰는 인코텀즈는 일곱\u00a0가지입니다',
      body: 'FAS, FOB, CFR, CIF는 해상과 내수로 운송 전용입니다. 계약서에 이 조건이 적혀 있으면 견적 전에 알려 주세요. 아래는 Incoterms® 2020 기준입니다.',
      groups: [
        { codes: ['EXW', 'FCA'], title: '바이어가 항공 운송을 계약', body: '수출자 견적에는 약속한 인도 장소까지의 국내 구간만 들어갑니다. EXW는 픽업부터 바이어 부담이라, 바이어가 KSWAYS를 지정하면 바이어에게 견적합니다.' },
        { codes: ['CPT', 'CIP'], title: '수출자가 도착지까지 운임을 부담', body: '견적에 항공 운송이 들어갑니다. CIP는 수출자가 적하보험도 들어야 합니다. 운임은 도착지까지 내지만 위험은 첫 운송인에게 화물을 넘길 때 바이어에게 넘어갑니다.' },
        { codes: ['DAP', 'DPU', 'DDP'], title: '수출자가 도착지까지 비용과 위험을 부담', body: '견적에 도착지 구간까지 들어갑니다. DPU는 하차까지, DDP는 수입 통관과 관세까지 수출자 몫입니다. DDP는 도착지 파트너와 건별로 검토합니다.' },
      ],
      linkLabel: '인코텀즈 11개 규칙 자세히 보기',
      href: '/services/incoterms-korea',
    },
    checklist: {
      title: '견적에 필요한 정보',
      items: ['화물명, HS Code(아는 경우)', '포장 후 치수와 총중량(포장 전이면 제품 기준)', '포장 종류와 수량', '출고지 주소와 출고 가능일', '도착 공항 또는 배송지', '도착해야 하는 날짜(공항 또는 문전 기준)', '인코텀즈', '위험물, 배터리, 온도 관리 여부'],
    },
    faqTitle: '급한 화물을 보낼\u00a0때 자주 묻는 질문',
    faqs: [
      { question: '급한 화물은 무엇부터 알려야 하나요?', answer: '출고 가능일, 도착해야 하는 날짜, 포장 후 치수와 중량, 도착지를 먼저 보내 주세요. 위험물이나 배터리가 있으면 처음에 함께 알려 주셔야 합니다. 나머지 정보는 일정을 검토하는 동안 보내 주셔도 됩니다.' },
      { question: '항공 운임은 실제 중량으로만 계산하나요?', answer: '아니요. 실제 중량과 부피를 환산한 중량 중 큰 쪽을 운임중량(chargeable weight)으로 씁니다. 가볍지만 부피가 큰 화물은 포장 치수를 줄이면 운임이 내려갈 수 있습니다.' },
      { question: '배터리가 든 제품도 항공으로 보낼\u00a0수\u00a0있나요?', answer: '배터리 종류와 용량, 충전율, 포장 형태에 따라 다릅니다. UN38.3 시험 요약서와 배터리 사양을 보내 주시면 항공사가 받아 주는지 확인합니다. 확인 전에는 보낼 수 있다고 말씀드리지 않습니다.' },
      { question: '크거나 무거운 화물도 항공으로 보낼\u00a0수\u00a0있나요?', answer: '실을 수 있는 기종이 그 노선에 다니는지, 화물 공간이 남아 있는지에 따라 다릅니다. 포장 후 치수와 중량을 보내 주시면 여객기와 화물기 중 어느 쪽에 실을 수 있는지 확인합니다. 맞는 항공편이 없으면 나눠 싣는 방법이나 해상 운송을 함께 검토합니다.' },
      { question: '샘플이나 소형 화물도 맡길 수 있나요?', answer: '네. 서류, 샘플, 소형 화물은 KSWAYS의 특송 서비스 BridgeLogis로 보낼 수 있습니다. 픽업부터 문전까지 이어지는 국제 특송입니다. 특송으로 보내기에 크거나 무거우면 항공 화물로 견적해 드립니다.' },
    ],
  },
  {
    slug: 'ocean-freight-korea',
    contentUpdated: '2026-12-26',
    meta: koreanMeta(oceanEnglishPath, '해상 수출 운송 — FCL·LCL 포워딩 | KSWAYS', 'FCL·LCL 부킹, 공장 픽업, 컨테이너 적입, 통관 조율, 해외 문전 배송(법인 수하인)까지. 수출 화주가 할 일과 KSWAYS가 할 일을 단계별로 안내합니다.'),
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
