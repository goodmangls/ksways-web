import { describe, expect, it } from 'vitest';
import { homeContent } from './content';
import { privacyPolicyLink } from './i18n';
import { privacyMetadata, privacyPolicies, type PolicyBlock } from './privacy-policy';
import { businessRegistrationNumber, companyName, contactEmail, contactFax, contactTelephone, siteUrl } from './seo';

const { en, kr } = privacyPolicies;
const flat = (value: unknown) => JSON.stringify(value);
const shape = (block: PolicyBlock) => {
  if (block.type === 'table') return `table ${block.columns.length}x${block.rows.length}`;
  return block.type === 'list' ? `list ${block.items.length}` : 'paragraph';
};
const section = (locale: 'en' | 'kr', id: string) => privacyPolicies[locale].sections.find((item) => item.id === id)!;

describe('privacy policy', () => {
  it('has the same twelve sections, tables and lists in both languages', () => {
    expect(en.sections).toHaveLength(12);
    expect(kr.sections.map((item) => item.id)).toEqual(en.sections.map((item) => item.id));
    expect(new Set(en.sections.map((item) => item.id)).size).toBe(12);
    en.sections.forEach((item, index) => {
      expect(item.title).toMatch(new RegExp(`^${index + 1}\\. `));
      expect(kr.sections[index].title).toMatch(new RegExp(`^${index + 1}\\. `));
      const structure = (blocks: PolicyBlock[]) => blocks.map(shape).filter((entry) => entry !== 'paragraph');
      expect(structure(kr.sections[index].blocks), item.id).toEqual(structure(item.blocks));
    });
  });

  it('gives every table row one cell per column', () => {
    for (const policy of [en, kr]) {
      for (const block of policy.sections.flatMap((item) => item.blocks)) {
        if (block.type !== 'table') continue;
        for (const row of block.rows) expect(row).toHaveLength(block.columns.length);
      }
    }
  });

  it('carries no review notes or placeholders onto the public site', () => {
    expect(flat(kr)).not.toMatch(/초안|검토용|【|변호사/);
    expect(flat(en)).not.toMatch(/\bdraft (in|of|version)\b|lawyer|【/i);
  });

  it('states the effective date, the retention period and the officer', () => {
    expect(en.effectiveDate).toBe('1 January 2027');
    expect(kr.effectiveDate).toBe('2027년 1월 1일');
    for (const locale of ['en', 'kr'] as const) {
      expect(flat(section(locale, 'changes'))).toContain(privacyPolicies[locale].effectiveDate);
    }
    expect(flat(section('kr', 'retention'))).toContain('마지막 연락일부터 1년');
    expect(flat(section('en', 'retention'))).toContain('1 year from the last contact');
    expect(flat(section('kr', 'privacy-officer'))).toContain('김상국 대표');
    expect(flat(section('en', 'privacy-officer'))).toContain('S.K. Kim, Representative');
  });

  it('prints the same company details as the rest of the site', () => {
    for (const locale of ['en', 'kr'] as const) {
      const officer = flat(section(locale, 'privacy-officer'));
      for (const value of [contactTelephone, contactFax, contactEmail, companyName, businessRegistrationNumber]) expect(officer).toContain(value);
      expect(officer).toContain(`tel:${contactTelephone.replace(/[^+\d]/g, '')}`);
      expect(officer).toContain(`mailto:${contactEmail}`);
    }
  });

  it('names every company that handles the data, in both the processor and the transfer table', () => {
    for (const locale of ['en', 'kr'] as const) {
      for (const id of ['processors', 'overseas-transfers']) {
        for (const name of ['Vercel Inc.', 'Plus Five Five, Inc.', 'Google Asia Pacific Pte. Ltd.', 'Cal.com, Inc.']) {
          expect(flat(section(locale, id)), `${locale} ${id}`).toContain(name);
        }
      }
    }
  });

  it('says overseas partners receive company information only (owner decision 2026-12-26)', () => {
    expect(flat(section('kr', 'third-parties'))).toContain('회사 정보만 전달하며, 개인정보는 제공하지 않습니다.');
    expect(flat(section('en', 'third-parties'))).toContain('We do not provide personal data to them.');
  });

  it('pairs the two pages through self-canonicals and hreflang', () => {
    const languages = { en: '/privacy', 'ko-KR': '/kr/privacy', 'x-default': '/privacy' };
    expect(privacyMetadata('en').alternates).toEqual({ canonical: '/privacy', languages });
    expect(privacyMetadata('kr').alternates).toEqual({ canonical: '/kr/privacy', languages });
    expect(privacyMetadata('kr').openGraph?.url).toBe(`${siteUrl}/kr/privacy`);
  });

  it('is linked from each footer in its own language, under the name the Korean guideline requires', () => {
    expect(homeContent.kr.footer.privacy).toEqual({ label: '개인정보 처리방침', href: '/kr/privacy' });
    expect(homeContent.en.footer.privacy).toEqual({ label: 'Privacy Policy', href: '/privacy' });
    expect(homeContent.kr.footer.privacy).toBe(privacyPolicyLink.kr);
  });
});
