import { expect, test } from '@playwright/test';

const PATH = '/kr/services/ocean-freight-korea';

test('Korean home and footer lead to the Korean ocean page, and the toggle pairs it with the English one', async ({ page }) => {
  await page.goto('/kr');
  await expect(page.locator('footer').getByRole('link', { name: '해상 운송', exact: true })).toHaveAttribute('href', PATH);
  await page.locator(`#services a[href="${PATH}"]`).first().click();
  await expect(page).toHaveURL(new RegExp(`${PATH}$`));
  await expect(page.locator('html')).toHaveAttribute('lang', 'ko-KR');

  await page.locator('header').getByRole('link', { name: 'Toggle language' }).click();
  await expect(page).toHaveURL(/\/services\/ocean-freight-korea$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.locator('header').getByRole('link', { name: 'Toggle language' }).click();
  await expect(page).toHaveURL(new RegExp(`${PATH}$`));
});

test('a service without a Korean page is a 404 under /kr, not an English page in disguise', async ({ request }) => {
  expect((await request.get('/kr/services/air-freight-korea')).status()).toBe(404);
});

test('the quote button is on the first screen of a short phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto(PATH);
  await expect(page.locator('#hero-quote')).toBeInViewport({ ratio: 1 });
});

for (const width of [320, 390, 768, 1024, 1440]) {
  test(`the responsibility table fits at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(PATH);
    const table = page.getByRole('table', { name: '화주가 할 일과 KSWAYS가 할 일' });
    await expect(table.getByRole('row')).toHaveCount(6);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    const box = (await table.boundingBox())!;
    expect(box.x + box.width).toBeLessThanOrEqual(width);
  });
}
