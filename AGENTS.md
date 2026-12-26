# AGENTS.md — ksways-web

KSWAYS 이중언어 Next.js 16 사이트. 영어 기본 + `/kr` 라우트. prod = `ksways.co`. 라우트·환경변수·명령 요약은 `README.md`.

이 파일은 에이전트 중립 규약이다. Claude Code · Codex · Cursor · Gemini CLI · opencode 가 모두 읽는다.

## 워크플로우

경량형 조합 — **gstack + mattpocock/skills**. bkit 은 사용하지 않는다(`docs/archive/*` 의 PDCA 이력은 보존).

- **스프린트 케이던스**: gstack 규칙 준수
- **요구사항 정렬**: 작업 시작 전 `/grill-me` 로 의도·범위 확정
- **디버깅**: `/diagnose` **6-Phase** 준수 — feedback loop → reproduce → hypothesise → instrument → fix + regression test → cleanup
- **Git 안전장치**: 차단형 가드레일은 쓰지 않는다. 알림 훅만 있다.
  - `/git-guardrails-claude-code` 를 2026-08-08 에 설치했다가 **같은 날 제거**했다. 훅이 명령 문자열 전체를 정규식으로 훑기 때문에, 차단 대상 문자열이 **문서 본문에 들어 있기만 해도** 무관한 작업이 막힌다 — 가드레일을 설명하는 이 문서를 작성하는 것조차 차단됐다.
  - 에이전트가 브랜치·커밋·원격 반영까지 수행한다. 다만 되돌리기 계열(`reset --hard` · `clean -f` · `branch -D`)은 실행 전에 사용자 확인을 받는다.

## Agent skills

### Issue tracker

이슈는 GitHub Issues(`goodmangls/ksways-web`)에 두고 `gh` CLI 로 다룬다. See `docs/agents/issue-tracker.md`.

