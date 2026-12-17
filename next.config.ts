import type { NextConfig } from 'next';

// The only third-party origin is Unsplash for images. Consultation booking is a plain Cal.com link
// (new tab) with no script or iframe, so no Cal.com origin is opened here. Add it if that changes
// to a popup or inline embed. The site frames nothing, hence frame-src 'none' (closed together
// with the Intercom removal, which also dropped the YouTube/Vimeo/Wistia entries it required).
// script-src에 nonce 대신 'unsafe-inline'을 쓰는 이유: nonce는 전 페이지를 dynamic rendering으로
// 강제해 SSG를 잃음. 이 사이트는 사용자 입력을 렌더링하지 않아 inline-XSS sink가 없음.
// isDev 완화(unsafe-eval, ws:)는 react-refresh/HMR 요구사항 — 프로덕션 정책에는 절대 포함 금지.
// va.vercel-scripts.com 도 isDev 전용이다: Vercel Analytics 는 프로덕션에서 동일 출처
// /_vercel/insights/script.js 를 쓰므로 'self' 로 충분하고, 개발 모드에서만 외부 디버그
// 스크립트를 불러온다. RootDocument 가 VERCEL=1 에서만 주입하므로 이 완화가 실제로
// 쓰이는 경우는 `vercel dev`(VERCEL=1 + development) 뿐이다 — 그때 막히지 않도록 남긴다.
// 프로덕션 정책에 넣으면 필요 없는 출처를 여는 것이다.
// 순수 함수로 분리해 site-quality.test.ts가 prod/dev 정책을 환경 무관하게 검증한다.
export function buildContentSecurityPolicy(isDev: boolean): string {
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://images.unsplash.com",
    "font-src 'self'",
    `connect-src 'self'${isDev ? ' ws:' : ''}`,
    "frame-src 'none'",
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    'upgrade-insecure-requests',
  ].join('; ');
}

const contentSecurityPolicy = buildContentSecurityPolicy(process.env.NODE_ENV === 'development');

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'Content-Security-Policy',
            value: contentSecurityPolicy,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
