import type { QuoteLocale } from './quote-form';

type Section = 'company' | 'route' | 'cargo' | 'ocean' | 'handling';

// QuoteForm 화면 문구. 영어 문구는 2026-12-22 이전 화면과 글자 하나 다르지 않게 옮겼다.
export const quoteFormUi = {
  en: {
    sectionLabels: {
      company: 'Company contact',
      route: 'Mode & route',
      cargo: 'Cargo details',
      ocean: 'Ocean equipment',
      handling: 'Handling & commercial notes',
    },
    sectionDescriptions: {
      company: 'Who should our team contact for the quotation?',
      route: 'Make the transport mode visible first, then capture origin, destination, and Incoterms.',
      cargo: 'Weight, volume, and cargo facts needed for air, LCL, FCL, general cargo, and DG cargo pricing.',
      ocean: 'FCL equipment details aligned with carrier booking screens: DRY, RF, FR, OT, TK, quantity, and OOG gauge status.',
      handling: 'Operational constraints that affect feasibility, DG acceptance, cost, and routing quality.',
    },
    stepOptional: 'Optional',
    stepAdded: (count: number) => `${count} added`,
    stepDone: 'Done',
    stepRequired: (done: number, total: number) => `${done} of ${total} required`,
    summary: { mode: 'Mode', route: 'Route', commodity: 'Commodity', weight: 'Weight', volume: 'Volume' },
    lengthWarning:
      'This request is long — some email apps may truncate the prepared draft. We recommend “Copy request summary” and pasting the full details into your email instead.',
    missingFields: (fields: string) => `Please complete required fields: ${fields}.`,
    copied: 'Request summary copied.',
    copyFailed: (email: string) => `Copy failed. Please email ${email} directly.`,
    formLabel: 'KS WAYS structured freight quote form',
    eyebrow: 'Quote details',
    heading: 'Prepare an air or ocean freight request.',
    intro:
      'Choose the transport mode first. The form then keeps the most useful route, cargo, equipment, and special-handling fields visible for KS WAYS review. Nothing is sent automatically; you review the prepared email before sending.',
    transportLegend: 'Transport mode *',
    dgNotice: 'DG cargo selected — please add UN No., DG class, and attach MSDS / DG declaration when the email draft opens.',
    review: 'Review',
    allReady: 'All required fields are ready.',
    fieldsLeft: (count: number) => `${count} required fields left before opening a clean email draft.`,
    chooseEmailApp: 'Choose email app',
    asideEyebrow: 'Email handoff',
    asideHeading: 'Review the draft, then choose your inbox.',
    asideBody: (email: string) =>
      `Complete the required basics, then open a prepared email to ${email}. Attach packing list, invoice, MSDS, photos, or equipment drawings in your email client if needed.`,
    copySummary: 'Copy request summary',
    noServer: (email: string) => `The prepared draft is addressed to ${email}. Nothing is submitted to a server from this page.`,
    bookConsultation: 'Prefer to talk it through? Book a consultation',
    progressLabel: 'Quote form progress',
    soFar: 'Your request so far',
    nothingYet: 'Nothing entered yet.',
    attachmentsTitle: 'Recommended attachments',
    attachments: [
      'Packing list / commercial invoice',
      'MSDS or DG declaration, if applicable',
      'Container stuffing plan, cargo photos, drawings',
      'Reefer temperature, OOG dimensions, free-time needs',
    ],
    closeEmailOptions: 'Close email options',
    close: 'Close',
    dialogHeading: 'Choose where to open the draft.',
    to: 'To',
    defaultApp: 'Default email app',
    defaultAppHelper: 'Uses the app configured on this device.',
    dialogFootnote: 'If the default app does not open, use Gmail, Outlook Web, or copy the request into another email service.',
  },
  kr: {
    sectionLabels: {
      company: '회사·담당자',
      route: '운송 방식·구간',
      cargo: '화물 정보',
      ocean: '해상 장비',
      handling: '취급 조건·상업 정보',
    },
    sectionDescriptions: {
      company: '견적을 받으실 담당자를 알려 주세요.',
      route: '운송 방식을 먼저 고른 뒤 출발지, 도착지, 인코텀즈를 적어 주세요.',
      cargo: '항공·LCL·FCL, 일반·위험물 운임 산정에 필요한 중량, 부피, 화물 정보입니다.',
      ocean: '선사 부킹 화면 기준의 FCL 장비 정보입니다. DRY·RF·FR·OT·TK, 수량, OOG 여부.',
      handling: '운송 가능 여부, 위험물 수용, 비용, 경로에 영향을 주는 조건입니다.',
    },
    stepOptional: '선택',
    stepAdded: (count: number) => `${count}개 입력`,
    stepDone: '완료',
    stepRequired: (done: number, total: number) => `필수 ${total}개 중 ${done}개`,
    summary: { mode: '운송 방식', route: '구간', commodity: '품목', weight: '중량', volume: '부피' },
    lengthWarning:
      '요청 내용이 길어 일부 이메일 앱에서 초안이 잘릴 수 있습니다. “요청 내용 복사”로 전체 내용을 복사해 이메일에 붙여 넣는 방법을 권합니다.',
    missingFields: (fields: string) => `필수 항목을 입력해 주세요: ${fields}.`,
    copied: '요청 내용을 복사했습니다.',
    copyFailed: (email: string) => `복사하지 못했습니다. ${email} 로 직접 메일을 보내 주세요.`,
    formLabel: 'KS WAYS 견적 요청서',
    eyebrow: '견적 요청 내용',
    heading: '해상·항공 견적 요청서를 작성하세요.',
    intro:
      '운송 방식을 먼저 고르면 그에 맞는 구간, 화물, 장비, 특수 취급 항목만 보여 드립니다. 자동으로 전송되는 내용은 없으며, 작성된 이메일을 확인한 뒤 직접 보내시면 됩니다.',
    transportLegend: '운송 방식 *',
    dgNotice: '위험물(DG)을 선택했습니다. UN 번호와 위험물 등급을 적고, 이메일 초안이 열리면 MSDS·위험물 신고서를 첨부해 주세요.',
    review: '확인',
    allReady: '필수 항목을 모두 입력했습니다.',
    fieldsLeft: (count: number) => `이메일 초안을 열기 전에 필수 항목 ${count}개가 남았습니다.`,
    chooseEmailApp: '이메일 앱 선택',
    asideEyebrow: '이메일로 보내기',
    asideHeading: '초안을 확인하고 메일함을 고르세요.',
    asideBody: (email: string) =>
      `필수 항목을 채우면 ${email} 앞으로 작성된 이메일이 열립니다. 패킹리스트, 인보이스, MSDS, 사진, 장비 도면은 이메일 앱에서 첨부해 주세요.`,
    copySummary: '요청 내용 복사',
    noServer: (email: string) => `초안의 받는 사람은 ${email} 입니다. 이 페이지는 서버로 아무것도 전송하지 않습니다.`,
    bookConsultation: '통화로 상의하고 싶으신가요? 상담 예약',
    progressLabel: '견적 요청서 진행 단계',
    soFar: '지금까지 입력한 내용',
    nothingYet: '아직 입력한 내용이 없습니다.',
    attachmentsTitle: '첨부하면 좋은 자료',
    attachments: [
      '패킹리스트 / 커머셜 인보이스',
      '해당 시 MSDS 또는 위험물 신고서',
      '컨테이너 적입 계획, 화물 사진, 도면',
      '냉장 온도, OOG 치수, 프리타임 조건',
    ],
    closeEmailOptions: '이메일 앱 선택 닫기',
    close: '닫기',
    dialogHeading: '초안을 열 곳을 고르세요.',
    to: '받는 사람',
    defaultApp: '기본 이메일 앱',
    defaultAppHelper: '이 기기에 설정된 앱을 사용합니다.',
    dialogFootnote: '기본 앱이 열리지 않으면 Gmail, Outlook Web 을 쓰거나 요청 내용을 복사해 다른 메일 서비스에 붙여 넣으세요.',
  },
} satisfies Record<QuoteLocale, { sectionLabels: Record<Section, string>; sectionDescriptions: Record<Section, string>; [key: string]: unknown }>;

