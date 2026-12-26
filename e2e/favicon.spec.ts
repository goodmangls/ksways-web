import { expect, test } from '@playwright/test';
import { SMOKE_PAGES } from './pages';

// Icons are Next.js file conventions in src/app, above the (en) and (kr) root layouts.
// Moving them into one route group would silently drop them from the other language.

for (const { path } of SMOKE_PAGES) {
  test(`${path}: links the tab icon and the iPhone home screen icon`, async ({ page, request }) => {
    await page.goto(path);
    const links = await page
      .locator('head link[rel="icon"], head link[rel="apple-touch-icon"]')
      .evaluateAll((els) => els.map((el) => ({ rel: el.getAttribute('rel'), sizes: el.getAttribute('sizes'), href: el.getAttribute('href') ?? '' })));

    expect(links.map(({ rel, sizes }) => `${rel} ${sizes}`).sort()).toEqual([
      'apple-touch-icon 180x180',
      'icon 192x192',
      'icon 48x48',
    ]);
    for (const { href } of links) {
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
      expect(response.headers()['content-type'], href).toMatch(/^image\//);
    }
  });
}

// Browsers and crawlers also ask for this path without reading the page.
test('/favicon.ico answers with an icon', async ({ request }) => {
  const response = await request.get('/favicon.ico');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toMatch(/icon/);
});
