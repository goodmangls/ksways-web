import { expect, test, type Page } from '@playwright/test';

// Cal.com 떠 있는 상담 버튼이 첫 화면 실적 띠·견적서 CTA 를 가리지 않는지 (2026-12-22).
// 버튼은 NEXT_PUBLIC_KSWAYS_BOOKING_URL 이 cal.com 일 때만 빌드에 들어간다. CI 빌드에는 값이 없어
// "설정 없음" 경로만 돈다. 설정 경로는 로컬에서 값을 넣고 빌드해 확인한다:
//   NEXT_PUBLIC_KSWAYS_BOOKING_URL=https://cal.com/<user>/<event> npm run build && npm run start
const configured = Boolean(process.env.NEXT_PUBLIC_KSWAYS_BOOKING_URL?.includes('cal.com'));

async function calButtonBox(page: Page) {
  const host = page.locator('cal-floating-button');
  // 임베드는 window load 뒤에 붙는다(lazyOnload) — 느린 환경을 감안해 넉넉히 기다린다.
  await expect(host).toHaveCount(1, { timeout: 40_000 });
  return host.evaluate((element) => {
    if (getComputedStyle(element).display === 'none') return null;
    const button = element.shadowRoot?.querySelector('button');
    const rect = button?.getBoundingClientRect();
    return rect && rect.width > 0 ? { x: rect.x, y: rect.y, width: rect.width, height: rect.height } : null;
  });
}

test.describe('without a Cal.com booking URL', () => {
  test.skip(configured, 'build has a booking URL');

  test('loads no booking widget', async ({ page }) => {
    for (const path of ['/', '/kr/quote']) {
      await page.goto(path);
      await page.waitForLoadState('load');
      await expect(page.locator('cal-floating-button')).toHaveCount(0);
      await expect(page.locator('script#cal-floating-button')).toHaveCount(0);
    }
  });
});

test.describe('with a Cal.com booking URL', () => {
  test.skip(!configured, 'set NEXT_PUBLIC_KSWAYS_BOOKING_URL at build time to run');
  test.setTimeout(90_000);

  for (const viewport of [
    { width: 1440, height: 900 },
    { width: 390, height: 700 },
  ]) {
    test(`stays off the hero proof strip and appears after it at ${viewport.width}px`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto('/');
      expect(await calButtonBox(page)).toBeNull();

      await page.locator('#services').scrollIntoViewIfNeeded();
      await expect.poll(() => calButtonBox(page), { timeout: 15_000 }).not.toBeNull();
      const box = (await calButtonBox(page))!;
      // 실제로 눌리는 버튼인지 — 다른 요소가 덮고 있지 않다.
      const hit = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.tagName.toLowerCase(), { x: box.x + box.width / 2, y: box.y + box.height / 2 });
      expect(hit).toBe('cal-floating-button');
    });
  }

  test('is hidden on both quote forms, which carry their own booking link', async ({ page }) => {
    for (const path of ['/quote', '/kr/quote']) {
      await page.goto(path);
      expect(await calButtonBox(page)).toBeNull();
      await page.mouse.wheel(0, 2000);
      expect(await calButtonBox(page)).toBeNull();
    }
  });

  test('keyboard focus is never hidden behind the button', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    // 문의 섹션(#contact)이 보이면 버튼이 숨으므로, 그보다 위인 서비스 목록에서 시작한다.
    await page.locator('#services').scrollIntoViewIfNeeded();
    await expect.poll(() => calButtonBox(page), { timeout: 15_000 }).not.toBeNull();
    for (let i = 0; i < 25; i += 1) {
      await page.keyboard.press('Tab');
      // 버튼은 문의 섹션이 보이면 숨으므로 매번 다시 잰다. 포커스가 버튼 자신이면 건너뛴다.
      const box = await calButtonBox(page);
      const focused = await page.evaluate(() => {
        const active = document.activeElement;
        if (!active || active.tagName === 'CAL-FLOATING-BUTTON') return null;
        const rect = active.getBoundingClientRect();
        return { x: rect.x, y: rect.y, right: rect.right, bottom: rect.bottom };
      });
      if (!focused || !box) continue;
      const overlaps = focused.right > box.x && focused.x < box.x + box.width && focused.bottom > box.y && focused.y < box.y + box.height;
      expect(overlaps, `focus step ${i}`).toBe(false);
    }
  });
});