export type QuoteFormUi = (typeof quoteFormUi)['en'];

// Wording for the page that sends by itself (RESEND_API_KEY set at build time). `ui` replaces the
// lines above that describe the email-app handoff; the rest exists only in this mode.
export const quoteDirectUi = {
  en: {
    heroBody: (email: string) => `Start with the transport mode, complete the key cargo facts, then send the request to ${email} from this page.`,
    ui: {
      intro:
        'Choose the transport mode first. The form then keeps the most useful route, cargo, equipment, and special-handling fields visible for KS WAYS review. Your request leaves this page only when you press Send request.',
      dgNotice: 'DG cargo selected — please add UN No. and DG class, and email us the MSDS / DG declaration separately.',
      fieldsLeft: (count: number) => `${count} required fields left before you can send.`,
      asideEyebrow: 'Send your request',
      asideHeading: 'Send it straight to our team.',
      asideBody: (email: string) =>
        `Complete the required basics and send. We reply to the email address you enter. This form takes no files, so email packing lists, MSDS, photos, or drawings to ${email}.`,
      noServer: (email: string) =>
        `We use these details to prepare and answer your quote. They reach ${email} through Resend, an email service based in the United States. To have them deleted, email ${email}.`,
      attachmentsTitle: 'Files worth emailing',
    },
    sendRequest: 'Send request',
    sending: 'Sending…',
    invalidEmail: 'Enter a valid email address so we can reply.',
    sendFailed: (email: string) =>
      `We could not confirm that your request was sent. Your entries are still here. Try again, or use “Choose email app” to write to ${email}.`,
    sentHeading: 'Your request has been sent.',
    sentBody: (address: string) => `KS WAYS will reply to ${address}. We do not email you a copy, so copy the summary if you want a record.`,
    sentFiles: (email: string) => `To add a packing list, MSDS, photos, or drawings, email them to ${email} with your company name in the subject.`,
    sendAnother: 'Start another request',
  },
  kr: {
    heroBody: (email: string) => `운송 방식을 고르고 핵심 화물 정보를 채운 뒤, 이 페이지에서 ${email} 로 바로 보내세요.`,
    ui: {
      intro:
        '운송 방식을 먼저 고르면 그에 맞는 구간, 화물, 장비, 특수 취급 항목만 보여 드립니다. 입력한 내용은 “견적 요청 보내기”를 눌러야 전송됩니다.',
      dgNotice: '위험물(DG)을 선택했습니다. UN 번호와 위험물 등급을 적고, MSDS·위험물 신고서는 이메일로 따로 보내 주세요.',
      fieldsLeft: (count: number) => `보내기 전에 필수 항목 ${count}개가 남았습니다.`,
      asideEyebrow: '견적 요청',
      asideHeading: '담당 팀에 바로 보내세요.',
      asideBody: (email: string) =>
        `필수 항목을 채우고 보내시면 입력하신 이메일로 답장드립니다. 이 양식에는 파일을 첨부할 수 없으니 패킹리스트, MSDS, 사진, 도면은 ${email} 로 보내 주세요.`,
      noServer: (email: string) =>
        `입력하신 정보는 견적 작성과 답변에 사용하며, 미국의 이메일 발송 서비스 Resend 를 거쳐 ${email} 로 전달됩니다. 삭제를 원하시면 ${email} 로 알려 주세요.`,
      attachmentsTitle: '이메일로 보내면 좋은 자료',
    },
    sendRequest: '견적 요청 보내기',
    sending: '보내는 중…',
    invalidEmail: '답장받으실 이메일 주소를 정확히 입력해 주세요.',
    sendFailed: (email: string) =>
      `전송을 확인하지 못했습니다. 입력한 내용은 그대로 있습니다. 다시 보내거나 “이메일 앱 선택”으로 ${email} 에 보내 주세요.`,
    sentHeading: '견적 요청을 보냈습니다.',
    sentBody: (address: string) => `${address} 로 답장드리겠습니다. 사본은 따로 보내 드리지 않으니, 필요하시면 요청 내용을 복사해 두세요.`,
    sentFiles: (email: string) => `패킹리스트, MSDS, 사진, 도면은 제목에 회사명을 적어 ${email} 로 보내 주세요.`,
    sendAnother: '새 요청 작성',
  },
} satisfies Record<QuoteLocale, { ui: Partial<QuoteFormUi>; [key: string]: unknown }>;

export type QuoteDirectUi = (typeof quoteDirectUi)['en'];

export function getQuoteFormUi(locale: QuoteLocale, directSend: boolean): QuoteFormUi {
  return directSend ? { ...quoteFormUi[locale], ...quoteDirectUi[locale].ui } : quoteFormUi[locale];
}
