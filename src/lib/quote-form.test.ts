import { describe, expect, it } from 'vitest';
import {
  buildQuoteGmailComposeUrl,
  buildQuoteMailto,
  buildQuoteOutlookComposeUrl,
  fclContainerOptions,
  getMissingRequiredQuoteFields,
  getQuoteInitialValues,
  getQuoteSectionProgress,
  getShipmentTypeForTransportMode,
  getVisibleQuoteSections,
  isDgCargo,
  isQuoteMailtoOverLimit,
  QUOTE_MAILTO_LENGTH_LIMIT,
  quoteFormFields,
  requiredQuoteFieldNames,
  transportModeOptions,
} from './quote-form';

function decodeMailto(href: string) {
  const url = new URL(href);
  return {
    protocol: url.protocol,
    email: url.pathname,
    subject: url.searchParams.get('subject') ?? '',
    body: url.searchParams.get('body') ?? '',
  };
}

describe('quote form mailto builder', () => {
  it('puts transport mode in a prominent dedicated selector', () => {
    expect(transportModeOptions.map((option) => option.value)).toEqual(['Ocean', 'Air', 'Express', 'Multimodal', 'Not sure']);
    expect(transportModeOptions[0].helper).toContain('FCL');
    expect(transportModeOptions[0].helper).toContain('LCL');
  });

  it('defines ocean-ready operational fields needed for a logistics quote form', () => {
    expect(quoteFormFields.map((field) => field.name)).toEqual([
      'shipmentType',
      'companyName',
      'contactName',
      'emailOrPhone',
      'origin',
      'destination',
      'incoterms',
      'pickupDeliveryScope',
      'pickupDate',
      'pickupPlace',
      'pickupContact',
      'commodity',
      'hsCode',
      'cargoNature',
      'packageCount',
      'grossWeight',
      'dimensions',
      'cbm',
      'cargoReadyDate',
      'containerType',
      'containerQuantity',
      'temperatureRange',
      'unNumber',
      'dgClass',
      'targetSchedule',
      'targetRate',
      'specialHandling',
      'additionalNotes',
    ]);

    const shipmentType = quoteFormFields.find((field) => field.name === 'shipmentType');
    const containerType = quoteFormFields.find((field) => field.name === 'containerType');
    const cargoNature = quoteFormFields.find((field) => field.name === 'cargoNature');
    const unNumber = quoteFormFields.find((field) => field.name === 'unNumber');
    const dgClass = quoteFormFields.find((field) => field.name === 'dgClass');

    expect(shipmentType?.options).toEqual(expect.arrayContaining(['FCL', 'LCL', 'Breakbulk / OOG']));
    expect(cargoNature?.options).toEqual(expect.arrayContaining(['General cargo', 'DG cargo']));
    expect(unNumber?.helper).toContain('Cargo type is DG cargo');
    expect(dgClass?.helper).toContain('UN No. and Class');
    expect(containerType?.options).toBe(fclContainerOptions);
    expect(containerType?.options).toEqual(expect.arrayContaining([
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
    ]));
  });

  it('maps transport modes to practical default shipment types', () => {
    expect(getShipmentTypeForTransportMode('Ocean')).toBe('FCL');
    expect(getShipmentTypeForTransportMode('Air')).toBe('Air cargo');
    expect(getShipmentTypeForTransportMode('Express')).toBe('Express');
    expect(getShipmentTypeForTransportMode('Multimodal')).toBe('Multimodal');
    expect(getShipmentTypeForTransportMode('Not sure')).toBe('Not sure');
  });

  it('identifies required quote fields before opening the email draft', () => {
    // 이 하드코딩된 리터럴이 드리프트를 잡는 유일한 단언이다. 아래 파생 테스트는
    // 비교하는 양변이 같은 식이라 파생이 유지되는 한 절대 실패하지 않는다 — 중복처럼
    // 보여도 대체재가 아니므로 지우지 말 것.
    expect(requiredQuoteFieldNames).toEqual(['companyName', 'contactName', 'emailOrPhone', 'origin', 'destination', 'commodity']);

    expect(getMissingRequiredQuoteFields({ transportMode: 'Ocean' })).toEqual([
      'Company name',
      'Contact person / title',
      'Email / phone',
      'Origin city / port / airport',
      'Destination city / port / airport',
      'Commodity',
    ]);

    expect(getMissingRequiredQuoteFields({
      companyName: 'Acme Trading',
      contactName: 'Jane Lee',
      emailOrPhone: 'jane@example.com',
      origin: 'Busan',
      destination: 'Los Angeles',
      commodity: 'Auto parts',
    })).toEqual([]);
  });

  it('derives the required-field list from the field definitions, not a parallel literal', () => {
    // If these three places diverge, the UI shows required but validation and focus ignore the field.
    // Silent failure, so bind them with assertions.
    const declaredRequired = quoteFormFields.filter((field) => field.required).map((field) => field.name);

    expect([...requiredQuoteFieldNames]).toEqual(declaredRequired);
    expect(declaredRequired.length).toBeGreaterThan(0);
  });

  it('returns mode-driven visible sections so non-ocean users are not overwhelmed by ocean equipment', () => {
    expect(getVisibleQuoteSections({ transportMode: 'Ocean' })).toEqual(['company', 'route', 'cargo', 'ocean', 'handling']);
    expect(getVisibleQuoteSections({ transportMode: 'Air' })).toEqual(['company', 'route', 'cargo', 'handling']);
    expect(getVisibleQuoteSections({ transportMode: 'Express' })).toEqual(['company', 'route', 'cargo', 'handling']);
    expect(getVisibleQuoteSections({ transportMode: 'Not sure' })).toEqual(['company', 'route', 'cargo', 'ocean', 'handling']);
  });

  it('detects DG cargo so the UI can elevate UN No. and DG class fields', () => {
    expect(isDgCargo({ cargoNature: 'DG cargo' })).toBe(true);
    expect(isDgCargo({ cargoNature: 'General cargo' })).toBe(false);
  });

  it('turns filled quote form values into a structured info@ksways.co mailto', () => {
    const mailto = decodeMailto(
      buildQuoteMailto({
        transportMode: 'Ocean',
        shipmentType: 'FCL',
        companyName: 'Acme Trading',
        contactName: 'Jane Lee / Logistics Manager',
        emailOrPhone: 'jane@example.com',
        origin: 'Busan, Korea / KRPUS',
        destination: 'Los Angeles, USA / USLAX',
        incoterms: 'FOB',
        pickupDeliveryScope: 'CY-CY',
        pickupDate: '2026-07-02',
        pickupPlace: 'Incheon warehouse, Korea',
        pickupContact: 'Kim / +82-10-0000-0000',
        commodity: 'Temperature-sensitive cosmetics',
        hsCode: '3304.99',
        cargoNature: 'DG cargo',
        packageCount: '12 cartons',
        grossWeight: '480 kg',
        dimensions: '120 x 80 x 150 cm x 2 pallets',
        cbm: '2.88 CBM',
        cargoReadyDate: '2026-07-01',
        containerType: 'REEFER // 40RF',
        containerQuantity: '1 x 40RF',
        temperatureRange: '+2~+8°C',
        unNumber: 'UN3481',
        dgClass: 'Class 9',
        targetSchedule: 'ETD after 2026-07-05',
        targetRate: 'Please advise best market rate',
        specialHandling: 'Temperature control, fragile handling',
        additionalNotes: 'Please review fastest feasible option.',
      }),
    );

    expect(mailto.protocol).toBe('mailto:');
    expect(mailto.email).toBe('info@ksways.co');
    expect(mailto.subject).toBe('KS WAYS website quote request — Acme Trading');
    expect(mailto.body).toContain('[Company / Contact]');
    expect(mailto.body).toContain('[Mode / Route]');
    expect(mailto.body).toContain('[Ocean / Equipment]');
    expect(mailto.body).toContain('- Transport mode: Ocean');
    expect(mailto.body).toContain('- Shipment type: FCL');
    expect(mailto.body).toContain('- Origin: Busan, Korea / KRPUS');
    expect(mailto.body).toContain('- Destination: Los Angeles, USA / USLAX');
    expect(mailto.body).toContain('- Pickup date: 2026-07-02');
    expect(mailto.body).toContain('- Pickup place: Incheon warehouse, Korea');
    expect(mailto.body).toContain('- Cargo type: DG cargo');
    expect(mailto.body).toContain('- FCL container / equipment: REEFER // 40RF');
    expect(mailto.body).toContain('- CBM / volume: 2.88 CBM');
    expect(mailto.body).toContain('- Temperature range: +2~+8°C');
    expect(mailto.body).toContain('- UN No.: UN3481');
    expect(mailto.body).toContain('- DG class: Class 9');
    expect(mailto.body).toContain('- Special cargo notes: Temperature control, fragile handling');
  });

  it('builds Gmail and Outlook Web drafts addressed to info@ksways.co', () => {
    const values = {
      companyName: 'Acme Trading',
      contactName: 'Jane Lee',
      emailOrPhone: 'jane@example.com',
      origin: 'Busan',
      destination: 'Los Angeles',
      commodity: 'Cosmetics',
    };
    const gmail = new URL(buildQuoteGmailComposeUrl(values));
    const outlook = new URL(buildQuoteOutlookComposeUrl(values));

    expect(gmail.origin).toBe('https://mail.google.com');
    expect(gmail.searchParams.get('to')).toBe('info@ksways.co');
    expect(gmail.searchParams.get('su')).toBe('KS WAYS website quote request — Acme Trading');
    expect(gmail.searchParams.get('body')).toContain('- Commodity: Cosmetics');

    expect(outlook.origin).toBe('https://outlook.office.com');
    expect(outlook.searchParams.get('to')).toBe('info@ksways.co');
    expect(outlook.searchParams.get('subject')).toBe('KS WAYS website quote request — Acme Trading');
    expect(outlook.searchParams.get('body')).toContain('- Commodity: Cosmetics');
  });

  it('omits empty optional lines while keeping the section skeleton', () => {
    const mailto = decodeMailto(buildQuoteMailto({ companyName: 'Minimal Co.' }));

    expect(mailto.subject).toBe('KS WAYS website quote request — Minimal Co.');
    expect(mailto.body).toContain('- Company name: Minimal Co.');
    expect(mailto.body).not.toContain('- Contact person / title:');
    expect(mailto.body).not.toContain('- Origin:');
    expect(mailto.body).not.toContain('- FCL container / equipment:');
    expect(mailto.body).not.toContain('- Additional notes:');
  });

  it('always keeps the five section headers so operators can scan a familiar structure', () => {
    const { body } = decodeMailto(buildQuoteMailto({}));

    for (const header of ['[Company / Contact]', '[Mode / Route]', '[Cargo]', '[Ocean / Equipment]', '[DG / Special Handling]']) {
      expect(body).toContain(header);
    }
  });

  it('keeps a required-only request comfortably under mail client URL limits', () => {
    const href = buildQuoteMailto({
      companyName: 'Acme Trading Co.',
      contactName: 'Jane Lee / Logistics Manager',
      emailOrPhone: 'jane@example.com / +82-10-0000-0000',
      origin: 'Busan, Korea / KRPUS',
      destination: 'Los Angeles, USA / USLAX',
      commodity: 'Temperature-sensitive cosmetics',
    });

    expect(href.length).toBeLessThan(1000);
    expect(href.length).toBeLessThanOrEqual(QUOTE_MAILTO_LENGTH_LIMIT);
  });

  it('flags drafts that exceed the documented mail client URL limit', () => {
    expect(isQuoteMailtoOverLimit({ companyName: 'Acme Trading' })).toBe(false);
    expect(isQuoteMailtoOverLimit({ companyName: 'Acme Trading', additionalNotes: 'x'.repeat(2000) })).toBe(true);
  });

  it('declares fixed units only on the weight and volume fields', () => {
    const units = Object.fromEntries(quoteFormFields.filter((field) => field.unit).map((field) => [field.name, field.unit]));

    // Dimensions stays free text on purpose: freight requests mix piece sizes and OOG cargo.
    expect(units).toEqual({ grossWeight: 'kg', cbm: 'CBM' });
  });

  it('appends the field unit to bare numbers in the email draft', () => {
    const { body } = decodeMailto(buildQuoteMailto({ grossWeight: '480', cbm: '2.88' }));

    expect(body).toContain('- Gross weight: 480 kg');
    expect(body).toContain('- CBM / volume: 2.88 CBM');
  });

  it('keeps grouped and decimal numbers intact when appending the unit', () => {
    const { body } = decodeMailto(buildQuoteMailto({ grossWeight: '1,250.5' }));

    expect(body).toContain('- Gross weight: 1,250.5 kg');
  });

  it('leaves values that already carry their own unit or wording untouched', () => {
    const { body } = decodeMailto(buildQuoteMailto({ grossWeight: '1,050 lbs', cbm: 'approx. 3' }));

    expect(body).toContain('- Gross weight: 1,050 lbs');
    expect(body).not.toContain('lbs kg');
    expect(body).toContain('- CBM / volume: approx. 3');
    expect(body).not.toContain('approx. 3 CBM');
  });

  it('reports required progress per visible section', () => {
    const progress = getQuoteSectionProgress({
      transportMode: 'Ocean',
      companyName: 'Acme Trading',
      contactName: 'Jane Lee',
      origin: 'Busan',
    });

    expect(progress.map((step) => step.section)).toEqual(['company', 'route', 'cargo', 'ocean', 'handling']);
    expect(progress.find((step) => step.section === 'company')).toMatchObject({ requiredTotal: 3, requiredDone: 2, complete: false });
    expect(progress.find((step) => step.section === 'route')).toMatchObject({ requiredTotal: 2, requiredDone: 1, complete: false });
    expect(progress.find((step) => step.section === 'cargo')).toMatchObject({ requiredTotal: 1, requiredDone: 0, complete: false });
  });

  it('drops the ocean step for air shipments, matching the visible sections', () => {
    expect(getQuoteSectionProgress({ transportMode: 'Air' }).map((step) => step.section)).toEqual(['company', 'route', 'cargo', 'handling']);
  });

  it('marks a section complete only when every required field is filled, ignoring whitespace', () => {
    const progress = getQuoteSectionProgress({ companyName: 'Acme', contactName: 'Jane', emailOrPhone: '   ' });

    expect(progress.find((step) => step.section === 'company')).toMatchObject({ requiredDone: 2, complete: false });
  });

  it('counts optional entries but not select defaults', () => {
    // shipmentType / cargoNature always hold a value, so counting them would claim
    // the user added something they never touched.
    const progress = getQuoteSectionProgress({ shipmentType: 'FCL', cargoNature: 'General cargo', unNumber: 'UN3481', targetRate: '' });

    expect(progress.find((step) => step.section === 'route')?.filledCount).toBe(0);
    expect(progress.find((step) => step.section === 'cargo')?.filledCount).toBe(0);
    expect(progress.find((step) => step.section === 'handling')).toMatchObject({ requiredTotal: 0, filledCount: 1, complete: true });
  });

  it('prefills special cargo quote context from the service query source', () => {
    const values = getQuoteInitialValues('special-cargo');
    const mailto = decodeMailto(buildQuoteMailto(values));

    expect(values.transportMode).toBe('Not sure');
    expect(values.shipmentType).toBe('Not sure');
    expect(values.specialHandling).toContain('Special cargo review');
    expect(values.specialHandling).toContain('DG');
    expect(values.additionalNotes).toContain('/services/special-cargo-korea');
    expect(mailto.body).toContain('- Enquiry context: Special Cargo Korea');
    expect(mailto.body).toContain('- Transport mode: Not sure');
    expect(mailto.body).toContain('- Special cargo notes: Special cargo review');
  });
});