> 참고: 지금까지 실제 작업은 이슈 없이 PR 로만 진행돼 왔다(#1~#102, 2026-12-19 기준).

### Triage labels

다섯 개 표준 역할을 기본 이름 그대로 쓴다 — `needs-triage` · `needs-info` · `ready-for-agent` · `ready-for-human` · `wontfix`. See `docs/agents/triage-labels.md`.

> `wontfix` 만 있고 나머지 네 라벨은 아직 없다. `triage` 를 처음 쓸 때 `gh label create` 로 만들면 된다.

### Domain docs

Single-context — 루트 `CONTEXT.md` + `docs/adr/`. See `docs/agents/domain.md`.

> 둘 다 아직 없다. `domain-modeling` 이 실제로 용어·결정을 해소할 때 지연 생성한다(`docs/agents/domain.md` 의 "proceed silently" 규칙).

## 이 저장소의 기존 문서 체계

에이전트 스킬 규약과 **별개로** 이미 자리잡은 것들이 있다. 겹치지 않게 쓸 것.

| 문서 | 역할 |
|---|---|
| `DESIGN.md` | 디자인 시스템 단일 출처 — 팔레트·타이포·포커스·브라우저 타깃. 색/대비 변경 전 반드시 확인 |
| `PRODUCT.md` | 대상 고객·포지셔닝·주장 가능 범위(독점 대리점 주장 금지, MPL PPP 를 보증처럼 쓰지 않기 등) |
| `COPY.md` | 카피 가이드 — 승인된 EN/KR 문구(MPL 섹션 포함) |
| `docs/01-plan/features/` | 진행 중 기능의 기획 메모(예: `mpl-membership-content.md`) |
| `docs/archive/2026-07`, `2026-08` | bkit PDCA 6사이클 이력(plan/design/analysis/report). **이력 보존용이며 신규 작업은 여기 쓰지 않는다** |

## 빌드·검증

```bash
npm run dev          # 개발 서버
npm run lint         # ESLint
npm run type-check   # tsc --noEmit
npm run test:run     # vitest (2026-12-23 기준 29파일·261건)
npm run build        # 프로덕션 빌드 (정적 24개 경로)
npm run test:e2e     # Playwright 견적 플로우 + 페이지 스모크
```

### 로컬 빌드

예전에는 macOS 에서 `/_global-error` prerender 오류(`useContext` of null, digest `2216620448`)로 로컬 빌드가 실패했다. **Next 16.4.6 에서 2026-12-19 macOS 로컬 빌드 통과를 확인했다.** 다시 같은 오류가 나면 Next 버전부터 확인할 것.

- 셸에 `NODE_ENV` 가 설정돼 있으면 빌드가 깨진다. `env -u NODE_ENV npm run build` 로 돌린다.

### 시각 회귀 기준선

`e2e/visual.spec.ts-snapshots/` 의 기준선은 CI `visual` 잡과 **같은 Docker 이미지**에서만 만든다 — `npm run test:visual:update:docker`. 로컬(Docker 없이)에서 `--update-snapshots` 를 돌리지 말 것.

- 꼬리말·헤더처럼 모든 페이지에 나오는 부분을 바꾸면 42장 전부 바뀌는 게 정상이다. 커밋 전에 새 이미지를 열어 의도한 변경인지 확인한다.
- `docker info` 가 응답 없이 멈추면 Docker Desktop 엔진이 멈춘 것이다. 재시작하면 풀린다(다른 프로젝트 컨테이너도 멈추니 사용자 확인 후).
- 비교 실행에서 `Timeout 5000ms exceeded` 로 한 건만 실패하고 diff 이미지가 없으면 렌더 지연이다. 그 항목만 `-g '<이름>' --repeat-each 3` 으로 재확인한다.

### 의존성 업데이트는 Dependabot 이 연다

`.github/dependabot.yml` — 매주 월요일 09:00(KST)에 npm minor·patch 를 런타임/개발 묶음 PR 두 개로, major 는 개별 PR 로, GitHub Actions 는 한 묶음으로 연다. CI 전 잡이 그대로 검증한다.

- **`@playwright/test` 는 patch 까지 포함해 Dependabot 이 올리지 않는다.** CI `visual` 잡의 `container:` 이미지와 `package.json` `test:visual:update:docker` 의 이미지 태그가 같은 버전이어야 하는데(patch 에서도 브라우저 리비전이 바뀔 수 있다) Dependabot 은 이 두 태그를 못 고친다. 올릴 땐 세 곳을 함께 바꾸고 기준선을 같은 이미지에서 다시 확인한다.
- `@types/node` major 도 제외 — 런타임 Node 버전(CI·Vercel)과 맞춰 수동으로 올린다.
- `vitest` 와 `@vitest/*` 는 `vitest` 그룹으로 major 까지 **항상 한 PR** 에서 함께 오른다. 둘의 버전이 어긋나면 `test:coverage` 가 깨진다(#77 은 coverage-v8 만 5 로 올려 닫았다).

## 가드 테스트

CI 를 통과시키려면 이것들을 알고 있어야 한다. 모두 "실제로 구분을 담당하는 속성" 을 단언한다.

| 파일 | 무엇을 막나 |
|---|---|
| `src/brand-palette.test.ts` | 구 팔레트 잔존(저장소 전역 스윕) · white-on-bronze 금지 · 대비 계산 · `DESIGN.md` ↔ CSS 값 일치 · 경고색과 브랜드색 hue 거리 ≥20° · body 기본 대비 |
| `src/focus-visible.test.ts` | 포커스 링 이중 구조 · 표면별 대비 · `outline-none`/`ring` 유틸 차단 · `opacity`/`visibility` 짝 |
| `src/browser-target.test.ts` | 지원 브라우저 타깃 고정(Next `MODERN_BROWSERSLIST_TARGET`) · `browserslist` 설정파일 부재 |
| `src/site-quality.test.ts` | 보안 헤더 · CSP · 브랜드 표기 붕괴 · 금지 포지셔닝 |
| `src/text-contrast.test.ts` | 반투명 본문 잉크 하한 — 밝은 면 `text-[#001112]/64` 이상 · 어두운 면 `text-white/56` 이상 · 테마 잉크 `text-ink/64` 이상 (DESIGN.md「Readability」, 2026-10-06). 하한이 AA 4.5:1 경계(/60 · /48) 위에 있음을 계산으로 증명 |
| `src/theme-tokens.test.ts` | 라이트/다크 역할 토큰(`surface`·`raised`·`band`·`ink`·`subtle`·`accent-text`·`control`·`tint`)이 두 테마 모두 AA · 첫 방문 라이트 기본값 · OS 설정(`prefers-color-scheme`) 미사용 · 로고 판 전환은 display 규칙(invert·hue-rotate 금지) |
| `src/components/ThemeToggle.render.test.tsx` · `e2e/theme.spec.ts` | 해/달 토글: 저장·새로고침·페이지 이동·언어 전환 유지, 첫 프레임 전 적용(깜빡임 없음), 키보드, 425px 미만은 메뉴 안, 테마별로 보이는 로고 |
| `src/components/Typography.test.tsx` | 텍스트 컴포넌트(`SectionHeading`·`CardHeading`·`BodyText`)의 크기·행간·폭·불투명도, globals.css `:lang(ko)` 한국어 값, 카드 제목 토큰 행간, 전 컴포넌트 12px 미만·행간 1.7 금지, `src/components`+`src/app` 의 본문 크기 문단 행간 1.6–1.65·전체 행간 1.0 미만 금지 |
| `src/components/HomePage.mobile.test.ts` | 디스플레이 행간 하한 1.0 · 자간 상한 `-0.035em`(홈·서비스 템플릿) · `/kr` 한글 `break-keep` · 모바일 터치 타깃 |

| `src/components/HomePage.render.test.tsx` | 증명 띠(proof strip)의 네트워크 마크 순서(WCA → MPL)·테마별 단색판(라이트 `*-dark.svg`, 다크 `*-white.svg`) 두 판·공식 사이트 새 탭 링크·MPL 칸 높이 = WCA 이미지 높이·꼬리말 마크 순서 |
| `src/lib/hero-slides.test.ts` · `HomePage.render.test.tsx`(홈 3단계) | 히어로 사진은 `public/assets/hero` 로컬 파일만(Unsplash 핫링크 0) · 작가명 플레이스홀더 금지, 무료 사진은 작가 프로필 링크 · 지명은 Unsplash 페이지가 밝힌 사진(부산)에만 · 사진마다 캡션·크레딧이 같이 회전 · 핵심 카드 FCL·LCL·항공(사진, `src/lib/service-photos.ts`) / 보조 3종(아이콘) · 카드 링크 이름은 제목만 |
| `src/lib/content.test.ts` | 꼬리말 자격 라벨(`WCA · MPL Member` / `WCA·MPL 회원사` 등) · 꼬리말 섹션 링크는 맨 앵커(`#company`) 금지, 언어별 홈 앵커(`/#company`, `/kr#company`) · 국문 견적 링크 `/kr/quote` · 국문에 `Industry Experience`·`핸드오프` 혼용 금지 |
| `src/lib/quote-form.kr.test.ts` · `src/components/QuoteForm.kr.render.test.tsx` | 국문 견적서: 필드 구조·옵션 값은 영문과 동일(라벨만 번역) · 조건 로직은 영어 정식값으로 동작 · 국문 이메일 골격·줄 수 동일 · 일반적인 국문 요청이 mailto 한도(1800자) 아래 · `sessionStorage` 초안 복원 |
| `src/lib/quote-send.test.ts` · `src/app/api/quote/route.test.ts` · `src/components/QuoteForm.direct.render.test.tsx` · `e2e/quote-send.spec.ts` | "견적 요청 보내기": `RESEND_API_KEY` 없으면 화면·API 모두 꺼짐 · 수신인은 `info@ksways.co` 고정, 고객은 Reply-To · 폼이 만들 수 없는 값 거부 · 재시도해도 한 번만 발송 · 고객 입력값을 로그에 남기지 않음 · `Email / phone` 줄 형식 유지(견적 대장이 읽음) |
| `src/lib/privacy-policy.test.ts` · `src/components/PrivacyPolicyPage.render.test.tsx` · `e2e/privacy.spec.ts` | 개인정보 처리방침(`/privacy`·`/kr/privacy`): 문구는 사용자 승인본이라 임의 수정 금지, 국문·영문 동시 수정 · 12개 조항·표·목록 구조가 두 언어에서 같음 · 검토용 메모 유출 금지 · 회사 연락처는 `seo.ts` 와 같음 · 꼬리말 링크는 정확히 「개인정보 처리방침」, 강조색으로 구분(표준지침 제20조) · 320px 에서 표가 넘치지 않음 · 외부 서비스·견적서 항목·쿠키를 바꾸면 처리방침도 바꿔야 함(README) |
| `e2e/favicon.spec.ts` | 모든 페이지에 파비콘(48·192px)과 아이폰 홈 화면 아이콘(180px) 링크 · 실제 이미지 응답 · `/favicon.ico`. 파일은 `src/app` 바로 아래에 둔다 — `(en)`·`(kr)` 한쪽으로 옮기면 다른 언어에서 사라짐 |
| `e2e/locale-links.spec.ts` | 국문 홈 견적 CTA → `/kr/quote` · 상세 페이지 꼬리말 → 홈 앵커 · 견적서 언어 전환 시 입력 유지 · `?service=` 로 오면 초안 복원 안 함 |
| `e2e/cal-floating.spec.ts` | Cal.com 떠 있는 버튼: 홈 히어로·문의 섹션·견적서에서 숨김, 실제로 눌림, 키보드 포커스를 가리지 않음. 예약 URL 이 없는 빌드(CI)는 위젯을 싣지 않음만 확인 — 설정 경로는 스펙 머리말대로 로컬/Docker 에서 돌린다 |
| `src/lib/seo.test.ts`(색인 회귀 가드) · `e2e/seo.spec.ts` | 사이트맵 URL 목록 고정(삭제·변경은 301/308 설계 필요) · lastmod 는 빌드 시각이 아니라 손으로 관리하는 콘텐츠 수정일(`ServicePage.contentUpdated`·`sitemap.ts` 정적 경로) — 문구가 실제로 바뀔 때만 올린다 · 모든 페이지 self-canonical·200 · hreflang 은 국문 짝이 있는 홈·견적서·개인정보 처리방침·해상 운송 서비스만(`i18n.ts` 의 `koreanTwins`), 나머지 상세 페이지엔 없음 · EXW 페이지 핵심 문구·FAQ·CTA·JSON-LD 가 JS 없이 첫 HTML 에 있음 |
| `src/lib/seo.test.ts`(구조화 데이터) · `docs/seo/` | Organization `@id` 하나(en·kr 공용)·로고 절대 URL·서울 주소(registered office)·부산지점(`department`, 우편번호 48058)은 푸터와 동일 · `foundingDate` 2018-03-19 · `sameAs` 는 확인 전 금지 · Service provider·Article publisher 는 `@id` 참조 · BreadcrumbList 는 모든 항목에 URL(가이드는 Home › 가이드) · RFQ 로그 템플릿·퍼널 이벤트 명세에 개인정보·견적 항목 금지. robots 는 변경 안 함(`docs/seo/ai-crawler-policy.md`), 퍼널 이벤트는 요금제 확인 전 미구현 |
| `src/lib/guide-pages.test.ts`(가이드) · `ServiceLandingPage.render.test.tsx` | 가이드는 `/guides/` · 첫 문장에 답 · Service JSON-LD 없음(FAQPage 만) · 영문 FAQ 질문은 홈·서비스·가이드 통틀어 한 페이지에만 · 서비스 페이지에서 최소 1곳 링크 · 견적 프리셋 없음 · 화장품 경험·국가별 규정·UN 번호 금지, DG 분류는 SDS·운송사 기준 |
| `src/lib/service-pages.test.ts`(EXW·Incoterms) | EXW FAQ 원문 고정 · "KSWAYS 가 통관한다/신고한다/보장" 금지(조율만) · 가격·`at cost` 금지 · Incoterms EXW vs FCA 는 비교만, 권유 금지 |
| `src/lib/service-pages.kr.test.ts` · `src/components/KoreanServicePage.render.test.tsx` · `e2e/korean-service.spec.ts` | 국문 서비스 페이지(`/kr/services/*`): 운임·소요일·물량·노선 숫자 금지, `보장`·`최저가` 금지 · 통관은 조율·연결만 · 적하보험은 "가입을 안내하고 연결" 한 문장만(대행 금지) · 해외 문전 배송은 법인 수하인만 · 인코텀즈는 해상 11개, 항공은 전용 규칙 4개를 뺀 7개 · 항공 특수 화물은 건별 확인, 위험물 신고서는 화주 책임 · 항공 포장은 수배(직접 포장 금지) · 홈·항공·해상 FAQ 질문 중복 금지 · 국문 짝이 없는 서비스는 `/kr/services/…` 404 · 320~1440px 에서 표와 칸이 넘치지 않음 |

**색·포커스·타깃을 건드리면 이 가드들이 먼저 걸린다.** 눈으로 맞추지 말고 값을 계산할 것.

## 파트너 네트워크 표기

- KSWAYS 는 WCA Inter Global 회원사이며, 2026-12-18 부터 MarcoPoloLine Group(MPL) 정회원, 2026 년부터 EAN Networks 회원사(EAN Global·Critical·Exclusive 등급)다.
- 순서는 WCA → MPL → EAN 이고, 네트워크는 시각적으로 동등하게 보인다. EAN 마크는 사용자가 준 대표 로고(`public/assets/ean-logo.webp`)를 외곽선으로 딴 것이다(2026-12-26). 등급 이름은 쓰되 등급 혜택(재무 보호·독점·VIP)은 약속하지 않는다.
- 마크는 `src/components/NetworkBadge.tsx` 하나로 그린다(`world` · `inter-global` · `mpl` · `ean`). 마크는 늘 단색판이다: 다크 테마는 흰색판(`public/assets/*-white.svg`, 2026-12-19), 라이트 테마는 같은 파일의 흰색만 ink(#001112)로 바꾼 진한 판(`*-dark.svg`, 2026-12-23 사용자 결정 — 공식 컬러판은 쓰지 않는다). 두 판을 함께 그리고 CSS(`.ks-light-only`/`.ks-dark-only`)가 하나만 보인다. 흰색판은 원본에서 밝은 판을 빼고 fill·stroke 를 흰색으로 바꾼 것이며 모양은 고치지 않는다. 공식 반전판이나 MPL 로고 사용 규정이 오면 다시 본다. 마크는 공식 사이트로 새 탭에서 연결한다(WCA → `https://www.wcaworld.com`, MPL → `https://www.marcopololine.com`, EAN → `https://www.ean-network.com`, 2026-12-21 · EAN 2026-12-26).
- 주장 범위는 `PRODUCT.md`, 문구는 `COPY.md` 를 따른다.

## 크로스 엔진 검증

```bash
node scripts/verify-css-engines.mjs --browser firefox   # Playwright
node scripts/verify-safari.mjs                          # safaridriver, 의존성 0
```

CI 에는 넣지 않는다 — 엔진 동작은 우리 커밋이 아니라 브라우저 업데이트로 바뀐다. Safari 쪽은 **설정 → 개발자용 → 원격 자동화 허용** 이 켜져 있어야 하며, 꺼져 있으면 `exit 2` 로 안내하고 끝난다.

## 작업 규칙

- 코드 변경 시 `.commit_message.txt` 에 한 줄 설명(영어, 이모지 포함)을 기록한다(2026-11-19 부터 영어). **PR 을 연달아 낼 때 이 파일이 충돌**하니 리베이스로 해소할 것.
- `main` 직접 커밋 대신 브랜치 → PR. CI 필수 게이트는 `quality`(lint·tsc·test:coverage) · `build` · `e2e` 세 개다. `visual` 은 실험 잡이라 실패해도 머지를 막지 않는다.
- 병행 작업자 이력이 있으므로 push 전 `git fetch`.
- `npm run dev` 는 `next-env.d.ts` 를 `.next/dev/types` 로 바꿔놓는다. 스테이징에 섞이면 CI 빌드와 어긋나니 검증 후 `git status` 를 확인할 것.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
