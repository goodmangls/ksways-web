# MPL (MarcoPoloLine Group) membership — content brief

Status: draft, 2026-12-17. Source: https://www.marcopololine.com (home, why-should-you-join-mpl, membership-criteria, payment-protection-plan, mpl-management, members-services, read 2026-12-17).
Membership effective: **2026-12-18** (moved up from 2027-01-01 by KS WAYS on 2026-12-18). Publishing is allowed from that date.
Logo: received 2026-12-18 (`logoMPL2024.pdf`, `logoMPL2024.png`). Usage rules still pending.

## 1. Facts about MPL (verified on their site)

| Item | Value | Note |
|---|---|---|
| Official name | MarcoPoloLine Group (MPL). Company: MarcoPoloLine S.r.l. | Write "MarcoPoloLine" as one word. Their site also misspells it "MARCOPOLINE'S"; do not copy that. |
| Founded | 2006, from 4 members and 6 offices | mpl-management page |
| HQ | Via XXV Aprile 16/11, 16123 Genoa, Italy | footer |
| Size | "more than 446 offices in 87 countries" (home) vs "460 offices in almost 100 countries" (management bio) | The two pages disagree. Don't put a number on the KS WAYS site, or use the homepage figure with an "as of" date. |
| Leadership | Robert P. Dreelan (President & Partner), Sophie Cappa (Managing Director & Partner) | |
| Positioning | "Where relationships work!", "We network to increase customer satisfaction", "personalised care and attention" | |
| Membership rules | Primary business must be freight forwarding; at least 1 year established; Board approval; country quota, generally max **5 per country** | Another Korean member exists (AMARINE Korea quoted in a 2018 testimonial). Don't claim exclusivity. |
| Payment Protection Plan (PPP) | Mandatory for full members. EUR 500/yr. Covers proven defaults between members, **max EUR 10,000 per claim**. Probationary members are excluded. Claims 90–180 days after due date. | PRODUCT.md bans financial promises. Don't advertise PPP as a guarantee (see §4). |
| Network specializations | Project cargo, perishables, dangerous goods, marble & tiles, European overland FTL/LTL, Americas overland FTL/LTL | Project cargo and DG fit KS WAYS special-cargo copy. |
| Member services | MPL app (iOS/Android), CargoWise, ECU Worldwide, THAMES marine & logistics UW, LCA legal assistance, Freight Debt Recovery Services (FDRS), 5U AI | Internal benefits. Not site copy. |
| 2027 events | Intermodal South America, São Paulo, Apr 13–15 (stand M050); Transport Logistic Munich, Apr 26–29 (stand B3 410); **18th Annual Conference, Tokyo, Nov 8–11** | Possible "Meet us at" content if KS WAYS attends. |

## 2. What changes on ksways.co

The site is built around WCA today (PRODUCT.md "Model: global forwarding through WCA partner networking"; COPY.md core message). MPL is a second network, so most "WCA" phrasing becomes "WCA and MPL".

| # | Where | Now | Proposed |
|---|---|---|---|
| 1 | Hero proof strip (`content.ts` `hero` facts, EN/KR) | `WCA Inter Global member` badge | Add an MPL badge next to it (needs logo) |
| 2 | Network section (`content.ts` `network`, EN/KR) | "WCA-backed cooperation…" | See copy §3 |
| 3 | Footer credentials (`content.ts` `footer.credentials`) | `WCA Member` | Add `MPL Member` / `MPL 회원사` |
| 4 | Eyebrow / tagline / legal line | "WCA network member" | "WCA and MPL network member" |
| 5 | Partnership mailto template (`ContactActions.tsx`) | "(WCA, JCtrans, GLA, etc.)" | "(WCA, MPL, JCtrans, GLA, etc.)" |
| 6 | `/network/korea-agent-network` | WCA only | Add an MPL paragraph |
| 7 | PRODUCT.md, COPY.md | WCA only | Add MPL to Model, primary audience, assets list |
| 8 | Tests | `content.test.ts` pins credentials to `['WCA Member', …]`; `HomePage.render.test.tsx` pins the badge count | Update with the copy |
| 9 | Assets | — | `public/assets/mpl-logo.svg` (+ a light-on-dark version if the logo needs one) |

## 3. Draft copy

**Network section (EN)**
- Headline: Partner networks behind every Korea-origin shipment.
- Body: KS WAYS is a member of WCA and the MarcoPoloLine Group (MPL). From its Korea base, it works with partner forwarders in both networks on ocean and air cargo to worldwide destinations, with practical routing, fast updates and a clear handoff.
- Points: WCA Inter Global member · MPL member · Korea gateway · Global routes · Ocean · Air cargo coordination

**Network section (KR)**
- 헤드라인: 한국발 화물을 잇는 글로벌 파트너 네트워크.
- 본문: KS WAYS는 WCA와 MarcoPoloLine Group(MPL) 회원사입니다. 한국을 거점으로 두 네트워크의 파트너 포워더와 함께 전 세계 목적지로 해상·항공 화물을 운송하며, 실질적인 라우팅과 빠른 커뮤니케이션, 책임 있는 핸드오프를 제공합니다.
- 포인트: WCA Inter Global 회원사 · MPL 회원사 · 한국 거점 · 글로벌 노선 · 해상·항공 화물 조율

