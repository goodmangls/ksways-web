import { expect, test } from '@playwright/test';

// 개인정보 처리방침 (2026-12-26). 문구 자체는 단위 테스트가 지키고, 여기서는 실제 화면만 본다:
// 좁은 화면에서 표가 옆으로 넘치지 않는지, 모든 페이지에서 한 번에 갈 수 있는지.
const PAGES = [
  { path: '/privacy', table: '4. Provision to third parties' },
  { path: '/kr/privacy', table: '4. 제3자 제공' },
];

for (const { path, table } of PAGES) {
  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`${path} @${width}: nothing runs off the side`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(path);
      const overflow = await page.evaluate(() => {
        const limit = document.documentElement.clientWidth;
        const wide = [...document.querySelectorAll<HTMLElement>('main section[id] *')]
          .filter((el) => !el.closest('.sr-only') && el.getBoundingClientRect().right > limit + 1)
          .map((el) => el.textContent?.slice(0, 40));
        return { page: document.documentElement.scrollWidth - limit, wide };
      });
      expect(overflow).toEqual({ page: 0, wide: [] });
    });
  }

  test(`${path}: tables stack with a label per value on a phone and keep their header row on a desktop`, async ({ page }) => {
    const target = page.getByRole('table', { name: table });
    const label = target.locator('td > span[aria-hidden]').first();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    await expect(label).toBeVisible();
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(label).toBeHidden();
    await expect(target.getByRole('columnheader').first()).toBeVisible();
  });
}

test('every kind of page reaches the policy of its own language from the footer', async ({ page }) => {
  const cases = [
    { from: '/', name: 'Privacy Policy', to: '/privacy' },
    { from: '/services/air-freight-korea', name: 'Privacy Policy', to: '/privacy' },
    { from: '/kr', name: '개인정보 처리방침', to: '/kr/privacy' },
    { from: '/kr/quote', name: '개인정보 처리방침', to: '/kr/privacy' },
  ];
  for (const { from, name, to } of cases) {
    await page.goto(from);
    const link = page.locator('footer').getByRole('link', { name });
    expect((await link.boundingBox())?.height ?? 0, from).toBeGreaterThanOrEqual(44);
    await link.click();
    await expect(page).toHaveURL(new RegExp(`${to}$`));
    await expect(page.getByRole('heading', { level: 1, name })).toBeVisible();
  }
});

test('the contents list jumps to the section, and the language button keeps the reader on the policy', async ({ page }) => {
  await page.goto('/kr/privacy');
  await page.getByRole('navigation', { name: '목차' }).getByRole('link', { name: '6. 국외 이전' }).click();
  await expect(page).toHaveURL(/#overseas-transfers$/);
  await expect(page.getByRole('heading', { name: '6. 국외 이전' })).toBeInViewport();
  await page.goto('/kr/privacy');
  await page.locator('header').getByRole('link', { name: 'Toggle language' }).click();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
