import { contactEmail } from './seo';
import { krDirectFieldText, krEmail, krFieldText, krOptionLabels, krTransportModes } from './quote-form.kr';

/** 견적 폼의 화면·이메일 언어. 값은 언어와 무관하게 영어 정식값을 쓴다(quote-form.kr.ts). */
export type QuoteLocale = 'en' | 'kr';

export type QuoteFormValues = {
  enquiryContext?: string;
  transportMode?: string;
  shipmentType?: string;
  companyName?: string;
  contactName?: string;
  emailOrPhone?: string;
  /** Only asked for when the page sends by itself; then emailOrPhone holds the email address. */
  phone?: string;
  origin?: string;
  destination?: string;
  incoterms?: string;
  pickupDeliveryScope?: string;
  pickupDate?: string;
  pickupPlace?: string;
  pickupContact?: string;
  commodity?: string;
  hsCode?: string;
  cargoNature?: string;
  packageCount?: string;
  grossWeight?: string;
  dimensions?: string;
  cbm?: string;
  cargoReadyDate?: string;
  containerType?: string;
  containerQuantity?: string;
  temperatureRange?: string;
  unNumber?: string;
  dgClass?: string;
  targetSchedule?: string;
  targetRate?: string;
  specialHandling?: string;
  additionalNotes?: string;
};

export type QuoteServiceKey = 'special-cargo' | 'exw-pickup';

export const transportModeOptions = [
  { value: 'Ocean', label: 'Ocean', helper: 'FCL / LCL / Reefer / OOG' },
  { value: 'Air', label: 'Air', helper: 'Urgent / DG / temperature-sensitive' },
  { value: 'Express', label: 'Express', helper: 'Courier-style urgent cargo' },
  { value: 'Multimodal', label: 'Multimodal', helper: 'Ocean + air/truck/rail routing' },
  { value: 'Not sure', label: 'Not sure', helper: 'Let KS WAYS recommend' },
] as const;

export const fclContainerOptions = [
  'Not sure / N/A',
  'DRY // 20FT',
  'DRY // 40FT',
  'REEFER // 20RF',
  'REEFER // 40RF',
  'FLAT RACK // 20FR (IG)',
  'FLAT RACK // 20FR (OH)',
  'FLAT RACK // 20FR (OW)',
  'FLAT RACK // 20FR (OWH)',
  'FLAT RACK // 40FR (IG)',
  'FLAT RACK // 40FR (OH)',
  'FLAT RACK // 40FR (OW)',
  'FLAT RACK // 40FR (OWH)',
  'OPEN TOP // 20OT (IG)',
  'OPEN TOP // 20OT (OH)',
  'OPEN TOP // 40OT (IG)',
  'OPEN TOP // 40OT (OH)',
  'TANK CONTAINER // 20TK',
  'TANK CONTAINER // 40TK',
  'LCL / CFS cargo',
  'Breakbulk / RoRo / other special equipment',
] as const;

const quoteServiceDefaults: Record<QuoteServiceKey, QuoteFormValues> = {
  'special-cargo': {
    enquiryContext: 'Special Cargo Korea',
    transportMode: 'Not sure',
    shipmentType: 'Not sure',
    cargoNature: 'Special cargo / OOG / temperature controlled',
    specialHandling: 'Special cargo review — DG / perishables / temperature-sensitive / oversized / high-value / fragile / urgent cargo.',
    additionalNotes: 'Source page: /services/special-cargo-korea. Please review feasibility, required documents, and practical ocean/air routing options.',
  },
  // EXW context only: the mode stays 'Not sure' so the buyer, not the page, picks ocean or air.
  'exw-pickup': {
    enquiryContext: 'EXW Pickup Korea',
    transportMode: 'Not sure',
    shipmentType: 'Not sure',
    cargoNature: 'General cargo',
    incoterms: 'EXW',
    // Kept short: a typical Korean request plus this note has to stay under QUOTE_MAILTO_LENGTH_LIMIT.
    additionalNotes: 'Source: /services/exw-pickup-korea. Nominated consolidator, booking no. and CFS, if booked:',
  },
};

export function getQuoteInitialValues(service?: string | string[] | null): QuoteFormValues {
  const key = Array.isArray(service) ? service[0] : service;

  if (key === 'special-cargo' || key === 'exw-pickup') {
    return quoteServiceDefaults[key];
  }

  return { transportMode: 'Not sure', shipmentType: 'Not sure', cargoNature: 'General cargo' };
}

