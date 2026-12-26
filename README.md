# KSWAYS Web

KSWAYS brand site built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and path-based bilingual routing (English default, Korean at `/kr`). Production: `ksways.co`.

## Routes

- `/` — Primary global homepage (English)
- `/kr` — Korean homepage
- /quote — structured freight quote request form
- `/api/quote` — receives "Send request" from both quote forms and emails it to `info@ksways.co` (`src/lib/quote-send.ts`). Off (503) without `RESEND_API_KEY`
- `/kr/quote` — the same quote form in Korean; the email draft is written in Korean. Both share `src/components/QuotePage.tsx` and one form/email logic (`src/lib/quote-form.ts`, Korean text in `quote-form.kr.ts`)
- `/privacy`, `/kr/privacy` — Privacy policy, effective 1 January 2027, linked from every footer and from the quote form. Text: `src/lib/privacy-policy.en.ts` and `.kr.ts`
- `/services/air-freight-korea`, `/services/ocean-freight-korea`, `/services/special-cargo-korea`, `/services/exw-pickup-korea`, `/services/incoterms-korea` — Service pages (`src/lib/service-pages.ts`)
- `/kr/services/air-freight-korea`, `/kr/services/ocean-freight-korea` — Air and ocean export pages for Korean shippers (`src/lib/service-pages.kr.ts`, copy rules COPY.md §7.1a and §7.2a). Their own text, not a translation of the English pages. To add another Korean service page, add its data there and its pair to `koreanTwins` in `src/lib/i18n.ts`; the route, toggle, hreflang and sitemap follow
- `/guides/appoint-korea-origin-forwarder`, `/guides/lcl-nominated-consolidator-korea`, `/guides/ship-korean-cosmetics-overseas` — Guides (`src/lib/guide-pages.ts`, copy rules COPY.md §7.5)
- `docs/seo/` — AI crawler policy review, AEO scorecard, RFQ log template, monthly KPI template (internal, not served)
- `/network/korea-agent-network` — Partner network page, including the MarcoPoloLine Group (MPL) and EAN Networks member sections
- `/robots.txt`, `/sitemap.xml`
- The language toggle maps `/` ↔ `/kr`, `/quote` ↔ `/kr/quote`, `/privacy` ↔ `/kr/privacy`, `/services/air-freight-korea` ↔ `/kr/services/air-freight-korea` and `/services/ocean-freight-korea` ↔ `/kr/services/ocean-freight-korea`. On the quote form, what was typed carries over through `sessionStorage` (this tab only; saving it sends nothing). The other English subpages have no Korean version yet, so their toggle goes to `/kr`.
- Footer section links always point at the locale home (`/#company`, `/kr#company`), so they work from subpages too.

## Brand and content

- Family look from Goodman GLS: deep navy, large editorial headline, logistics control-tower card, proof panels.
- KSWAYS accent identity: Route Bronze (`#B88A5A`) for actions, Warm Gold (`#E7C99A`) for highlights on dark surfaces. The earlier Electric Teal/Cyan identity is retired; `src/brand-palette.test.ts` fails if it returns. Components use palette tokens (`bg-navy`, `text-accent-ink`), never hex.
- Partner networks: KSWAYS is a WCA Inter Global member, since 2026-12-18 a full member of the MarcoPoloLine Group (MPL), and since 2026 an EAN Global member of EAN Networks. Order is WCA, MPL, EAN, with equal visual weight; EAN has no mark on the site yet (vector logo requested). Marks render through `src/components/NetworkBadge.tsx` (`world`, `inter-global`, `mpl`); on navy all marks use solid-white versions (`public/assets/*-white.svg`), like the reverse KSWAYS logo, and each mark links to its network's official site in a new tab.
- Public terminology avoids “Network Marketing”; it uses Partner Network / Agent Network / referral-based logistics cooperation.
- Source-of-truth documents:
  - `DESIGN.md` — visual tokens, component rules, network marks, mobile touch targets.
  - `PRODUCT.md` — audience, positioning, claims we may and may not make (no exclusive-agency claims; MPL PPP is never presented as a guarantee).
  - `COPY.md` — copy guide and approved EN/KR wording, including the MPL section.

