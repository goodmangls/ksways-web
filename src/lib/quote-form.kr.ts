import type { QuoteFormValues } from './quote-form';

// /kr/quote 의 한국어 문구. 폼의 값(value)은 언어와 무관하게 영어 정식값('Ocean', 'DG cargo' …)을
// 그대로 쓴다 — 조건부 섹션·DG 판정·운송 형태 동기화가 그 문자열을 비교하기 때문이다.
// 여기서는 화면에 보이는 라벨과 이메일 초안의 라벨만 바꾼다.

type FieldText = { label: string; placeholder: string; helper?: string };

export const krFieldText: Partial<Record<keyof QuoteFormValues, FieldText>> = {
  shipmentType: { label: '운송 형태', placeholder: '운송 형태 선택' },
  companyName: { label: '회사명', placeholder: '예: 에이스무역(주)' },
  contactName: { label: '담당자 / 직함', placeholder: '예: 이지은 / 물류팀 과장' },
  emailOrPhone: { label: '이메일 / 전화', placeholder: '예: jane@example.com / 010-...' },
  origin: { label: '출발지 도시 / 항구 / 공항', placeholder: '예: 부산 / KRPUS / ICN' },
  destination: { label: '도착지 도시 / 항구 / 공항', placeholder: '예: 로스앤젤레스 / USLAX / LAX' },
  incoterms: { label: '인코텀즈', placeholder: 'EXW / FCA / FOB / DAP / DDP' },
  pickupDeliveryScope: { label: '픽업 / 배송 범위', placeholder: '예: CY-CY, CFS-CFS, Door-to-Door' },
  pickupDate: { label: '픽업 희망일', placeholder: 'YYYY-MM-DD' },
  pickupPlace: { label: '픽업 장소', placeholder: '예: 창고 주소', helper: '픽업 담당자 이름과 연락처를 함께 적어 주세요.' },
  pickupContact: { label: '픽업 담당자', placeholder: '담당자 이름 / 휴대폰 또는 이메일', helper: '해외 번호는 국가번호를 포함해 주세요.' },
  commodity: { label: '품목', placeholder: '예: 화장품, 기계 부품' },
  hsCode: { label: 'HS 코드', placeholder: '예: 3304.99' },
  cargoNature: { label: '화물 구분', placeholder: '화물 구분 선택' },
  packageCount: { label: '포장 수량', placeholder: '예: 12 카톤 / 2 팔레트' },
  grossWeight: { label: '총중량', placeholder: '예: 480' },
  dimensions: { label: '치수', placeholder: '예: 2 팔레트, 120x80x150 cm', helper: 'OOG 화물은 전체 L x W x H 를 적어 주세요.' },
  cbm: { label: 'CBM / 부피', placeholder: '예: 2.88' },
  cargoReadyDate: { label: '화물 준비일', placeholder: 'YYYY-MM-DD' },
  containerType: {
    label: 'FCL 컨테이너 / 장비',
    placeholder: '컨테이너 종류 선택',
    helper: 'IG = 규격 내, OH = 높이 초과, OW = 폭 초과, OWH = 폭·높이 초과.',
  },
  containerQuantity: { label: '컨테이너 수량', placeholder: '예: 1 x 40FT / 2 x 20FR OH' },
  temperatureRange: { label: '온도 범위', placeholder: '예: +2~+8°C / -18°C / 상온' },
  unNumber: {
    label: '위험물 UN 번호',
    placeholder: '예: UN3481',
    helper: '일반 화물이면 비워 두세요. 화물 구분이 위험물(DG)일 때 적고, MSDS·위험물 신고서는 이메일 초안에 첨부해 주세요.',
  },
  dgClass: {
    label: '위험물 등급(Class)',
    placeholder: '예: Class 3 / 용기등급 II',
    helper: '선사·항공사 부킹 화면은 위험물 검토에 최소한 UN 번호와 Class 를 요구합니다.',
  },
  targetSchedule: {
    label: '희망 일정 / 마감일',
    placeholder: '예: YYYY-MM-DD 이후 출항',
    helper: '도착 마감일로 적어도 됩니다. 예: YYYY-MM-DD 까지 도착.',
  },
  targetRate: { label: '희망 운임 / 예산', placeholder: '희망 운임이나 예산(선택)' },
  specialHandling: { label: '특수 화물 메모', placeholder: '위험물, 냉장·냉동, 파손주의, 중량·대형, 고가, 검사, 훈증, OOG 도면 등' },
  additionalNotes: { label: '추가 메모', placeholder: '선호 선사, 프리타임, 통관, 보험, 창고, 첨부 자료 등' },
};