export type QuoteFormField = {
  name: keyof QuoteFormValues;
  label: string;
  placeholder: string;
  section: 'company' | 'route' | 'cargo' | 'ocean' | 'handling';
  required?: boolean;
  type?: 'text' | 'email' | 'date' | 'textarea' | 'select';
  options?: readonly string[];
  helper?: string;
  /** 입력칸 안쪽에 고정 표시하는 단위. 숫자만 입력하면 이메일 초안에 붙여 보낸다. */
  unit?: string;
  inputMode?: 'email' | 'tel';
  autoComplete?: 'email' | 'tel';
  maxLength?: number;
};

export const quoteFormFields: QuoteFormField[] = [
  { name: 'shipmentType', label: 'Shipment type', placeholder: 'Select shipment type', section: 'route', type: 'select', options: ['Not sure', 'FCL', 'LCL', 'Air cargo', 'Express', 'Breakbulk / OOG', 'Multimodal'] },
  { name: 'companyName', label: 'Company name', placeholder: 'e.g. Acme Trading Co.', section: 'company', required: true },
  { name: 'contactName', label: 'Contact person / title', placeholder: 'e.g. Jane Lee / Logistics Manager', section: 'company', required: true },
  { name: 'emailOrPhone', label: 'Email / phone', placeholder: 'e.g. jane@example.com / +82...', section: 'company', required: true, type: 'email' },
  { name: 'origin', label: 'Origin city / port / airport', placeholder: 'e.g. Busan, Korea / KRPUS / ICN', section: 'route', required: true },
  { name: 'destination', label: 'Destination city / port / airport', placeholder: 'e.g. Los Angeles / USLAX / LAX', section: 'route', required: true },
  { name: 'incoterms', label: 'Incoterms', placeholder: 'EXW / FCA / FOB / DAP / DDP', section: 'route' },
  { name: 'pickupDeliveryScope', label: 'Pickup / delivery scope', placeholder: 'e.g. CY-CY, CFS-CFS, door-to-door', section: 'route' },
  { name: 'pickupDate', label: 'Pickup date', placeholder: 'YYYY-MM-DD', section: 'route', type: 'date' },
  { name: 'pickupPlace', label: 'Pickup place', placeholder: 'e.g. Warehouse address', section: 'route', helper: 'Add the pickup PIC name and phone.' },
  { name: 'pickupContact', label: 'Pickup contact', placeholder: 'PIC name / mobile or email', section: 'route', helper: 'Include the country code for phone numbers.' },
  { name: 'commodity', label: 'Commodity', placeholder: 'e.g. Cosmetics, machinery parts', section: 'cargo', required: true },
  { name: 'hsCode', label: 'HS code', placeholder: 'e.g. 3304.99', section: 'cargo' },
  { name: 'cargoNature', label: 'Cargo type', placeholder: 'Select cargo type', section: 'cargo', type: 'select', options: ['General cargo', 'DG cargo', 'Special cargo / OOG / temperature controlled', 'Not sure'] },
  { name: 'packageCount', label: 'Package count', placeholder: 'e.g. 12 cartons / 2 pallets', section: 'cargo' },
  { name: 'grossWeight', label: 'Gross weight', placeholder: 'e.g. 480', section: 'cargo', unit: 'kg' },
  { name: 'dimensions', label: 'Dimensions', placeholder: 'e.g. 2 pallets, 120x80x150 cm', section: 'cargo', helper: 'For OOG cargo, give the overall L x W x H.' },
  { name: 'cbm', label: 'CBM / volume', placeholder: 'e.g. 2.88', section: 'cargo', unit: 'CBM' },
  { name: 'cargoReadyDate', label: 'Cargo ready date', placeholder: 'YYYY-MM-DD', section: 'cargo', type: 'date' },
  { name: 'containerType', label: 'FCL container / equipment', placeholder: 'Select exact container type', section: 'ocean', type: 'select', options: fclContainerOptions, helper: 'IG = in-gauge, OH = over-height, OW = over-width, OWH = over-width & over-height.' },
  { name: 'containerQuantity', label: 'Container quantity', placeholder: 'e.g. 1 x 40FT / 2 x 20FR OH', section: 'ocean' },
  { name: 'temperatureRange', label: 'Temperature range', placeholder: 'e.g. +2~+8°C / -18°C / ambient', section: 'handling' },
  { name: 'unNumber', label: 'UN No. for DG cargo', placeholder: 'e.g. UN3481', section: 'handling', helper: 'Leave blank for general cargo. Use this when Cargo type is DG cargo. Attach MSDS/DG declaration in the prepared email.' },
  { name: 'dgClass', label: 'DG class', placeholder: 'e.g. Class 3 / Packing Group II', section: 'handling', helper: 'Carrier booking screens normally require UN No. and Class at minimum for DG review.' },
  { name: 'targetSchedule', label: 'Target schedule / deadline', placeholder: 'e.g. ETD after YYYY-MM-DD', section: 'handling', helper: 'Or give an arrival deadline, e.g. arrive before YYYY-MM-DD.' },
  { name: 'targetRate', label: 'Target rate / budget', placeholder: 'Optional target rate or budget', section: 'handling' },
  { name: 'specialHandling', label: 'Special cargo notes', placeholder: 'DG, reefer, fragile, oversized, high-value, inspection, fumigation, OOG drawings...', section: 'handling', type: 'textarea' },
  { name: 'additionalNotes', label: 'Additional notes', placeholder: 'Carrier preference, free time, customs, insurance, warehouse needs, attachments...', section: 'handling', type: 'textarea' },
];

