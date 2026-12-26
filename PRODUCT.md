# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: overseas freight forwarders and WCA, MPL and EAN partners** who need a Korea origin agent. They usually arrive having already seen KSWAYS on WCAworld in the MarcoPoloLine Group (MPL) member list or the EAN Networks members directory, or from search, and are checking whether this is a partner they can hand Korea-origin cargo to. Their job is to appoint a dependable Korea-side agent and then quote their own customers with confidence.
- **Secondary: Korean exporters, importers, manufacturers and brands** shipping from Korea to worldwide destinations. `/kr` is for them (confirmed 2026-10-31).

## Product Purpose

ksways.co is the public site of KSWAYS CO.,LTD. (brand: KSWAYS), a Korea-origin ocean and air logistics company. It exists to win **partner appointments**: an overseas forwarder decides to make KSWAYS its Korea origin agent and makes contact by email (`info@ksways.co`), WCAworld WQS or a consultation call. Quote requests through `/quote` matter, but they come after that relationship (confirmed 2026-10-31).

Success means a forwarder leaves understanding three things: what KSWAYS executes on the Korea side, that it is a real WCA, MPL and EAN member with industry depth, and how to start working together.

## Positioning

Locked in COPY.md, 2026-09-09:

1. **Offer:** ocean and air freight **from Korea to worldwide destinations**. Ocean-led, with air as the core companion mode. Pickup under any Incoterms® 2020 rule (EXW, FCA, FOB, CIF, DAP, DDP and the rest), special cargo and cross-border support round it out.
2. **Model:** global forwarding through **WCA, MPL and EAN partner networking**. KSWAYS joined the MarcoPoloLine Group (MPL) as a full member on 2026-12-18 and is a member of EAN Networks in the EAN Global, EAN Critical and EAN Exclusive tiers (since 2026). Order is always WCA, MPL, EAN; the networks get equal visual weight. KSWAYS is the Korea origin agent, not a marketplace or a rate shop.
3. **Never claim China, Japan or Northeast Asia regional coverage.** This is enforced by `content.test.ts`, `seo.test.ts` and `service-pages.test.ts`.

What a neighbouring forwarder can't copy: Korea-side execution (pickup, carrier coordination, documentation, handoff) by a team with 30+ years across airline cargo, express, shipping-line operations and forwarding, reachable through WCAworld's member tools.

## Operating Context

- Partners compare agents through the WCAworld directory, the WQS (member-only RFQ) and PartnerPay (member-to-member settlement). The site has to agree with how KSWAYS looks there.
- Contact paths:
  - `info@ksways.co`.
  - `/quote`, a structured form with two ways out. The visitor's own email app (`mailto:`) is always there. When `RESEND_API_KEY` is set, a "Send request" button also emails the request to `info@ksways.co` from the page. Nothing is stored on the site either way, and the sidebar summarises what has been entered.
  - Google Meet or Cal.com consultations. The schedule CTAs link to the Cal.com booking page set in `NEXT_PUBLIC_KSWAYS_BOOKING_URL` (opens in a new tab). A Cal.com floating booking button (bottom-right, popup) also appears on every page when that URL is a cal.com link; its script loads after the page load event. Without the URL they open a prefilled meeting-request email and no Cal.com script loads.
  - No live chat. Intercom was removed in 2026-11 (about 2–3 conversations a month over six months).
- Routes: `/`, `/kr`, `/quote`, `/kr/quote`, `/privacy`, `/kr/privacy`, `/services/{air-freight,ocean-freight,special-cargo,exw-pickup,incoterms}-korea`, `/network/korea-agent-network`, `/kr/services/{air-freight,ocean-freight}-korea`, `/guides/{appoint-korea-origin-forwarder,lcl-nominated-consolidator-korea,ship-korean-cosmetics-overseas}`. Planned: more Korean service pages (see below) and, from COPY.md, a cross-border service page, an insights pillar page and a contact page.
- Language: English is the primary and `x-default`. Korean lives at `/kr`. The homepage, the quote form, the privacy policy and the air and ocean export pages are in Korean today. Korean service pages are written for Korean shippers, not translated from the English pages (owner decision 2026-12-26); the ocean and air pages exist, the others have no date.

## Capabilities and Constraints

- **Stack:** Next.js 16, React 19, Tailwind 4 and vitest, deployed on Vercel (scope `goodman-ksways`). Production is `ksways.co`. Local `next build` works on macOS since Next 16.4.6 (AGENTS.md); CI is still the gate for merging.
- **Guard tests** cover palette, contrast, focus rings, browser target, typography, mobile touch targets, CSP and banned positioning. They are listed in AGENTS.md. Changes have to pass them; don't eyeball around them.
- **Customers and personal data** (privacy policy, effective 2027-01-01):
  - Business customers only, and only cargo whose consignee is a company. Never ask for a personal customs clearance code.
  - Overseas partners and carriers receive company details only (name, address, main phone, shared email), never a person's name.
  - A new form field, third-party service or data use has to match the policy at `/privacy` and `/kr/privacy`. If it doesn't, the policy changes first, in both languages, with a new effective date.