## Changing the privacy policy

1. The text is owner-approved. Change it only on the owner's instruction, in English and Korean together. Section 12 promises that visitors see a change and its effective date before it applies, and that earlier versions stay readable: publish the old text as its own page when the first revision goes out.
2. Change the policy when the facts change: a new outside service that receives personal data (sections 5 and 6), a new quote or booking field (section 1), a new cookie or browser storage entry (section 7), a new retention period or privacy officer.
3. Update `effectiveDate` in `src/lib/privacy-policy.ts` and `contentUpdated` for both routes in `src/app/sitemap.ts`.

## Configuration

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_KSWAYS_BOOKING_URL` | Cal.com booking link used by the "book a call" pop-up. Set in Vercel; rebuild after changing it. The floating button hides on the quote forms (they carry their own booking link) and while the home hero or contact section is on screen. CI builds without it; `e2e/cal-floating.spec.ts` covers both cases (see the spec header for running the configured case). |
| `RESEND_API_KEY` | Secret, server only. Turns on "Send request" on `/quote` and `/kr/quote`. The pages are static, so redeploy after adding or removing it. Without it the forms offer the email app only. |
| `QUOTE_FROM_EMAIL` | Optional sender, default `KSWAYS Website <quote@ksways.co>`. Must be on a domain verified in Resend. |

### Turning on "Send request"

1. Confirm the privacy wording under the button (`quoteDirectUi` → `noServer` in `src/lib/quote-form-ui.ts`): purpose and how to ask for deletion. The page does not name Resend (owner decision 2026-12-26); the privacy policy it links to does.
2. In Resend, add the domain `ksways.co` and copy its DNS records to the domain's DNS. They sit on `send.` and `resend._domainkey.`, so Google Workspace mail is not affected. Leave Resend's inbound mail off.
3. Create an API key with sending access only, and add it to Vercel as `RESEND_API_KEY` for Preview first. Redeploy.
4. Send a test from the preview page. Check that it arrives at `info@ksways.co`, that Reply goes to the customer's address, and that the quote ledger records it as `웹 견적서`.
5. Add the key for Production, redeploy, and set `contentUpdated` for both quote routes in `src/app/sitemap.ts`.

There is no rate limit in the code. The endpoint accepts same-origin form data only and mails one fixed address, so abuse means extra mail in `info@`. If it happens, add a Vercel Firewall rate-limit rule for `/api/quote`.

## Commands

```bash
npm ci
npm run dev              # development server
npm run lint             # ESLint
npm run type-check       # tsc --noEmit
npm run test:run         # Vitest unit tests
npm run build            # production build
npm run start -- --hostname 127.0.0.1 --port 3010
npm run test:e2e         # Playwright quote flow + page smoke
npm run test:visual:update:docker   # regenerate visual baselines (Docker required)
```

Visual baselines in `e2e/visual.spec.ts-snapshots/` must be generated in the same Playwright Docker image that CI uses. Never update them with a local, non-Docker run.

## Verification snapshot (2026-12-23)

- Unit tests: 261 passed (29 files)
- ESLint and `tsc --noEmit`: passed
- Production build: passed (17 static pages)
- E2E (Docker, CI-equivalent, no booking URL): 169 passed, 4 skipped (the configured Cal.com cases; with the booking URL, `cal-floating` + `theme`: 11 passed, 1 skipped)
- Visual regression: 49 screenshots plus 2 placeholder-fit checks. Light theme: EN/KR home, EN/KR quote, air freight and the Korean air and ocean pages at 320, 390×700, 768, 1024 and 1440 px. Dark theme: the same seven pages at 390×700 and 1440 px

## Light and dark theme

Light is the default for every first visit, whatever the operating system prefers. The sun/moon button next to KR/EN (inside the menu below 425px) switches to dark, and the choice is kept in `localStorage` across reloads, pages and languages. Theme tokens and the rules for adding colour are in `DESIGN.md` → "Themes".

## Deployment

- Vercel team scope: `goodman-ksways`
- GitHub: `goodmangls/ksways-web`
- Production domain: `ksways.co`
- Keep English as `x-default` and the Korean canonical at `/kr`.