**Footer credential**: `MPL Member` — `Global partner network` / `MPL 회원사` — `글로벌 파트너 네트워크`

**Network page paragraph (EN)**: Since December 2026, KS WAYS has been a member of the MarcoPoloLine Group (MPL), a freight forwarding network founded in 2006 and headquartered in Genoa, Italy. MPL members can appoint KS WAYS as their Korea origin agent for ocean, air and special cargo.

## 4. Don't

- Don't state a start date earlier than 2026-12-18.
- Don't claim "exclusive MPL agent in Korea". The quota is up to 5 per country and another Korean member exists.
- Don't advertise PPP as payment protection or a guarantee. It is a member-only fund capped at EUR 10,000 per claim (PRODUCT.md: no financial promises). Stating participation as a fact is fine (§5).
- Don't make MPL visually smaller or secondary to WCA (§5).
- Don't copy MPL's office or country counts without a date. Their own pages disagree.
- Don't use MPL marketing lines ("authority in the field", "rates solely applicable to MPL") as KS WAYS claims.

## 5. Decisions (KS WAYS, 2026-12-17)

1. **Membership type: full member.** PPP participation is mandatory, so KS WAYS is in the PPP. It may be stated as a fact for partners ("MPL Payment Protection Plan participant"), the same way WCAworld PartnerPay is shown. Never as a guarantee, and never with the EUR amounts.
2. **Logo: received 2026-12-18; usage rules pending.** MPL sent `logoMPL2024.pdf` and `logoMPL2024.png` (Dropbox root). Despite the labels, the PDF is the vector master (Adobe Illustrator 27.8, title `MPL-LOGO-2024-WHITe`, no embedded bitmap) and the PNG is a 1434×379 RGBA bitmap with a transparent background.
   - `public/assets/mpl-logo.svg` was converted from the PDF with `pdftocairo -svg` and cropped to the artwork (viewBox `125.3 71.3 344.6 91.7`, about 3.76:1). Glyphs are outlined paths, so no font is needed.
   - Colours in the artwork: navy `rgb(17.27%, 19.57%, 52.29%)` ≈ `#2C3285` and orange `rgb(93.65%, 43.75%, 16.09%)` ≈ `#EF7029`. Includes ™ and "GROUP".
   - There is only a full-colour version for light backgrounds. The navy wordmark will not read on a dark background, so a dark-background version must come from MPL or from their usage rules.
   - The PDF title says "WHITE", but the artwork is navy/orange on a transparent background. Ask MPL whether a separate white (reverse) version exists.
   - 2026-12-18: the user moved the start date up to 2026-12-18 and chose to show the logo on a light plate (WCA plate colour `#e9e9e9`) instead of waiting for a reverse version. Revisit when MPL's usage rules or a reverse logo arrive.
3. **Positioning: equal weight, WCA named first.** Both networks get the same visual weight (same badge height, same type style, same position in lists). Order is always WCA, then MPL. The copy in §3 already follows this order.
4. **2027 events: MPL 18th Annual Conference, Tokyo, Nov 8–11, 2027 — KS WAYS will attend** (user confirmed 2026-12-18). Intermodal South America and Transport Logistic Munich: not decided. No "Meet us at" site content yet; add it closer to the date if wanted. Mention Tokyo only as an event venue, never as regional coverage (COPY.md bans China/Japan coverage claims).

## 6. Still open

- MPL logo usage rules (clear space, colours, dark background version).
- MPL member profile URL for KS WAYS, if MPL publishes one.
- Event attendance for Intermodal South America (Apr 13–15) and Transport Logistic Munich (Apr 26–29). Tokyo is confirmed.

## 7. Implementation status (2026-12-18, uncommitted)

Implemented in the working tree, not committed or deployed:

- `NetworkBadge` (renamed from `WcaBadge`) renders WCA marks as before and the MPL mark on a light plate, all at the same height.
- 2026-12-19 (after merge of #102): the user found the colour marks too prominent. All network marks on navy now use solid-white versions (`*-white.svg`, plate removed, fills set to white), like the reverse KS WAYS logo. The light plate is gone.
- Home hero proof strip: "Global networks" cell shows WCA Inter Global, then MPL (56px).
- Footer: WCAworld, then MPL (52px), on every page.
- Copy (EN/KR): hero eyebrow and lead, company body/pillar (KR), network section (§3 copy), footer tagline, legal line, FAQ intro, SEO descriptions and the "WCA member" FAQ answer, partnership mailto template.
- Footer credential: merged into one card, `WCA · MPL Member` / `Global partner networks` (KR `WCA·MPL 회원사` / `글로벌 파트너 네트워크`), instead of a separate `MPL Member` card. Adding a fourth card would break the three-column grid.
- `/network/korea-agent-network`: lead, meta description, trust card `WCA · MPL + 30+ years`, and a new "For MarcoPoloLine Group members" section that includes PPP participation as a fact.
- PRODUCT.md, COPY.md ("MPL membership" section) and DESIGN.md (network marks table) updated.
- Tests: `content.test.ts` credential labels and `HomePage.render.test.tsx` (WCA first, equal height, footer order).
- Not run: Playwright e2e (local browser binary missing) and visual regression. Visual baselines for the home page and footer will need `test:visual:update:docker`.