// "견적 요청 보내기"가 켜진 화면에서만 쓴다(quote-form.ts directFieldText).
export const krDirectFieldText = {
  email: { label: '이메일', placeholder: '예: jane@example.com' },
  phone: { label: '전화번호', placeholder: '예: 010-0000-0000' },
  unNumberHelper: '일반 화물이면 비워 두세요. 화물 구분이 위험물(DG)일 때 적고, MSDS·위험물 신고서는 이메일로 따로 보내 주세요.',
};

// 영어 정식값 → 한국어 표시. 목록에 없는 값(컨테이너 코드 등)은 그대로 보여 준다.
export const krOptionLabels: Record<string, string> = {
  'Not sure': '잘 모르겠음',
  FCL: 'FCL',
  LCL: 'LCL',
  'Air cargo': '항공 화물',
  Express: '특송',
  'Breakbulk / OOG': '벌크 / OOG',
  Multimodal: '복합운송',
  'General cargo': '일반 화물',
  'DG cargo': '위험물(DG)',
  'Special cargo / OOG / temperature controlled': '특수 화물 / OOG / 온도 관리',
  'Not sure / N/A': '잘 모르겠음 / 해당 없음',
  'LCL / CFS cargo': 'LCL / CFS 화물',
  'Breakbulk / RoRo / other special equipment': '벌크 / RoRo / 기타 특수 장비',
  Ocean: '해상',
  Air: '항공',
};

export const krTransportModes: Record<string, { label: string; helper: string }> = {
  Ocean: { label: '해상', helper: 'FCL / LCL / 냉장 / OOG' },
  Air: { label: '항공', helper: '긴급 / 위험물 / 온도 민감' },
  Express: { label: '특송', helper: '쿠리어 방식의 긴급 화물' },
  Multimodal: { label: '복합운송', helper: '해상 + 항공·육상·철도 연계' },
  'Not sure': { label: '잘 모르겠음', helper: 'KS WAYS 가 추천합니다' },
};

export const krEmail = {
  // 한글은 mailto 에서 글자당 약 9자로 인코딩된다. 고정 문구를 짧게 둬 길이 한도(1800자)를 아낀다.
  greeting: 'KS WAYS 담당자님께,',
  intro: '웹사이트 견적 요청입니다.',
  subjectPrefix: 'KS WAYS 웹사이트 견적 요청',
  fallbackCompany: '웹사이트 문의',
  sectionTitles: ['[회사 / 담당자]', '[운송 방식 / 구간]', '[화물]', '[해상 / 장비]', '[위험물 / 특수 취급]'],
  fieldLabels: {
    enquiryContext: '문의 경로',
    companyName: '회사명',
    contactName: '담당자 / 직함',
    emailOrPhone: '이메일 / 전화',
    transportMode: '운송 방식',
    shipmentType: '운송 형태',
    origin: '출발지',
    destination: '도착지',
    incoterms: '인코텀즈',
    pickupDeliveryScope: '픽업 / 배송 범위',
    pickupDate: '픽업 희망일',
    pickupPlace: '픽업 장소',
    pickupContact: '픽업 담당자',
    commodity: '품목',
    hsCode: 'HS 코드',
    cargoNature: '화물 구분',
    packageCount: '포장 수량',
    grossWeight: '총중량',
    dimensions: '치수',
    cbm: 'CBM / 부피',
    cargoReadyDate: '화물 준비일',
    containerType: 'FCL 컨테이너 / 장비',
    containerQuantity: '컨테이너 수량',
    temperatureRange: '온도 범위',
    unNumber: 'UN 번호',
    dgClass: '위험물 등급',
    targetSchedule: '희망 일정 / 마감일',
    targetRate: '희망 운임 / 예산',
    specialHandling: '특수 화물 메모',
    additionalNotes: '추가 메모',
  } satisfies Record<Exclude<keyof QuoteFormValues, 'phone'>, string>,
};
