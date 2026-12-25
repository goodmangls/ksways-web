import { expect, test } from '@playwright/test';

// 헤더는 히어로 <section> 안에 있어 banner 랜드마크가 아니다 — 'header' 로 찾는다.

// 언어 유지와 꼬리말 링크 회귀 (2026-12-22).
//  - 국문 홈의 견적 버튼이 영문 /quote 로 가던 문제
//  - 상세 페이지·견적서의 꼬리말이 그 페이지에 없는 '#company' 로 가던 문제
//  - 견적서 언어를 바꾸면 입력이 사라지던 문제

test('Korean home sends every quote CTA to the Korean quote form', async ({ page }) => {
  await page.goto('/kr');
  const quoteLinks = page.locator('a[href*="quote"]');
  const hrefs = await quoteLinks.evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  expect(hrefs.length).toBeGreaterThan(2);
  expect(hrefs.every((href) => href === '/kr/quote')).toBe(true);

  await page.locator('header').getByRole('link', { name: '견적 문의' }).click();
  await expect(page).toHaveURL(/\/kr\/quote$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ko-KR');
  await expect(page.getByRole('form', { name: 'KS WAYS 견적 요청서' })).toBeVisible();
});

test('footer section links on a subpage go back to the home page anchors', async ({ page }) => {
  await page.goto('/services/air-freight-korea');
  const footer = page.locator('footer');
  await expect(footer.getByRole('link', { name: 'About KS WAYS' })).toHaveAttribute('href', '/#company');
  await footer.getByRole('link', { name: 'Partner network' }).click();
  await expect(page).toHaveURL(/\/#network$/);
  await expect(page.locator('#network')).toBeInViewport();

  await page.goto('/kr/quote');
  await expect(page.locator('footer').getByRole('link', { name: 'KS WAYS 소개' })).toHaveAttribute('href', '/kr#company');
});

test('switching the quote form language keeps what was typed', async ({ page }) => {
  await page.goto('/quote');
  await page.locator('[name="companyName"]').fill('Acme Trading');
  await page.getByRole('button', { name: /^Air/ }).click();
  await page.locator('[name="commodity"]').fill('Cosmetics');

  await page.locator('header').getByRole('link', { name: 'Toggle language' }).click();
  await expect(page).toHaveURL(/\/kr\/quote$/);
  await expect(page.locator('[name="companyName"]')).toHaveValue('Acme Trading');
  await expect(page.locator('[name="commodity"]')).toHaveValue('Cosmetics');
  await expect(page.getByRole('button', { name: /^항공/ })).toHaveAttribute('aria-pressed', 'true');

  // 서비스 페이지 맥락(?service=)으로 들어오면 저장된 초안보다 그 맥락이 우선한다.
  await page.goto('/quote?service=special-cargo');
  await expect(page.locator('[name="companyName"]')).toHaveValue('');
});
