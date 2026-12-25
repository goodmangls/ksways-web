import { expect, test, type Page } from '@playwright/test';

// "Send request" on the quote forms. The button is in the build only when RESEND_API_KEY is set, and
// CI has no key, so CI runs the "off" case. To run the other one locally, build with any dummy value:
//   RESEND_API_KEY=dummy npm run build && RESEND_API_KEY=dummy npm run start
//   RESEND_API_KEY=dummy npx playwright test e2e/quote-send.spec.ts
// /api/quote is answered by the test, so no email leaves the machine.
const configured = Boolean(process.env.RESEND_API_KEY);

const forms = [
  { path: '/quote', send: 'Send request', emailApp: 'Choose email app', sent: /request has been sent/i, failed: /could not confirm/i },
  { path: '/kr/quote', send: '견적 요청 보내기', emailApp: '이메일 앱 선택', sent: /견적 요청을 보냈습니다/, failed: /전송을 확인하지 못했습니다/ },
];

async function fillRequired(page: Page) {
  const values = { companyName: 'Acme Trading', contactName: 'Jane Lee', emailOrPhone: 'jane@example.test', origin: 'Busan', destination: 'Los Angeles', commodity: 'Parts' };
  for (const [name, value] of Object.entries(values)) await page.locator(`[name="${name}"]`).fill(value);
}

test.describe('without an email service key', () => {
  test.skip(configured, 'build has a key');

  test('offers the email app only, and the endpoint is off', async ({ page, request, baseURL }) => {
    for (const { path, send, emailApp } of forms) {
      await page.goto(path);
      const panel = page.getByRole('complementary');
      await expect(panel.getByRole('button', { name: emailApp })).toBeVisible();
      await expect(page.getByRole('button', { name: send })).toHaveCount(0);
    }
    const response = await request.post('/api/quote', { headers: { origin: baseURL! }, data: {} });
    expect(response.status()).toBe(503);
  });
});

test.describe('with an email service key', () => {
  test.skip(!configured, 'set RESEND_API_KEY at build time to run');

  for (const viewport of [{ width: 1440, height: 900 }, { width: 375, height: 740 }]) {
    for (const { path, send, sent, failed } of forms) {
      test(`${path} at ${viewport.width}px keeps entries on failure, then sends`, async ({ page }) => {
        const bodies: Array<{ submissionId: string }> = [];
        await page.route('**/api/quote', async (route) => {
          bodies.push(route.request().postDataJSON());
          await route.fulfill({ status: bodies.length === 1 ? 502 : 200, json: { ok: bodies.length > 1 } });
        });
        await page.setViewportSize(viewport);
        await page.goto(path);
        await fillRequired(page);

        const button = page.getByRole('button', { name: send }).first();
        await button.click();
        await expect(page.getByRole('alert').filter({ hasText: failed })).toBeVisible();
        await expect(page.locator('[name="companyName"]')).toHaveValue('Acme Trading');

        await button.click();
        const heading = page.getByRole('heading', { name: sent });
        await expect(heading).toBeFocused();
        await expect(heading).toBeInViewport();
        expect(bodies.map((body) => body.submissionId)).toEqual([bodies[0].submissionId, bodies[0].submissionId]);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
      });
    }
  }

  test('the endpoint refuses other sites and incomplete requests', async ({ request, baseURL }) => {
    const post = (origin: string) => request.post('/api/quote', { headers: { origin }, data: {} });
    expect((await post('https://evil.example')).status()).toBe(403);
    expect((await post(baseURL!)).status()).toBe(400);
  });
});
