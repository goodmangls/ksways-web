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

  expect(html).toContain('Overseas buyers can appoint KS WAYS as their Korea-side forwarder under EXW');
  expect(html).toContain('Can I appoint a freight forwarder in Korea if I have already nominated my LCL consolidator?');
  expect(html).toContain('Already have an LCL booking?');
  expect(html).toContain('href="/quote?service=exw-pickup"');
  expect(html).toContain('href="/services/incoterms-korea"');

  const jsonLd = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  const faq = jsonLd.find((item) => item['@type'] === 'FAQPage');
  expect(faq?.mainEntity[0].name).toBe('Can I appoint a freight forwarder in Korea if I have already nominated my LCL consolidator?');
  expect(jsonLd.some((item) => item['@type'] === 'Service')).toBe(true);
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