- **Terminology** (from COPY.md):
  - Prefer: Korea origin, worldwide destinations, WCA partner networking, Korea origin agent, shipment coordination, clear handoff.
  - Never use MLM, network marketing, passive income, guaranteed savings, cheapest rate, risk-free, or anything that reads as recruitment or a financial promise.
  - Don't promise outcomes that depend on carriers, customs or third parties.
- **Brand spelling:** "KSWAYS", one word (legal name KSWAYS CO.,LTD., 사업자등록번호 196-81-01177).
- **Open decision:** which service page gets a Korean version next. Until a page has one, its language toggle goes to `/kr`.

## Brand Commitments

- Voice: professional, direct, calm, and practical rather than exaggerated. KSWAYS is the Korea-side partner forwarders rely on.
- Assets in `public/assets/`:
  - KSWAYS logos: `ksways-logo-color.png` and `ksways-logo-reverse.png`.
  - WCA marks: `wcaworld-logo.svg`, `wca-inter-global-badge.svg` (colour masters), their `*-white.svg` versions used on navy, `wca-wqs-seal.png` and `wca-partnerpay-seal.png`.
  - MPL mark: `mpl-logo.svg`, converted from MPL's `logoMPL2024.pdf`. On navy the site uses `mpl-logo-white.svg`, a solid-white version made from it (`NetworkBadge`, 2026-12-19). MPL's logo usage rules are still pending.
  - EAN mark: `public/assets/ean-logo-{dark,white}.svg`, traced from the "NETWORKS EAN" logo the user supplied on 2026-12-26 (`ean-logo.webp`, the colour master). Replace the files if EAN sends an official vector.
- DESIGN.md is the visual authority. PRODUCT.md records no visual decisions.

## Evidence on Hand

- **On the site now:**
  - WCA Inter Global membership.
  - MarcoPoloLine Group (MPL) full membership, since 2026-12-18.
  - MPL Payment Protection Plan (PPP) participation (mandatory for full members), stated as a fact on `/network/korea-agent-network`.
  - EAN Networks membership, tiers EAN Global, EAN Critical and EAN Exclusive (confirmed by the user, 2026-12-26), since 2026 (year only). Transferred from Goodman GLS to KSWAYS in December 2026; the current period, carried over from Goodman GLS, runs to 2027-02-01. Never state February 2026 as KSWAYS's join date.
  - WCAworld WQS and PartnerPay participation.
  - "30+ years" of combined industry experience across airline cargo, express, shipping lines and forwarding.
  - The hero photo is an Unsplash image whose attribution is still being fixed.
- **Confirmed to exist but not yet in the repo** (2026-10-31; still not available on 2026-12-26). Get each from the owner before using it, and never invent the specifics:
  - **Named trade lanes** with regular volume.
  - **Founder and team track record:** named people and their airline, shipping-line and express backgrounds.
  - **Real shipment examples:** special or project cargo, which may need anonymising.
- **Absent. Must not be fabricated:**
  - Client names and logos.
  - Testimonials.
  - Volumes, TEU counts and on-time percentages.
  - Pricing.
  - Certifications beyond the WCA and MPL marks above.
  - EAN benefits: name the tiers, but do not promise financial protection, exclusivity or VIP access until the user approves that wording. Do not copy EAN's member or country counts.
  - An exclusive MPL agency for Korea. MPL allows up to 5 members per country and has another Korean member.
  - MPL Payment Protection Plan (PPP) as a guarantee, payment protection promise or with claim amounts. State participation only.

## Product Principles

1. **Partner-first.** Every page should answer a forwarder's question: can I hand my Korea-origin cargo to this agent?
2. **Show the Korea-side mechanism.** Pickup, documentation, carrier coordination and handoff should be concrete, not slogans. One specific fact beats a repeated badge.
3. **Say each proof once, where it does its job.** Membership and years of experience are credentials, not filler for every section.
4. **Never overclaim.** No regional coverage outside Korea-origin, no guaranteed outcomes, no invented evidence.
5. **Make contact easy everywhere.** The way to appoint or contact KSWAYS, and the switch to Korean, should be reachable from every page.

## Accessibility & Inclusion

- Body text must meet WCAG AA contrast, with floors fixed in DESIGN.md "Readability" and `text-contrast.test.ts`.
- Focus rings must be visible on every surface.
- Mobile touch targets are guarded by tests.
- Korean text keeps words whole (`break-keep`).
- Readers include non-native English speakers at overseas forwarders, so English copy stays plain.
