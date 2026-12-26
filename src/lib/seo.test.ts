import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { guidePagePath, guidePages } from './guide-pages';
import { servicePagePath, servicePages } from './service-pages';
import { koreanServicePagePath, koreanServicePages } from './service-pages.kr';
import { homeContent } from './content';
import {
  articleJsonLd,
  breadcrumbJsonLd,
  busanBranchAddress,
  contactFax,
  contactTelephone,
  homeFaqs,
  homeSeo,
  organizationId,
  organizationJsonLd,
  organizationRef,
  registeredOffice,
  resolveBookingUrl,
  serviceJsonLd,
  siteUrl,
} from './seo';

const languages = homeSeo.en.alternates?.languages as Record<string, string>;

describe('KSWAYS technical SEO plumbing', () => {
  it('uses standard Korean hreflang instead of non-standard kr', () => {
    expect(languages.en).toBe('/');
    expect(languages['ko-KR']).toBe('/kr');
    expect(languages.kr).toBeUndefined();
    expect(languages['x-default']).toBe('/');
  });

  it('publishes robots policy with sitemap reference', () => {
    expect(robots()).toMatchObject({
      sitemap: `${siteUrl}/sitemap.xml`,
      host: siteUrl,
    });
  });

  it('includes core homepage, service, and network routes in sitemap', () => {
    const urls = sitemap().map((entry) => entry.url);

    expect(urls).toContain(siteUrl);
    expect(urls).toContain(`${siteUrl}/kr`);
    expect(urls).toContain(`${siteUrl}/services/air-freight-korea`);
    expect(urls).toContain(`${siteUrl}/services/ocean-freight-korea`);
    expect(urls).toContain(`${siteUrl}/services/special-cargo-korea`);
    expect(urls).toContain(`${siteUrl}/services/exw-pickup-korea`);
    expect(urls).toContain(`${siteUrl}/network/korea-agent-network`);
  });

  it('exposes the Korea-gateway frame and 30+ years industry experience in SEO/AEO surfaces without naming benchmark companies', () => {
    const englishSeo = `${homeSeo.en.description} ${homeSeo.en.openGraph?.description} ${organizationJsonLd('en').description} ${homeFaqs.en.map((faq) => faq.answer).join(' ')}`;
    const koreanSeo = `${homeSeo.kr.description} ${homeSeo.kr.openGraph?.description} ${organizationJsonLd('kr').description} ${homeFaqs.kr.map((faq) => faq.answer).join(' ')}`;

    // meta·JSON-LD 는 AI 답변 엔진이 그대로 인용하는 표면이라 지리 주장이 특히 위험하다.
    expect(englishSeo).toContain('Korea gateway');
    expect(englishSeo).not.toContain('Northeast Asia');
    expect(englishSeo).not.toContain('China');
    expect(englishSeo).not.toContain('Japan');
    expect(englishSeo).toContain('30+ years');
    expect(englishSeo).toContain('industry experience');
    expect(englishSeo).toContain('airline cargo');
    expect(englishSeo).toContain('express logistics');
    expect(englishSeo).toContain('shipping line operations');
    expect(englishSeo).not.toContain('Korean Air');
    expect(englishSeo).not.toContain('Asiana Airlines');
    expect(englishSeo).not.toContain('FedEx');
    expect(englishSeo).toContain('global freight forwarders');
    expect(englishSeo).not.toMatch(/English default/i);
    expect(englishSeo).not.toMatch(/English website/i);
    expect(englishSeo).not.toMatch(/Western/i);
    expect(englishSeo).not.toMatch(/language barrier/i);
    expect(englishSeo).not.toContain('English-first');
    expect(koreanSeo).toContain('글로벌 노선');
    expect(koreanSeo).not.toContain('동북아');
    expect(koreanSeo).not.toContain('중국');
    expect(koreanSeo).not.toContain('일본');
    expect(koreanSeo).toContain('30년 이상');
    // 페이지별 metadata 가 rootMetadata 를 덮으므로, 네트워크 회원 자격은 홈 설명·공유 미리보기에 직접 있어야 한다
    for (const locale of ['en', 'kr'] as const) {
      for (const text of [homeSeo[locale].description, homeSeo[locale].openGraph?.description, homeSeo[locale].twitter?.description]) {
        expect(text).toContain('WCA');
        expect(text).toContain('MPL');
        expect(text).toContain('EAN');
      }
    }
    // 국문은 영어 혼용 없이 '업계 경력'으로 쓴다(2026-12-22). 30년은 회사 연혁이 아니라 업계 경력이다.
    expect(koreanSeo).toContain('업계 경력');
    expect(koreanSeo).not.toContain('Industry Experience');
    expect(koreanSeo).toContain('항공화물');
    expect(koreanSeo).toContain('특송 물류');
    expect(koreanSeo).not.toContain('대한항공');
    expect(koreanSeo).not.toContain('아시아나항공');
    expect(koreanSeo).not.toContain('페덱스');
  });

  it('exposes the representative telephone and fax number in structured organization data', () => {
    expect(contactTelephone).toBe('+82 2 6961 5778');
    expect(contactFax).toBe('+82 2 6961 5765');
    expect(organizationJsonLd('en')).toMatchObject({ telephone: '+82 2 6961 5778', faxNumber: '+82 2 6961 5765' });
    expect(organizationJsonLd('kr')).toMatchObject({ telephone: '+82 2 6961 5778', faxNumber: '+82 2 6961 5765' });
    // Legal entity as registered (supplied by KSWAYS 2026-11-01). Owner decision 2026-12-26: the
    // brand is `KSWAYS`; the earlier spelling stays as an alternate name for search engines only.
    for (const locale of ['en', 'kr'] as const) {
      expect(organizationJsonLd(locale)).toMatchObject({
        name: 'KSWAYS CO.,LTD.',
        legalName: 'KSWAYS CO.,LTD.',
        alternateName: ['KSWAYS', 'KS WAYS'],
        taxID: '196-81-01177',
        foundingDate: '2018-03-19',
      });
    }
    expect(organizationRef().name).toBe('KSWAYS CO.,LTD.');
  });

  describe('structured data graph (SEO-3)', () => {
    it('gives the Organization one @id for both locales, an absolute logo, and the verified Seoul office only', () => {
      for (const locale of ['en', 'kr'] as const) {
        const org = organizationJsonLd(locale);
        expect(org['@id']).toBe('https://ksways.co/#organization');
        expect(org.logo).toMatchObject({ '@type': 'ImageObject', url: 'https://ksways.co/assets/ksways-logo-color.png' });
        expect(org.address).toEqual({
          '@type': 'PostalAddress',
          streetAddress: 'RM 909, Gangseo IT Valley, 82, Hwagok-ro 68-gil, Gangseo-gu',
          addressLocality: 'Seoul',
          postalCode: '07566',
          addressCountry: 'KR',
        });
        // The Busan branch is a department, never the registered address.
        expect(org.department).toEqual([
          { '@type': 'Organization', name: 'KSWAYS CO.,LTD. Busan Branch', address: { '@type': 'PostalAddress', streetAddress: '#1606, A-dong, 97, Centum jungang-ro, Haeundae-gu', addressLocality: 'Busan', postalCode: '48058', addressCountry: 'KR' } },
        ]);
        // Owner TODO: no sameAs until the URLs are confirmed.
        expect(JSON.stringify(org)).not.toMatch(/sameAs/);
      }
      // The address in the schema must be the one the footer shows.
      const { streetAddress, addressLocality, postalCode } = registeredOffice;
      expect(homeContent.en.footer.address).toEqual([streetAddress, `${addressLocality} ${postalCode}, Republic of Korea`]);
      expect(homeContent.en.footer.branch.lines).toEqual([busanBranchAddress.streetAddress, `${busanBranchAddress.addressLocality} ${busanBranchAddress.postalCode}, Republic of Korea`]);
      // The Korean footer writes the same postal codes in front of the Korean addresses.
      expect(homeContent.kr.footer.address[0]).toContain(`(${postalCode})`);
      expect(homeContent.kr.footer.branch.lines[0]).toContain(`(${busanBranchAddress.postalCode})`);
    });

    it('points Service providers and Article publishers at the Organization @id', () => {
      expect(serviceJsonLd({ name: 'x', description: 'y', url: siteUrl }).provider).toEqual(organizationRef());
      const article = articleJsonLd({ headline: 'h', description: 'd', url: `${siteUrl}/guides/x`, datePublished: '2026-12-23', dateModified: '2026-12-23' });
      expect(article.author['@id']).toBe(organizationId);
      expect(article.publisher['@id']).toBe(organizationId);
      expect(article.mainEntityOfPage).toBe(`${siteUrl}/guides/x`);
      expect(article).not.toHaveProperty('image');
      expect(article.publisher.logo.url).toBe('https://ksways.co/assets/ksways-logo-color.png');
    });

    it('keeps personal and quote data out of the RFQ log template and the funnel event spec', () => {
      // Exact column list: a new column has to be added here on purpose, after a privacy check.
      const [header, example] = readFileSync(join(process.cwd(), 'docs/seo/rfq-log-template.csv'), 'utf8').split('\n');
      expect(header.split(',')).toEqual([
        'rfq_id', 'received_date', 'channel', 'first_touch_page', 'service', 'mode', 'incoterms_rule', 'origin_region',
        'destination_region', 'cargo_class', 'first_reply_date', 'first_reply_hours', 'status', 'quoted_date', 'outcome',
        'outcome_reason', 'notes',
      ]);
      expect(example).toMatch(/no names, contacts, prices, rates, cargo details or quote contents/);
      const kpi = readFileSync(join(process.cwd(), 'docs/seo/monthly-kpi-template.md'), 'utf8');
      // Exact allow-list per event: any new property has to be added here on purpose.
      const events = Object.fromEntries(
        [...kpi.matchAll(/\| `(quote_[a-z_]+)` \| [^|]+ \| ([^|]+) \|/g)].map((match) => [match[1], [...match[2].matchAll(/`([a-z_]+)`(?! \/|\))/g)].map((m) => m[1]).filter((p) => !['default', 'gmail', 'outlook', 'copy', 'none'].includes(p))]),
      );
      expect(events).toEqual({
        quote_cta_click: ['page_path', 'locale', 'service_key'],
        quote_form_view: ['locale', 'service_key'],
        quote_email_option: ['locale', 'service_key', 'option'],
      });
    });

    it('builds breadcrumbs with a URL on every item', () => {
      const trail = breadcrumbJsonLd([
        { name: 'Home', url: siteUrl },
        { name: 'Page', url: `${siteUrl}/services/x` },
      ]);
      expect(trail.itemListElement).toEqual([
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Page', item: `${siteUrl}/services/x` },
      ]);
    });
  });

  it('accepts only https booking URLs and treats blanks as unset', () => {
    expect(resolveBookingUrl('https://cal.com/ksways/30min')).toBe('https://cal.com/ksways/30min');
    expect(resolveBookingUrl('  https://cal.com/ksways/30min  ')).toBe('https://cal.com/ksways/30min');
    expect(resolveBookingUrl(undefined)).toBeUndefined();
    expect(resolveBookingUrl('   ')).toBeUndefined();
    expect(resolveBookingUrl('http://cal.com/ksways')).toBeUndefined();
    expect(resolveBookingUrl('javascript:alert(1)')).toBeUndefined();
    expect(resolveBookingUrl('cal.com/ksways')).toBeUndefined();
    // A missing slash parses leniently; the normalized href must come back, never the raw text,
    // or the browser resolves it as a relative path on ksways.co.
    expect(resolveBookingUrl('https:/cal.com/ksways/30min')).toBe('https://cal.com/ksways/30min');
  });

  describe('indexing regression guard', () => {
    afterEach(() => {
      vi.useRealTimers();
    });

    // The live, indexed URL set. Removing or renaming one loses its search history, so a change here
    // needs a redirect (301/308) to the closest page, not just an edit to this list.
    const indexedPaths = [
      '',
      '/kr',
      '/quote',
      '/kr/quote',
      '/privacy',
      '/kr/privacy',
      '/services/air-freight-korea',
      '/services/ocean-freight-korea',
      '/services/special-cargo-korea',
      '/services/exw-pickup-korea',
      '/services/incoterms-korea',
      '/network/korea-agent-network',
      '/kr/services/air-freight-korea',
      '/kr/services/ocean-freight-korea',
      '/guides/appoint-korea-origin-forwarder',
      '/guides/lcl-nominated-consolidator-korea',
      '/guides/ship-korean-cosmetics-overseas',
    ];

    it('lists exactly the indexed URLs, once each', () => {
      const urls = sitemap().map((entry) => entry.url);
      expect(urls).toEqual(indexedPaths.map((path) => `${siteUrl}${path}`));
      expect(new Set(urls).size).toBe(urls.length);
    });

    it('never stamps lastmod with the build time', () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2027-03-01T00:00:00Z'));
      const first = sitemap();
      vi.setSystemTime(new Date('2028-07-15T00:00:00Z'));
      expect(sitemap()).toEqual(first);
    });

    it('writes lastmod as a content date (YYYY-MM-DD) taken from the page data', () => {
      for (const entry of sitemap()) {
        if (entry.lastModified === undefined) continue;
        expect(entry.lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(Number.isNaN(Date.parse(String(entry.lastModified)))).toBe(false);
      }
      for (const page of servicePages) {
        expect(sitemap().find((entry) => entry.url === `${siteUrl}${servicePagePath(page.slug)}`)?.lastModified).toBe(page.contentUpdated);
      }
      for (const page of guidePages) {
        expect(sitemap().find((entry) => entry.url === `${siteUrl}${guidePagePath(page.slug)}`)?.lastModified).toBe(page.contentUpdated);
      }
    });

    it('lets every crawler in and points to the sitemap', () => {
      expect(robots().rules).toEqual({ userAgent: '*', allow: '/' });
    });

    it('gives every service page a self-canonical, and hreflang only where a Korean twin exists', () => {
      for (const page of servicePages) {
        const path = servicePagePath(page.slug);
        expect(page.meta.alternates?.canonical).toBe(path);
        const korean = koreanServicePages.find((twin) => koreanServicePagePath(twin.slug) === `/kr${path}`);
        expect(page.meta.alternates?.languages, path).toEqual(
          korean ? { en: path, 'ko-KR': `/kr${path}`, 'x-default': path } : undefined,
        );
        expect(page.meta.openGraph?.url).toBe(`${siteUrl}${servicePagePath(page.slug)}`);
      }
    });

    it('pairs every Korean service page with its English page, both ways', () => {
      expect(koreanServicePages.map((page) => page.slug)).toEqual(['air-freight-korea', 'ocean-freight-korea']);
      for (const page of koreanServicePages) {
        const path = koreanServicePagePath(page.slug);
        expect(page.meta.alternates?.canonical).toBe(path);
        expect(page.meta.openGraph?.url).toBe(`${siteUrl}${path}`);
        const english = servicePages.find((twin) => `/kr${servicePagePath(twin.slug)}` === path)!;
        expect(page.meta.alternates?.languages).toEqual(english.meta.alternates?.languages);
        expect(page.meta.alternates?.languages).toBeDefined();
        expect(sitemap().find((entry) => entry.url === `${siteUrl}${path}`)?.lastModified).toBe(page.contentUpdated);
      }
    });

    it('gives every guide a self-canonical under /guides and no hreflang', () => {
      for (const page of guidePages) {
        expect(page.meta.alternates?.canonical).toBe(guidePagePath(page.slug));
        expect(page.meta.alternates?.languages).toBeUndefined();
        expect(page.meta.openGraph?.url).toBe(`${siteUrl}${guidePagePath(page.slug)}`);
      }
    });

    it('pairs the home pages with each other through hreflang and self-canonicals', () => {
      expect(homeSeo.en.alternates?.canonical).toBe('/');
      expect(homeSeo.kr.alternates?.canonical).toBe('/kr');
      expect(homeSeo.kr.alternates?.languages).toEqual(homeSeo.en.alternates?.languages);
    });
  });
});

describe('network memberships in the Organization JSON-LD', () => {
  it('lists WCA, MPL and EAN Networks in that order for both locales', () => {
    for (const locale of ['en', 'kr'] as const) {
      const memberOf = (organizationJsonLd(locale) as { memberOf: { name: string; url: string }[] }).memberOf;
      expect(memberOf.map((org) => org.name)).toEqual(['WCA Inter Global', 'MarcoPoloLine Group (MPL)', 'EAN Networks']);
      expect(memberOf[2].url).toBe('https://www.ean-network.com');
    }
  });
});
