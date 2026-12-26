import { expect, test, type Page } from '@playwright/test';

// 시각 회귀 — 레이아웃 붕괴(오버플로·겹침·그리드 파손)를 픽셀로 잡는다.
// ⚠️ 이 스펙은 필수 게이트(e2e 잡)에 들어가지 않는다. 픽셀 기준선은 가장 flaky 한
// 테스트 부류이고, 이 저장소는 retries 0 + 병행 작업자라 안티에일리어싱 한 번 밀리면
// 남의 머지까지 막는다. 별도 visual 잡에서 실험 → 3연속 PASS → 승격 절차를 밟는다.
//
// 결정론 확보 2종:
//  1. reducedMotion — globals.css 가 이를 존중해 히어로 회전 애니메이션을 0.01ms 로 끝낸다
//  2. Unsplash 라우팅 — 원격 히어로 이미지는 CDN 바이트·로딩 상태가 매번 달라지므로
//     고정 색 PNG 로 갈아끼운다. 외형 검증이 아니라 "변했는지" 검출이 목적이라 무해하다

// 390×700: 짧은 모바일 화면(UX 개선 지시서 2026-12-22). 나머지는 기존 폭, 높이 900.
const LIGHT_VIEWPORTS = [
  { width: 320, height: 900 },
  { width: 390, height: 700 },
  { width: 768, height: 900 },
  { width: 1024, height: 900 },
  { width: 1440, height: 900 },
] as const;
// 다크는 모바일·데스크톱 대표 두 폭만 — 기준선 수를 줄이고, 테마 토큰 회귀는 둘이면 드러난다.
const DARK_VIEWPORTS = [
  { width: 390, height: 700 },
  { width: 1440, height: 900 },
] as const;
const CASES = [
  ...LIGHT_VIEWPORTS.map((viewport) => ({ ...viewport, theme: 'light' as const })),
  ...DARK_VIEWPORTS.map((viewport) => ({ ...viewport, theme: 'dark' as const })),
];

const TARGETS: ReadonlyArray<{ path: string; name: string }> = [
  { path: '/', name: 'home-en' },
  { path: '/kr', name: 'home-kr' },
  { path: '/quote', name: 'quote' },
  { path: '/kr/quote', name: 'quote-kr' },
  { path: '/services/air-freight-korea', name: 'service-air' },
  { path: '/kr/services/air-freight-korea', name: 'service-air-kr' },
  { path: '/kr/services/ocean-freight-korea', name: 'service-ocean-kr' },
];

// 1x1 회색 PNG. 히어로 이미지 자리를 결정론적으로 채운다.
const STUB_PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
);

async function stabilize(page: Page, theme: 'light' | 'dark') {
  // globals.css 가 prefers-reduced-motion 을 존중해 히어로 회전을 0.01ms 로 끝낸다 —
  // 사이트 자체 메커니즘을 쓰는 편이 강제 정지보다 실제 렌더에 가깝다.
  // (이 버전은 config use 가 아니라 emulateMedia 로 제공한다.)
  await page.emulateMedia({ reducedMotion: 'reduce' });
  // 원격 히어로 이미지 → 고정 바이트
  await page.route('**://images.unsplash.com/**', (route) =>
    route.fulfill({ status: 200, contentType: 'image/png', body: STUB_PNG }),
  );
  // 다크는 방문자가 고른 상태와 똑같이 만든다: 저장값이 있으면 head 스크립트가 첫 페인트 전에 적용한다.
  if (theme === 'dark') {
    await page.addInitScript(() => localStorage.setItem('ks-theme', 'dark'));
  }
}

test.describe('visual regression', () => {
  for (const { path, name } of TARGETS) {
    for (const { width, height, theme } of CASES) {
      // 라이트 기준선 이름은 그대로(`home-en-320.png`), 다크는 `-dark` 를 붙인다.
      const suffix = theme === 'dark' ? '-dark' : '';
      test(`${name} @ ${width}px ${theme}`, async ({ page }) => {
        await stabilize(page, theme);
        await page.setViewportSize({ width, height });
        await page.goto(path);
        await page.waitForLoadState('load');
        // 하이드레이션·지연 이미지 안착
        await page.waitForTimeout(1_000);
        // fullPage 캡처는 스크롤하지 않으므로 fold 아래 loading="lazy" 이미지가 로딩 경주에 걸린다.
        // 푸터 WCA 배지가 실행마다 있다/없다를 반복해 2229px 차이로 실패했다 — 시간 대기가 아니라
        // 전부 eager 로 돌리고 모든 이미지의 decode 완료를 결정론적으로 기다린다.
        await page.evaluate(async () => {
          const images = [...document.querySelectorAll('img')];
          images.forEach((img) => {
            img.loading = 'eager';
          });
          await Promise.all(images.map((img) => (img.complete ? Promise.resolve() : img.decode().catch(() => undefined))));
        });

        await expect(page).toHaveScreenshot(`${name}-${width}${suffix}.png`, {
          fullPage: true,
          animations: 'disabled',
          // 비율(maxDiffPixelRatio) 대신 절대 픽셀 수를 쓴다. 이 페이지들은 매우 길어서
          // 1% 만 해도 수십만 픽셀이 열린다 — 실제 회귀가 그 안에 묻힐 수 있다.
          // 기준선을 CI 와 같은 Docker 이미지에서 만들므로 렌더는 결정론적이고
          // (동일 실행 2회 검증), 좁게 잡아도 flake 가 나지 않는다.
          maxDiffPixels: 100,
        });
      });
    }
  }
});