type QuoteSection = 'company' | 'route' | 'cargo' | 'ocean' | 'handling';

// Limits of the "Send request" path; the server enforces the same numbers (quote-send.ts).
export const QUOTE_LINE_MAX_LENGTH = 300;
export const QUOTE_NOTE_MAX_LENGTH = 4000;

// Direct sending needs an address to reply to, so the shared "Email / phone" box becomes two.
const directFieldText = {
  en: {
    email: { label: 'Email', placeholder: 'e.g. jane@example.com' },
    phone: { label: 'Phone', placeholder: 'e.g. +82 10 0000 0000' },
    unNumberHelper: 'Leave blank for general cargo. Use this when Cargo type is DG cargo. Email the MSDS/DG declaration to us separately.',
  },
  kr: krDirectFieldText,
};

function toDirectFields(fields: QuoteFormField[], locale: QuoteLocale): QuoteFormField[] {
  const text = directFieldText[locale];
  return fields.flatMap((field): QuoteFormField[] => {
    const limited = { ...field, maxLength: field.type === 'textarea' ? QUOTE_NOTE_MAX_LENGTH : QUOTE_LINE_MAX_LENGTH };
    if (field.name === 'unNumber') return [{ ...limited, helper: text.unNumberHelper }];
    if (field.name !== 'emailOrPhone') return [limited];
    return [
      { ...limited, ...text.email, inputMode: 'email', autoComplete: 'email' },
      { name: 'phone', section: 'company', ...text.phone, inputMode: 'tel', autoComplete: 'tel', maxLength: QUOTE_LINE_MAX_LENGTH },
    ];
  });
}

/** 언어별 필드 정의. 구조(이름·섹션·필수·옵션 값)는 같고 라벨·예시·도움말만 바뀐다. */
export function getQuoteFormFields(locale: QuoteLocale = 'en', directSend = false): QuoteFormField[] {
  const fields = locale === 'en' ? quoteFormFields : quoteFormFields.map((field) => ({ ...field, ...krFieldText[field.name] }));
  return directSend ? toDirectFields(fields, locale) : fields;
}

