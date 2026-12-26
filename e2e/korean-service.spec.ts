import { expect, test } from '@playwright/test';

const PAGES = [
  { slug: 'air-freight-korea', link: '항공 운송' },
  { slug: 'ocean-freight-korea', link: '해상 운송' },
];

for (const { slug, link } of PAGES) {
  const path = `/kr/services/${slug}`;

  test(`Korean home and footer lead to ${path}, and the toggle pairs it with the English page`, async ({ page }) => {
    await page.goto('/kr');
    await expect(page.locator('footer').getByRole('link', { name: link, exact: true })).toHaveAttribute('href', path);
    await page.locator(`#services a[href="${path}"]`).first().click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await expect(page.locator('html')).toHaveAttribute('lang', 'ko-KR');

    await page.locator('header').getByRole('link', { name: 'Toggle language' }).click();
    await expect(page).toHaveURL(new RegExp(`(?<!/kr)/services/${slug}$`));
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.locator('header').getByRole('link', { name: 'Toggle language' }).click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
  });

  test(`the quote button is on the first screen of a short phone on ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 700 });
    await page.goto(path);
    await expect(page.locator('#hero-quote')).toBeInViewport({ ratio: 1 });
  });

  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`every table on ${path} fits at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      await expect(page.getByRole('table', { name: '화주가 할 일과 KSWAYS가 할 일' }).getByRole('row')).toHaveCount(6);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      // Cells too: a long word can spill out of a fixed-width column without widening the page.
      const spills = await page.locator('main table').evaluateAll((tables) =>
        tables.flatMap((table) =>
          [table, ...table.querySelectorAll('td, tbody th')]
            .filter((node) => node.scrollWidth > node.clientWidth + 1 || node.getBoundingClientRect().right > window.innerWidth + 0.5)
            .map((node) => node.textContent?.slice(0, 40)),
        ),
      );
      expect(spills).toEqual([]);
    });
  }
}

test('a service without a Korean page is a 404 under /kr, not an English page in disguise', async ({ request }) => {
  expect((await request.get('/kr/services/special-cargo-korea')).status()).toBe(404);
});
