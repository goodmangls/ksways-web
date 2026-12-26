import { expect, test, type Page } from '@playwright/test';

// 라이트/다크 테마 회귀 (2026-12-23, UX 개선 2단계).
//  - 첫 방문은 OS 가 다크여도 라이트
//  - 고른 테마는 새로고침·페이지 이동·언어 전환 후에도 유지
//  - 저장된 다크는 첫 페인트 전에 적용(깜빡임 없음)
//  - 로고는 테마마다 맞는 판 하나만 보인다(라이트: 컬러 KSWAYS·진한 단색 WCA/MPL/EAN, 다크: 흰색판)
// 헤더는 히어로 <section> 안에 있어 banner 랜드마크가 아니다 — 'header' 로 찾는다.

const PAPER = 'rgb(244, 247, 246)';
const DARK_SURFACE = 'rgb(3, 29, 32)';

const html = (page: Page) => page.locator('html');
const headerToggle = (page: Page, name = 'Dark mode') => page.locator('header').getByRole('button', { name });

/** The src of every visible logo in the header and footer. */
async function visibleLogoSources(page: Page) {
  return page.locator('header img, footer img').evaluateAll((images) =>
    images
      .filter((img) => getComputedStyle(img).display !== 'none' && (img as HTMLImageElement).getBoundingClientRect().width > 0)
      .map((img) => decodeURIComponent((img as HTMLImageElement).currentSrc || (img as HTMLImageElement).src)),
  );
}

test.describe('first visit', () => {
  // The brief: light even when the operating system asks for dark.
  test.use({ colorScheme: 'dark' });

  test('is light even with a dark OS, with the colour KSWAYS logo and ink network marks', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(html(page)).not.toHaveAttribute('data-theme', /.+/);
    await expect(page.locator('body')).toHaveCSS('background-color', PAPER);
    await expect(headerToggle(page)).toHaveAttribute('aria-pressed', 'false');

    const sources = await visibleLogoSources(page);
    expect(sources.some((src) => src.includes('ksways-logo-color.png'))).toBe(true);
    expect(sources.some((src) => src.includes('wcaworld-logo-dark.svg'))).toBe(true);
    expect(sources.some((src) => src.includes('mpl-logo-dark.svg'))).toBe(true);
    expect(sources.some((src) => src.includes('ean-logo-dark.svg'))).toBe(true);
    expect(sources.filter((src) => /-white\.svg|ksways-logo-reverse/.test(src))).toEqual([]);
  });
});

test('a dark choice survives reload, page moves and the language switch', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await headerToggle(page).click();
  await expect(html(page)).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('body')).toHaveCSS('background-color', DARK_SURFACE);
  await expect(headerToggle(page)).toHaveAttribute('aria-pressed', 'true');

  const sources = await visibleLogoSources(page);
  expect(sources.some((src) => src.includes('ksways-logo-reverse.png'))).toBe(true);
  expect(sources.some((src) => src.includes('wcaworld-logo-white.svg'))).toBe(true);
  expect(sources.filter((src) => /-dark\.svg|ksways-logo-color/.test(src))).toEqual([]);

  await page.reload();
  await expect(html(page)).toHaveAttribute('data-theme', 'dark');

  await page.locator('header').getByRole('link', { name: 'Get a Quote' }).click();
  await expect(page).toHaveURL(/\/quote$/);
  await expect(html(page)).toHaveAttribute('data-theme', 'dark');

  // (en) → (kr) is a different root layout, so this is a full document load.
  await page.locator('header').getByRole('link', { name: 'Toggle language' }).click();
  await expect(page).toHaveURL(/\/kr\/quote$/);
  await expect(html(page)).toHaveAttribute('lang', 'ko-KR');
  await expect(html(page)).toHaveAttribute('data-theme', 'dark');

  await headerToggle(page, '다크 모드').click();
  await expect(html(page)).not.toHaveAttribute('data-theme', /.+/);
  await page.goto('/');
  await expect(html(page)).not.toHaveAttribute('data-theme', /.+/);
});

test('a stored dark theme is on <html> before the first frame (no light flash)', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => localStorage.setItem('ks-theme', 'dark'));
  // Runs before the document parses. The first animation frame comes before the first
  // paint, so whatever data-theme holds then is what the visitor first sees.
  await page.addInitScript(() => {
    requestAnimationFrame(() => {
      (window as unknown as { __firstFrameTheme: string | null }).__firstFrameTheme = document.documentElement.getAttribute('data-theme');
    });
  });
  await page.reload();
  await expect.poll(() => page.evaluate(() => (window as unknown as { __firstFrameTheme?: string | null }).__firstFrameTheme)).toBe('dark');
});

test('works from the keyboard and shows the focus ring', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const toggle = headerToggle(page);
  await toggle.focus();
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(html(page)).toHaveAttribute('data-theme', 'dark');
  await page.keyboard.press('Space');
  await expect(html(page)).not.toHaveAttribute('data-theme', /.+/);
});

for (const width of [320, 390]) {
  test(`below 425px the toggle lives in the menu and the header does not overflow @ ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 700 });
    await page.goto('/');
    await expect(headerToggle(page)).toBeHidden();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);

    await page.locator('header').getByRole('button', { name: 'Menu' }).click();
    const row = page.locator('#mobile-nav-menu').getByRole('button', { name: 'Dark mode' });
    await expect(row).toBeVisible();
    const box = await row.boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
    await row.click();
    await expect(html(page)).toHaveAttribute('data-theme', 'dark');
  });
}

test('from 425px the toggle sits beside the language button', async ({ page }) => {
  await page.setViewportSize({ width: 430, height: 700 });
  await page.goto('/');
  const toggle = headerToggle(page);
  await expect(toggle).toBeVisible();
  const box = await toggle.boundingBox();
  expect(box!.width).toBeGreaterThanOrEqual(44);
  expect(box!.height).toBeGreaterThanOrEqual(44);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(430);
});