const EMAIL_ADDRESS = /^[\w.!#$%&'*+/=?^`{|}~-]+@(?:[a-z\d-]+\.)+[a-z][a-z\d-]+$/i;

/** One bare address: no display name, list, or line break. */
export function isQuoteEmail(address = ''): boolean {
  return address.length <= 254 && EMAIL_ADDRESS.test(address);
}

/** 옵션의 화면 표시. 영어는 값 그대로, 한국어는 번역이 없으면 값(컨테이너 코드 등)을 그대로 쓴다. */
export function getQuoteOptionLabel(optionValue: string, locale: QuoteLocale = 'en'): string {
  return locale === 'kr' ? krOptionLabels[optionValue] ?? optionValue : optionValue;
}

export function getTransportModeOptions(locale: QuoteLocale = 'en') {
  return transportModeOptions.map((option) => (locale === 'kr' ? { ...option, ...krTransportModes[option.value] } : option));
}

// Single source: quoteFormFields' required flag.
// Previously duplicated as parallel literals — if they drifted, the UI would mark required
// but validation and focus would silently ignore the field. quote-form.test.ts guards this derivation.
export const requiredQuoteFieldNames: readonly (keyof QuoteFormValues)[] = quoteFormFields
  .filter((field) => field.required)
  .map((field) => field.name);

export function getShipmentTypeForTransportMode(mode?: string) {
  switch (mode) {
    case 'Ocean':
      return 'FCL';
    case 'Air':
      return 'Air cargo';
    case 'Express':
      return 'Express';
    case 'Multimodal':
      return 'Multimodal';
    default:
      return 'Not sure';
  }
}

export function getVisibleQuoteSections(values: QuoteFormValues = {}): QuoteSection[] {
  if (values.transportMode === 'Air' || values.transportMode === 'Express') {
    return ['company', 'route', 'cargo', 'handling'];
  }

  return ['company', 'route', 'cargo', 'ocean', 'handling'];
}

export function isDgCargo(values: QuoteFormValues = {}) {
  return values.cargoNature === 'DG cargo';
}

export function getMissingRequiredQuoteFields(values: QuoteFormValues = {}, locale: QuoteLocale = 'en', directSend = false) {
  const fields = getQuoteFormFields(locale, directSend);
  return requiredQuoteFieldNames
    .filter((name) => !value(values, name))
    .map((name) => fields.find((field) => field.name === name)?.label ?? name);
}

const value = (values: QuoteFormValues, key: keyof QuoteFormValues) => values[key]?.trim() ?? '';

export type QuoteSectionProgress = {
  section: QuoteSection;
  requiredTotal: number;
  requiredDone: number;
  /** 사용자가 직접 채운 항목 수. select 는 항상 값이 있어 제외한다. */
  filledCount: number;
  complete: boolean;
};

export function getQuoteSectionProgress(values: QuoteFormValues = {}): QuoteSectionProgress[] {
  return getVisibleQuoteSections(values).map((section) => {
    const fields = quoteFormFields.filter((field) => field.section === section);
    const required = fields.filter((field) => field.required);
    const requiredDone = required.filter((field) => value(values, field.name)).length;

    return {
      section,
      requiredTotal: required.length,
      requiredDone,
      filledCount: fields.filter((field) => field.type !== 'select' && value(values, field.name)).length,
      complete: requiredDone === required.length,
    };
  });
}

// 숫자만 입력된 경우에만 단위를 붙인다. "1,050 lbs" 처럼 사용자가 단위를 직접 적었으면
// 그 값이 우선이다 — 칸 안의 단위 표시는 기본값 안내일 뿐 강제가 아니다.
const BARE_NUMBER = /^\d[\d,]*(?:\.\d+)?$/;
const fieldUnits = new Map(quoteFormFields.filter((field) => field.unit).map((field) => [field.name, field.unit as string]));

export function formatQuoteFieldValue(values: QuoteFormValues, key: keyof QuoteFormValues) {
  const raw = value(values, key);
  const unit = fieldUnits.get(key);

  return unit && BARE_NUMBER.test(raw) ? `${raw} ${unit}` : raw;
}

// 섹션 헤더는 값 유무와 무관하게 항상 유지한다 — 수신 팀이 익숙한 골격 보존 (2026-07-12 확정).
const quoteEmailSections: Array<{ title: string; fields: Array<[Exclude<keyof QuoteFormValues, 'phone'>, string]> }> = [
  {
    title: '[Company / Contact]',
    fields: [
      ['enquiryContext', 'Enquiry context'],
      ['companyName', 'Company name'],
      ['contactName', 'Contact person / title'],
      ['emailOrPhone', 'Email / phone'],
    ],
  },
  {
    title: '[Mode / Route]',
    fields: [
      ['transportMode', 'Transport mode'],
      ['shipmentType', 'Shipment type'],
      ['origin', 'Origin'],
      ['destination', 'Destination'],
      ['incoterms', 'Incoterms'],
      ['pickupDeliveryScope', 'Pickup / delivery scope'],
      ['pickupDate', 'Pickup date'],
      ['pickupPlace', 'Pickup place'],
      ['pickupContact', 'Pickup contact'],
    ],
  },
  {
    title: '[Cargo]',
    fields: [
      ['commodity', 'Commodity'],
      ['hsCode', 'HS code'],
      ['cargoNature', 'Cargo type'],
      ['packageCount', 'Package count'],
      ['grossWeight', 'Gross weight'],
      ['dimensions', 'Dimensions'],
      ['cbm', 'CBM / volume'],
      ['cargoReadyDate', 'Cargo ready date'],
    ],
  },
  {
    title: '[Ocean / Equipment]',
    fields: [
      ['containerType', 'FCL container / equipment'],
      ['containerQuantity', 'Container quantity'],
    ],
  },
  {
    title: '[DG / Special Handling]',
    fields: [
      ['temperatureRange', 'Temperature range'],
      ['unNumber', 'UN No.'],
      ['dgClass', 'DG class'],
      ['targetSchedule', 'Target schedule / deadline'],
      ['targetRate', 'Target rate / budget'],
      ['specialHandling', 'Special cargo notes'],
      ['additionalNotes', 'Additional notes'],
    ],
  },
];

// 선택형 값(운송 방식·형태·화물 구분·컨테이너)은 한국어 초안에서 한국어 라벨로 적는다.
const optionFieldNames = new Set<keyof QuoteFormValues>(['transportMode', 'shipmentType', 'cargoNature', 'containerType']);

function formatEmailValue(values: QuoteFormValues, key: keyof QuoteFormValues, locale: QuoteLocale) {
  const formatted = formatQuoteFieldValue(values, key);
  // One "Email / phone" line in both modes: the quote ledger (ksways-workspace) reads that label.
  if (key === 'emailOrPhone') return [formatted, value(values, 'phone')].filter(Boolean).join(' / ');
  return optionFieldNames.has(key) ? getQuoteOptionLabel(formatted, locale) : formatted;
}

export function buildQuoteEmailText(values: QuoteFormValues = {}, locale: QuoteLocale = 'en') {
  // 섹션 골격과 항목 순서는 두 언어가 같다 — 라벨만 바뀐다.
  const body = quoteEmailSections.flatMap(({ title, fields }, sectionIndex) => {
    const lines = fields
      .filter(([key]) => value(values, key))
      .map(([key, label]) => `- ${locale === 'kr' ? krEmail.fieldLabels[key] : label}: ${formatEmailValue(values, key, locale)}`);
    return [locale === 'kr' ? krEmail.sectionTitles[sectionIndex] : title, ...lines, ''];
  });
  const [greeting, intro] = locale === 'kr' ? [krEmail.greeting, krEmail.intro] : ['Dear KS WAYS team,', 'Please review the website quote request below.'];

  return [greeting, '', intro, '', ...body].join('\n');
}

// 레거시 Outlook/IE 계열의 문서화된 URL 한도 2083자에서 안전 여유를 둔 값.
export const QUOTE_MAILTO_LENGTH_LIMIT = 1800;

export function isQuoteMailtoOverLimit(values: QuoteFormValues = {}, locale: QuoteLocale = 'en') {
  return buildQuoteMailto(values, locale).length > QUOTE_MAILTO_LENGTH_LIMIT;
}

export function buildQuoteEmailDraft(values: QuoteFormValues, locale: QuoteLocale) {
  if (locale === 'kr') {
    const company = value(values, 'companyName') || krEmail.fallbackCompany;
    return { subject: `${krEmail.subjectPrefix} — ${company}`, body: buildQuoteEmailText(values, locale) };
  }

  const company = value(values, 'companyName') || 'Website enquiry';

  return {
    subject: `KS WAYS website quote request — ${company}`,
    body: buildQuoteEmailText(values),
  };
}

export function buildQuoteMailto(values: QuoteFormValues = {}, locale: QuoteLocale = 'en') {
  const { subject, body } = buildQuoteEmailDraft(values, locale);

  return `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildQuoteGmailComposeUrl(values: QuoteFormValues = {}, locale: QuoteLocale = 'en') {
  const { subject, body } = buildQuoteEmailDraft(values, locale);

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildQuoteOutlookComposeUrl(values: QuoteFormValues = {}, locale: QuoteLocale = 'en') {
  const { subject, body } = buildQuoteEmailDraft(values, locale);

  return `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(contactEmail)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// 언어 전환(/quote ↔ /kr/quote)·새로고침 사이에 입력을 이어 주는 탭 단위 임시 저장.
// sessionStorage 라 탭을 닫으면 사라지고, 저장만으로는 어디에도 보내지 않는다.
export const QUOTE_DRAFT_STORAGE_KEY = 'ksways:quote-draft';

/** Every value a request can carry, including the ones that are not regular form fields. */
export const quoteFieldNames: ReadonlyArray<keyof QuoteFormValues> = ['transportMode', 'enquiryContext', 'phone', ...quoteFormFields.map((field) => field.name)];
const draftKeys = new Set<string>(quoteFieldNames);

/** 저장된 초안에서 알려진 필드의 문자열 값만 꺼낸다. 깨진 값은 버린다. */
export function parseQuoteDraft(raw: string | null): QuoteFormValues | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const entries = Object.entries(parsed).filter(([key, entry]) => draftKeys.has(key) && typeof entry === 'string' && entry.length <= 4000);
    return entries.length > 0 ? (Object.fromEntries(entries) as QuoteFormValues) : null;
  } catch {
    return null;
  }
}