describe('quote form placeholders (design review F-003, 2026-10-27)', () => {
  // Example values like "Acme Trading Co." and "2.88" looked prefilled while the
  // summary said "Nothing entered yet", and long hints were cut mid-word on a
  // 375px screen. Examples now say so, and format hints live in helper text.
  const singleLine = quoteFormFields.filter((field) => !field.type || field.type === 'email');
  const EXAMPLE_FIELDS = ['companyName', 'contactName', 'emailOrPhone', 'origin', 'destination', 'commodity', 'hsCode', 'packageCount', 'grossWeight', 'dimensions', 'cbm', 'containerQuantity', 'temperatureRange', 'unNumber', 'dgClass', 'targetSchedule', 'pickupPlace'];

  it('marks example values as examples', () => {
    const unmarked = quoteFormFields
      .filter((field) => EXAMPLE_FIELDS.includes(field.name))
      .filter((field) => !field.placeholder.startsWith('e.g. '))
      .map((field) => `${field.name}: ${field.placeholder}`);
    expect(unmarked).toEqual([]);
  });

  it('keeps single-line placeholders short enough to show whole in a 327px mobile field', () => {
    const long = singleLine.filter((field) => field.placeholder.length > 36).map((field) => `${field.name}: ${field.placeholder}`);
    expect(long).toEqual([]);
  });

  it('moves the format hints that used to be cut off into helper text', () => {
    const byName = (name: string) => quoteFormFields.find((field) => field.name === name);
    expect(byName('unNumber')?.helper).toContain('Leave blank for general cargo');
    expect(byName('pickupPlace')?.helper).toContain('PIC name and phone');
    expect(byName('targetSchedule')?.helper).toContain('arrival deadline');
    expect(byName('dimensions')?.helper).toContain('L x W x H');
  });

  it('prefills EXW context from the EXW page without choosing ocean or air for the buyer', () => {
    const values = getQuoteInitialValues('exw-pickup');
    const mailto = decodeMailto(buildQuoteMailto(values));

    expect(values.incoterms).toBe('EXW');
    expect(values.transportMode).toBe('Not sure');
    expect(values.shipmentType).toBe('Not sure');
    expect(values.additionalNotes).toContain('/services/exw-pickup-korea');
    expect(values.additionalNotes).toContain('Nominated consolidator');
    expect(mailto.body).toContain('- Enquiry context: EXW Pickup Korea');
    expect(mailto.body).toContain('- Incoterms: EXW');
    expect(mailto.body).toContain('- Transport mode: Not sure');
  });

  it('ignores unknown service keys', () => {
    expect(getQuoteInitialValues('exw')).toEqual(getQuoteInitialValues(undefined));
    expect(getQuoteInitialValues(['exw-pickup', 'special-cargo']).incoterms).toBe('EXW');
  });
});
