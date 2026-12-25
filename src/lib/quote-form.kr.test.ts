import { describe, expect, it } from 'vitest';
import {
  buildQuoteEmailText,
  buildQuoteMailto,
  getMissingRequiredQuoteFields,
  getQuoteFormFields,
  getQuoteOptionLabel,
  getTransportModeOptions,
  getVisibleQuoteSections,
  isDgCargo,
  parseQuoteDraft,
  QUOTE_MAILTO_LENGTH_LIMIT,
  quoteFormFields,
  transportModeOptions,
  getQuoteInitialValues,
} from './quote-form';

const TYPICAL_KR_REQUEST = {
  transportMode: 'Ocean',
  shipmentType: 'FCL',
  companyName: '에이스무역',
  contactName: '이지은 / 과장',
  emailOrPhone: 'jane@example.com',
  origin: '부산',
  destination: '로스앤젤레스',
  commodity: '화장품',
  grossWeight: '480',
  cbm: '2.88',
  cargoNature: 'General cargo',
};

describe('Korean quote form (/kr/quote)', () => {
  it('keeps the same field structure and canonical option values, translating only the visible text', () => {
    const kr = getQuoteFormFields('kr');
    expect(kr.map((field) => [field.name, field.section, Boolean(field.required), field.options])).toEqual(
      quoteFormFields.map((field) => [field.name, field.section, Boolean(field.required), field.options]),
    );
    // 영어 문구는 그대로, 한국어는 모든 필드가 번역돼 있다.
    expect(getQuoteFormFields('en')).toBe(quoteFormFields);
    for (const field of kr) {
      expect(field.label, field.name).toMatch(/[가-힣]|^HS|^FCL|^CBM|^UN/);
    }
    expect(getTransportModeOptions('kr').map((option) => option.value)).toEqual(transportModeOptions.map((option) => option.value));
    expect(getTransportModeOptions('kr').find((option) => option.value === 'Multimodal')?.label).toBe('복합운송');
  });

  it('runs the conditional logic on canonical values whatever the language', () => {
    expect(getVisibleQuoteSections({ transportMode: 'Air' })).not.toContain('ocean');
    expect(isDgCargo({ cargoNature: 'DG cargo' })).toBe(true);
    expect(getQuoteOptionLabel('DG cargo', 'kr')).toBe('위험물(DG)');
    // 번역이 없는 값(컨테이너 코드)은 그대로 보여 준다.
    expect(getQuoteOptionLabel('DRY // 40FT', 'kr')).toBe('DRY // 40FT');
    expect(getQuoteOptionLabel('DG cargo', 'en')).toBe('DG cargo');
  });

  it('names missing required fields in Korean', () => {
    expect(getMissingRequiredQuoteFields({}, 'kr')).toEqual(['회사명', '담당자 / 직함', '이메일 / 전화', '출발지 도시 / 항구 / 공항', '도착지 도시 / 항구 / 공항', '품목']);
  });

  it('writes the email draft in Korean with the same section skeleton and field order', () => {
    const kr = buildQuoteEmailText(TYPICAL_KR_REQUEST, 'kr');
    const en = buildQuoteEmailText(TYPICAL_KR_REQUEST);
    expect(kr.split('\n')[0]).toBe('KS WAYS 담당자님께,');
    for (const title of ['[회사 / 담당자]', '[운송 방식 / 구간]', '[화물]', '[해상 / 장비]', '[위험물 / 특수 취급]']) {
      expect(kr).toContain(title);
    }
    expect(kr).toContain('- 운송 방식: 해상');
    expect(kr).toContain('- 화물 구분: 일반 화물');
    expect(kr).toContain('- 총중량: 480 kg');
    // 줄 수가 같다 = 섹션·항목 골격이 같다.
    expect(kr.split('\n')).toHaveLength(en.split('\n').length);

    const subject = new URL(buildQuoteMailto(TYPICAL_KR_REQUEST, 'kr')).searchParams.get('subject');
    expect(subject).toBe('KS WAYS 웹사이트 견적 요청 — 에이스무역');
  });

  it('keeps a typical request started from the EXW page under the mailto length limit in both languages', () => {
    // The EXW preset adds a fixed note; a Korean visitor reaches it through the language switch.
    // The visitor fills a typical request on top of the preset and keeps its note.
    const preset = getQuoteInitialValues('exw-pickup');
    const fromExw = { ...preset, ...TYPICAL_KR_REQUEST, additionalNotes: preset.additionalNotes };
    expect(buildQuoteMailto(fromExw, 'kr').length).toBeLessThan(QUOTE_MAILTO_LENGTH_LIMIT);
    expect(buildQuoteMailto(fromExw).length).toBeLessThan(QUOTE_MAILTO_LENGTH_LIMIT);
  });

  it('keeps a typical Korean request under the mailto length limit', () => {
    // 한글은 퍼센트 인코딩으로 글자당 약 9자가 된다. 고정 문구를 짧게 둔 이유.
    expect(buildQuoteMailto(TYPICAL_KR_REQUEST, 'kr').length).toBeLessThan(QUOTE_MAILTO_LENGTH_LIMIT);
  });

  it('restores only known string fields from a stored draft', () => {
    expect(parseQuoteDraft(null)).toBeNull();
    expect(parseQuoteDraft('not json')).toBeNull();
    expect(parseQuoteDraft('[1,2]')).toBeNull();
    expect(parseQuoteDraft(JSON.stringify({ companyName: 'Acme', transportMode: 'Air', evil: 'x', origin: 3 }))).toEqual({ companyName: 'Acme', transportMode: 'Air' });
  });
});
