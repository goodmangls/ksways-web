import { expect, test } from '@playwright/test';
import { SMOKE_PAGES } from './pages';

// Indexing regression guard on the server-rendered HTML, read with `request` so no JavaScript runs:
// this is what a crawler sees first. Unit tests (seo.test.ts) pin the metadata objects; this checks
// that Next actually renders them into the document.
const siteUrl = 'https://ksways.co';

function linkHref(html: string, rel: string): string[] {
  const pattern = new RegExp(`<link[^>]*rel="${rel}"[^>]*>`, 'g');
  return [...html.matchAll(pattern)].map((match) => /href="([^"]+)"/.exec(match[0])?.[1] ?? '');
}

for (const { path } of SMOKE_PAGES) {
  test(`${path} answers 200 with a self-canonical in the initial HTML`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(linkHref(html, 'canonical')).toEqual([`${siteUrl}${path === '/' ? '' : path}`]);
  });
}

test('only the pages with a real Korean twin carry hreflang, with matching language codes', async ({ request }) => {
  const absolute = (path: string) => `${siteUrl}${path === '/' ? '' : path}`;
  const pair = (en: string, ko: string) => ({ en: absolute(en), 'ko-KR': absolute(ko), 'x-default': absolute(en) });
  const paired: Record<string, Record<string, string>> = {
    '/': pair('/', '/kr'),
    '/kr': pair('/', '/kr'),
    '/quote': pair('/quote', '/kr/quote'),
    '/kr/quote': pair('/quote', '/kr/quote'),
    '/privacy': pair('/privacy', '/kr/privacy'),
    '/kr/privacy': pair('/privacy', '/kr/privacy'),
    '/services/air-freight-korea': pair('/services/air-freight-korea', '/kr/services/air-freight-korea'),
    '/kr/services/air-freight-korea': pair('/services/air-freight-korea', '/kr/services/air-freight-korea'),
    '/services/ocean-freight-korea': pair('/services/ocean-freight-korea', '/kr/services/ocean-freight-korea'),
    '/kr/services/ocean-freight-korea': pair('/services/ocean-freight-korea', '/kr/services/ocean-freight-korea'),
  };
  for (const { path } of SMOKE_PAGES) {
    const html = await (await request.get(path)).text();
    const alternates = Object.fromEntries(
      [...html.matchAll(/<link[^>]*rel="alternate"[^>]*>/g)]
        .map((match) => [/hrefLang="([^"]+)"/.exec(match[0])?.[1], /href="([^"]+)"/.exec(match[0])?.[1]])
        .filter(([lang]) => lang),
    );
    // A page without a Korean twin must not claim a translation that does not exist.
    expect(alternates, path).toEqual(paired[path] ?? {});
  }
});

test('the EXW page answers, links and asks for a quote without JavaScript', async ({ request }) => {
  const html = await (await request.get('/services/exw-pickup-korea')).text();

  expect(html).toContain('Overseas buyers can appoint KSWAYS as their Korea-side forwarder under EXW');
  expect(html).toContain('Can I appoint a freight forwarder in Korea if I have already nominated my LCL consolidator?');
  expect(html).toContain('Already have an LCL booking?');
  expect(html).toContain('href="/quote?service=exw-pickup"');
  expect(html).toContain('href="/services/incoterms-korea"');

  const jsonLd = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  const faq = jsonLd.find((item) => item['@type'] === 'FAQPage');
  expect(faq?.mainEntity[0].name).toBe('Can I appoint a freight forwarder in Korea if I have already nominated my LCL consolidator?');
  expect(jsonLd.some((item) => item['@type'] === 'Service')).toBe(true);
  expect(jsonLd.find((item) => item['@type'] === 'Service')?.provider['@id']).toBe('https://ksways.co/#organization');
  expect(jsonLd.some((item) => item['@type'] === 'BreadcrumbList')).toBe(true);
});

test('both home pages emit the same Organization node with logo and address', async ({ request }) => {
  for (const path of ['/', '/kr']) {
    const html = await (await request.get(path)).text();
    const jsonLd = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
    const org = jsonLd.find((item) => item['@type'] === 'Organization');
    expect(org?.['@id'], path).toBe('https://ksways.co/#organization');
    expect(org?.logo?.url, path).toBe('https://ksways.co/assets/ksways-logo-color.png');
    expect(org?.address?.addressLocality, path).toBe('Seoul');
  }
});

test('each guide renders its answer, FAQ schema without a Service claim, and links in the initial HTML', async ({ request }) => {
  const guides = [
    { path: '/guides/appoint-korea-origin-forwarder', answer: 'To appoint a Korea origin forwarder, the party that contracts the main carriage', link: '/services/exw-pickup-korea' },
    { path: '/guides/lcl-nominated-consolidator-korea', answer: 'the origin task is to get the supplier’s cargo to that consolidator’s CFS', link: '/services/ocean-freight-korea' },
    { path: '/guides/ship-korean-cosmetics-overseas', answer: 'Before cosmetics leave Korea, three things need to be settled', link: '/services/special-cargo-korea' },
  ];
  for (const guide of guides) {
    const html = await (await request.get(guide.path)).text();
    expect(html, guide.path).toContain(guide.answer);
    expect(html, guide.path).toContain(`href="${guide.link}"`);
    // The in-page CTA itself, not just the header link, must be the plain quote route.
    const cta = /<a[^>]*href="([^"]*)"[^>]*>Send shipment details/.exec(html);
    expect(cta?.[1], guide.path).toBe('/quote');

    const jsonLd = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
    expect(jsonLd.map((item) => item['@type']), guide.path).toEqual(['Article', 'BreadcrumbList', 'FAQPage']);
    expect(jsonLd.some((item) => item['@type'] === 'Service'), guide.path).toBe(false);
  }
  // The service pages point back, so no guide is an orphan.
  expect(await (await request.get('/services/exw-pickup-korea')).text()).toContain('href="/guides/lcl-nominated-consolidator-korea"');
  expect(await (await request.get('/services/special-cargo-korea')).text()).toContain('href="/guides/ship-korean-cosmetics-overseas"');
});

test('every sitemap URL resolves, and robots points to the sitemap', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  expect(urls.length).toBe(SMOKE_PAGES.length);
  for (const url of urls) {
    const path = url.replace(siteUrl, '') || '/';
    expect((await request.get(path)).status(), url).toBe(200);
  }
  expect(sitemap).not.toMatch(/<lastmod>[^<]*T\d{2}:\d{2}/); // a date, never a build timestamp

  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain(`Sitemap: ${siteUrl}/sitemap.xml`);
});

test('the EXW quote link carries EXW and keeps the mode open, also after the language switch', async ({ page }) => {
  await page.goto('/quote?service=exw-pickup');
  await expect(page.locator('[name="incoterms"]')).toHaveValue('EXW');
  await expect(page.getByRole('button', { name: /^Not sure/ })).toHaveAttribute('aria-pressed', 'true');

  await page.locator('header').getByRole('link', { name: 'Toggle language' }).click();
  await expect(page).toHaveURL(/\/kr\/quote$/);
  await expect(page.locator('[name="incoterms"]')).toHaveValue('EXW');
});
