---
version: alpha
name: KSWAYS Global Logistics
description: Premium ocean-led global logistics identity for KSWAYS (legal entity KSWAYS CO.,LTD.); dark control-tower confidence, warm bronze route intelligence, and crisp B2B execution.
colors:
  primary: "#001112"
  secondary: "#031D20"
  tertiary: "#B88A5A"
  tertiary-hover: "#A5794D"
  neutral: "#F4F7F6"
  ink: "#001112"
  paper: "#F4F7F6"
  white: "#FFFFFF"
  accent-soft: "#E7C99A"
  accent-ink: "#805D3B"
  accent-tint: "#FAF4EC"
  steel: "#5F6F78"
  on-tertiary: "#001112"
  muted: "#677173"
  muted-on-dark: "#7D888A"
  warning: "#B3261E"
  warning-bright: "#FF8A80"
  warning-text: "#FFB4AB"
  border-dark: "#1F3436"
  border-light: "#D9E2E0"
  border-control: "#808B8D"
typography:
  display-hero-mobile:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 3.5rem
    fontWeight: 900
    lineHeight: 1.04
    letterSpacing: "-0.028em"
  display-hero-desktop:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 5.5rem
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.03em"
  display-section:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 3.25rem
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  proof-value:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 2.5rem
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.025em"
  heading-card:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 1.5rem
    fontWeight: 900
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  heading-row:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 1.625rem
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  heading-pillar:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 1.375rem
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body-lg:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "-0.018em"
  body-md:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.01em"
  label-ui:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 0.875rem
    fontWeight: 600
    lineHeight: 1.43
    letterSpacing: "0em"
  label-caps:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 0.75rem
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: "0.16em"
  label-mono:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
    fontSize: 0.8125rem
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.12em"
  display-hero-ko:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 5rem
    fontWeight: 900
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  display-section-ko:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 2.875rem
    fontWeight: 800
    lineHeight: 1.22
    letterSpacing: "-0.015em"
  body-lg-ko:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: "-0.005em"
  body-md-ko:
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "0em"
rounded:
  sm: 12px
  md: 20px
  lg: 28px
  xl: 36px
  pill: 999px
spacing:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  section-mobile: 80px
  section-desktop-x: 56px
  touch-min: 44px
  cta-height: 52px
components:
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.ink}"
  hero-surface:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    rounded: "0px"
  card-light:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 28px
  card-dark-glass:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.white}"
    rounded: "{rounded.xl}"
    padding: 20px
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.pill}"
    padding: 14px
    height: "{spacing.cta-height}"
  button-primary-hover:
    backgroundColor: "{colors.tertiary-hover}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.pill}"
  button-secondary-dark:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    typography: "{typography.body-md}"
    rounded: "{rounded.pill}"
    padding: 14px
    height: "{spacing.cta-height}"
  link-footer:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    typography: "{typography.body-md}"
    height: "{spacing.touch-min}"
  badge-network:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.ink}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.pill}"
    padding: 8px
  section-paper:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "{spacing.section-mobile}"
  service-link-label:
    backgroundColor: "{colors.white}"
    textColor: "{colors.accent-ink}"
    typography: "{typography.label-caps}"
  route-accent-line:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.ink}"
    height: 4px
  form-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: 16px
    height: 48px
  form-review-panel:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: 20px
  dark-muted-label:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.muted-on-dark}"
    typography: "{typography.label-caps}"
  dark-divider:
    backgroundColor: "{colors.border-dark}"
    textColor: "{colors.white}"
    height: 1px
  light-divider:
    backgroundColor: "{colors.border-light}"
    textColor: "{colors.ink}"
    height: 1px
---

## Overview

**Creative North Star: "The Korea Origin Desk"**

The site is the desk an overseas forwarder hands Korea-origin cargo to: calm, accountable and operational. Dark navy carries the authority, bronze marks the route and the next action, and paper keeps the working detail readable. Everything on the page should help a partner decide they can rely on this desk, so precise execution detail always beats decoration or repeated badges.

**Key Characteristics:**

- Narrow navy, bronze, gold and paper palette, with contrast computed rather than eyeballed.
- Heavy system-sans headlines over practical body copy, tuned separately for English and Korean.
- Hairline rules and full-width rows instead of stacked card grids.
- Rounded, high-trust forms: pills for actions, large radii for panels.
- One recognizable route motif: the bronze route line.

**The One Desk Rule.** Every page presents the same desk: the same header with navigation, the language toggle and the quote CTA, and the same footer. A subpage never gets a reduced header.

**The Say It Once Rule.** A credential (WCA membership, Ocean · Air, 30+ years) appears once where it does its job: the hero proof strip and the footer credential cards. Other bands carry a concrete fact the strip does not.

KSWAYS is presented as a premium global logistics company: ocean-led, air-capable, WCA-networked, and operationally accountable. The visual system should feel like a route control tower for international freight rather than a generic local forwarder.

The core impression is **dark control-tower confidence + warm bronze route intelligence + high-whitespace B2B clarity**. Use the identity to communicate global coverage, sea-freight strength, practical execution, and responsive partner cooperation. Avoid visual clichés that make the brand look small, domestic-only, or commodity freight.

Public naming must stay exact:

- Use **KSWAYS** for the brand.
- Use **KSWAYS CO.,LTD.** for the legal company name, exactly as registered (사업자등록번호 196-81-01177, supplied 2026-11-01). It appears only where a legal entity is named: the footer entity line, the About section sentence that names the company, the privacy policy, and Organization JSON-LD `name`/`legalName`. Everywhere else the brand is **KSWAYS**.
- Preserve `ksways.co` and `info@ksways.co` as machine/domain identifiers.
- Do not split the brand into two words in visible copy, alt text, metadata, or navigation.

Tokens, readability floors, and component guidance here are kept in step with the **KSWAYS design system** in Claude Design (last synced 2026-10-06). That system does not ship code; this file and the tests named below are what the site actually enforces.

## Colors

The palette is intentionally narrow. It should create a premium logistics control-room feel while keeping CTAs and network proof points highly visible.

- **Primary / Navy Black (`#001112`)**: The core brand surface. Use for hero, network sections, footer, primary text on bronze buttons, and high-authority panels.
- **Secondary / Deep Route Navy (`#031D20`)**: Secondary dark surface for gradients, route-map panels, and glass cards.
- **Tertiary / Route Bronze (`#B88A5A`)**: Primary interaction and brand energy. Use for flat CTA fills, active accents, selection highlights, proof dividers, and route lines. Pair it with `ink` text, never white — see the contrast rule below.
- **Tertiary Hover (`#A5794D`)**: Darkened bronze for CTA hover. Also pairs with `ink` text only.
- **Accent Soft / Warm Gold (`#E7C99A`)**: Luminous highlight **for dark surfaces only**. Use sparingly for the word “global,” network labels, footer credential headings, and hover emphasis.
- **Accent Ink / Deep Bronze (`#805D3B`)**: The accent's light-surface counterpart. Use for service-card link labels, form section labels, and any accent text on white or paper.
- **Accent Tint (`#FAF4EC`)**: Very pale bronze wash for form review panels and highlighted field groups on light backgrounds.
- **Steel (`#5F6F78`)**: Supporting neutral. Use as a low-emphasis structural tone, never as the main brand color.
- **Paper (`#F4F7F6`)**: Main light-page background. It should feel cooler and more operational than pure white.
- **White (`#FFFFFF`)**: Cards, text on dark surfaces, and contrast anchor.
- **On Tertiary (`#001112`, alias of `ink`)**: Text and icons on `tertiary` / `tertiary-hover` — CTA labels and their helper lines, always at full strength. No reduced opacity on bronze: ink at 68% measures 3.82:1.
- **Muted (`#677173`)**: Low-emphasis labels on `paper`, `white` and `accent-tint` (4.65 / 5.02 / 4.59:1). Darkened from the old `#7D888A` (same hue) so it clears AA on light surfaces.
- **Muted on Dark (`#7D888A`)**: The old muted value, now for low-emphasis labels on `primary` / `secondary` only (5.29 / 4.80:1). Never swap the two.
- **Border Control (`#808B8D`)**: Boundary of inputs, selects and checkboxes on `paper`, `white` and `accent-tint` (3.25 / 3.50 / 3.21:1) — the 3:1 non-text minimum that `border-light` and ink 10–12% do not meet.
- **Text opacity tokens** — secondary text is the ink at a fixed opacity, never an arbitrary one:

  | Token | Value | Allowed on | Ratio |
  |---|---|---|---|
  | `text-subtle` | ink 76% | `paper`, `white` | 8.82 / 9.21:1 |
  | `text-faint` | ink 64% — **floor** | `paper`, `white`, `accent-tint` | 5.69 / 5.85 / 5.67:1 |
  | `text-dark-subtle` | white 76% | `primary`, `secondary` | 11.19 / 10.43:1 |
  | `text-dark-faint` | white 56% — **floor** | `primary`, `secondary` | 6.41 / 6.19:1 |

- **Warning (`#B3261E`) / Warning Bright (`#FF8A80`) / Warning Text (`#FFB4AB`)**: Reserved for form validation errors, a quote that could not be confirmed as sent, and the mailto length notice. `Warning` is for light surfaces; the other two pair together on dark ones. These are **semantic, not brand** — never repurpose them as accents.

### Colors in code

Every role above is a Tailwind utility, defined once in `src/app/globals.css`: the `--ks-*` custom properties hold the values and an `@theme inline` block maps them to names. Write `bg-navy`, `text-accent-ink`, `border-border-light`, `text-navy/76`, never `bg-[#001112]`. A palette hex inside a class (or an SVG `stroke=`/`fill=`) fails `src/brand-palette.test.ts`.

| Utility name | Role |
|---|---|
| `navy` | primary / ink |
| `navy-2` | secondary |
| `paper` | paper |
| `accent` · `accent-strong` | tertiary · tertiary-hover |
| `accent-soft` · `accent-ink` · `accent-tint` | accent-soft · accent-ink · accent-tint |
| `steel` · `muted` · `muted-on-dark` | steel · muted · muted-on-dark |
| `border-control` · `border-dark` · `border-light` | the three border roles |
| `warning` · `warning-bright` · `warning-text` | warning family |

### Themes

The site has a light theme and a dark theme (UX renewal step 2, 2026-12-23). **Light is the default for every first visit**, even when the operating system is in dark mode; only a visitor's own choice switches to dark. The navy-and-gold design is the dark theme. Light uses `paper` for the page, white for cards and a warm off-white `#FBF8F3` for the header, hero and footer band, with ink text and the same bronze accents.

Components that follow the theme use the **role** utilities below, never the palette names. The values live in `src/app/globals.css` (`:root` for light, `:root[data-theme='dark']` for dark):

| Utility | Light | Dark | Use |
|---|---|---|---|
| `bg-surface` | `paper` `#F4F7F6` | `secondary` `#031D20` | page background |
| `bg-raised` | white | `#0A2B2F` | cards, dialog, service band, mobile menu |
| `bg-band` | `#FBF8F3` | `primary` `#001112` | header + hero, footer |
| `text-ink` (`/NN`) | `ink` `#001112` | white | text; opacity floor `/64` in both themes |
| `border-hairline` | `border-light` | `border-dark` | rules and dividers |
| `text-accent-text` | `accent-ink` `#805D3B` | `accent-soft` `#E7C99A` | bronze labels, highlighted "global" |
| `text-subtle` | `muted` | `#8A9597` | placeholders, secondary labels |
| `border-control` | `border-control` | `#6A7A7C` | field and choice-card boundary (≥3:1) |
| `bg-tint` | `accent-tint` | `#192A27` | DG group, notes callout |

**Fixed dark islands** keep the palette names (`bg-navy text-white`) and look the same in both themes: the home Network band, the solution step numbers, the contact card, the service checklist band, the quote summary panel, the selected transport-mode card and the photo-credit bars over hero photos. They give the light theme its deep-green rhythm.

How it works: the visitor's choice is stored in `localStorage` (`ks-theme`). A blocking inline script in `<head>` (`src/lib/theme.ts`) sets `data-theme="dark"` before the first paint, so a saved dark theme never flashes light and every route stays statically prerendered. It never reads `prefers-color-scheme`. `color-scheme` follows the theme, so native form controls match.

Logos and marks that change with the theme are rendered twice and one is hidden by CSS (`.ks-light-only` / `.ks-dark-only`), at the same size, so a switch never moves the layout. Both KSWAYS logos load up front; the network marks of the other theme are small lazy SVGs and load on the first switch. Never recolour a logo with `filter: invert()` or `hue-rotate()`.

Guarded by `src/theme-tokens.test.ts` (every role pair at AA in both themes, light default, no OS query), `src/components/ThemeToggle.render.test.tsx` and `e2e/theme.spec.ts`.

### Semantic colors must not share the brand's hue

The warning family used to be amber (`#A15C00` / `#FFB84D` / `#FFE8BD`). Measured against the bronze accents, every one of those sat within **1–3° of hue** — the palette's only separator was saturation, which is a weak signal and close to useless for anyone with reduced color discrimination. On the quote form's dark aside it was worse: the brand gold label (`#E7C99A`, H37) and the warning box (`#FFE8BD`, H39) sat in the same panel, 2° apart.

Red moves the family to **H 3–6°, roughly 24–27° from the accents**, and matches the ordinary convention that a failed form field is an error rather than a caution. It also repaired an accessibility defect on the way: the old light-surface warning text measured **4.35:1** on its own tint, under AA.

Keep at least ~20° of hue between any semantic color and the accent family. `src/brand-palette.test.ts` computes it.

Use opacity overlays rather than adding new colors: white at 4–18% on dark surfaces, navy at 10–12% for light borders, and bronze glows at low opacity for depth.

### Contrast rule (non-negotiable)

The bronze accent is a mid-tone, so text pairing is not interchangeable:

| Surface | Text | Ratio | Verdict |
|---|---|---|---|
| `tertiary` `#B88A5A` | `ink` `#001112` | 6.26:1 | ✅ AA |
| `tertiary` `#B88A5A` | `white` | 3.08:1 | ❌ fails AA |
| `tertiary-hover` `#A5794D` | `ink` `#001112` | 5.00:1 | ✅ AA |
| `accent-soft` `#E7C99A` | on `primary` `#001112` | 12.14:1 | ✅ AA |
| `accent-ink` `#805D3B` | on `white` | 5.92:1 | ✅ AA |
| `secondary` `#031D20` | `white` | 17.49:1 | ✅ AA |
| `paper` `#F4F7F6` | `ink` | 17.89:1 | ✅ AA |
| `paper` | `text-subtle` (ink 76%) | 8.82:1 | ✅ AA |
| `paper` | `text-faint` (ink 64%) | 5.69:1 | ✅ AA |
| `primary` | `text-dark-subtle` (white 76%) | 11.19:1 | ✅ AA |
| `secondary` | `text-dark-faint` (white 56%) | 6.19:1 | ✅ AA |
| `accent-tint` `#FAF4EC` | `muted` `#677173` | 4.59:1 | ✅ AA |

White text on bronze is the one pairing that looks acceptable and is not. Never ship it.

## Readability

Every text color is checked against each surface it is allowed on, and every pairing passes WCAG AA. Hold these floors in anything built on this system:

- **Contrast**: body and label text ≥ 4.5:1; text 24px+ (or 19px+ bold) ≥ 3:1; input, select and checkbox boundaries ≥ 3:1 — use `border-control`, never `border-light` or ink 12%. Hairlines and arrow discs are decorative and must never be the only way to find a control.
- **Opacity text**: only through the four text opacity tokens (`text-subtle`, `text-faint`, `text-dark-subtle`, `text-dark-faint`), and only on opaque `paper`, `white`, `accent-tint`, `primary` or `secondary`. Never over photos — put a solid `primary` plate under any text on imagery.
- **Size**: body copy ≥ 16px (`body-md`); nothing below 12px (`label-caps` is the floor); all-caps only for labels of five words or fewer.
- **Leading and measure**: body line-height 1.6–1.65 in English, 1.75–1.8 in Korean; display ≥ 1.0 in English, ≥ 1.12 in Korean. Measure 34em in English, 36em in Korean, and at least 20em on mobile.
- **Korean**: set `lang="ko"` and `word-break: keep-all` on `/kr`; use the Korean styles (`display-hero-ko`, `display-section-ko`, `body-lg-ko`, `body-md-ko`); no tracking tighter than −0.02em on Hangul.
- **Not color alone**: errors pair `warning` with an icon and a message; links inside body copy are underlined; the active language and current page carry text or `aria-current`, not only a color shift.
- **Motion and zoom**: layouts reflow at 200% zoom and 320px width without horizontal scroll; honor `prefers-reduced-motion` by removing movement, not feedback: animations stop and transforms (hover scale, icon rotation) snap, but colour and opacity transitions keep their authored duration (`src/app/globals.css`, asserted in `src/site-quality.test.ts`).

### Where each rule is enforced

These rules were adopted on 2026-10-06 from the KSWAYS design system (Claude Design). Every rule in the table below is applied to body copy and headings on every page, and has a test, so a change that breaks it fails CI instead of drifting quietly. What is not yet covered is listed under **Still open**.

| Rule | Enforced by |
|---|---|
| Text floors — ink 64% on light, white 56% on dark | `src/text-contrast.test.ts` (and the floors are proven to clear AA 4.5:1) |
| Ink on bronze **as rendered** — every visible bronze surface's text computes to `ink`, at rest and on hover, on every page at 375 and 1440px | `e2e/rendered-color.spec.ts`. Source-reading guards cannot see the cascade: an unlayered `a { color: inherit; }` in `globals.css` overrode every link `text-[…]` utility, and the bronze CTAs shipped white-on-bronze (3.07:1) until 2026-10-31. Never add unlayered element rules (`a {}`, `button {}`, `input {}`); put them in `@layer base` |
| Palette by token — no `[#hex]` palette literal in any component class or SVG stroke/fill | `src/brand-palette.test.ts`. The source-reading guards above match token names (`text-navy/NN`), so a literal would slip past them; this guard closes that gap |
| Header targets ≥ 44px — every visible header link and button, as rendered, at 375 and 1440px | `e2e/target-size.spec.ts` |
| Skip link — first tab stop on every page, visible on focus, lands after the header | `SiteHeader.tsx` (`#content` on each page's hero content), checked by `e2e/skip-link.spec.ts` |
| Section headings ≤ 52px at 1.08; card headings at their token leading (`heading-pillar` 1.2, `heading-card` 1.12); body 16px+ (set, not inherited) at 1.6–1.65; measure ≤ 34em; secondary text at the 76% token | `src/components/Typography.tsx` (`SectionHeading`, `CardHeading`, `BodyText`), checked by `src/components/Typography.test.tsx` |
| Every body-size paragraph (no `text-sm`/`text-xs`) on every page sits at 1.6–1.65; no line-height below 1.0 anywhere | `Typography.test.tsx` scans `src/components` and `src/app` |
| Korean leading 1.75–1.8 body, ≥ 1.12 display, measure 36em, tracking ≥ -0.02em | `:root:lang(ko)` rules in `src/app/globals.css` on the `ks-type-*` / `ks-measure` hooks, checked by `Typography.test.tsx` |
| Nothing below 12px; no 1.7 body leading | `Typography.test.tsx` scans every component |
| Control boundaries use `border-control`; DG emphasis uses full-strength `accent-ink` | `src/components/QuoteField.tsx` |
| `on-tertiary` at full strength | `src/components/ContactActions.tsx` |

#### Still open

| Rule | Site today |
|---|---|
| Supporting text (helpers, captions, notices at 12–14px) | The rules above set body copy only. 17 small-text spots use `leading-relaxed` (1.625) or `leading-snug` (1.375) — 12 in `QuoteForm.tsx`, one each in `QuoteField.tsx`, `SiteFooter.tsx`, `NetworkBadge.tsx`, `ServiceLandingPage.tsx` (related-page links) and `WcaMemberTools.tsx` (tool names; 18px on light surfaces, so body-size text at 1.375 that the paragraph scan misses because it is a `<span>`). They pass contrast and the 12px floor, but no leading rule for small text exists yet |
| Helper line opacity — DESIGN.md allows only the four text opacity tokens | The quote-field helper uses ink 66% (`text-navy/66` in `QuoteField.tsx`), which is not one of them. Move it to `text-faint` (64%) or `text-subtle` (76%) |

New page text should go through the Typography components rather than hand-written class strings.

## Typography

The current site uses the platform UI sans stack: `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. The tone is intentionally direct, compressed, and executive. The type should feel like modern logistics software and a premium freight partner—not decorative editorial branding.

Tracking is deliberately moderate (`-0.02em` to `-0.035em`). Earlier revisions used aggressive negative tracking (`-0.062em` to `-0.075em`); that crushed Korean glyphs and is no longer the house style.

- **Hero display** (`display-hero-desktop` / `display-hero-mobile`): Very heavy (`900`), up to `88px` on desktop. Line-height never drops below `1.0` (the old `0.92` let wrapped Korean lines touch); mobile relaxes to `1.04`.
- **Section display** (`display-section`): Extra-bold (`800`), capped at `52px` with `1.08` line-height. Section headlines on this site are full sentences — at the old 74–76px they wrapped into four or five lines and read as a poster, not a statement.
- **Proof values** (`proof-value`): `900`, up to `40px`, white on `primary` in the hero proof strip.
- **Card / row headings**: `heading-row` (service rows, 22px mobile / 26px from `sm`), `heading-pillar` (pillar and process columns, 22px), `heading-card` (card and panel headings, 24px).
- **Body copy**: `body-lg` (18px, leads and section bodies, measure ≤ 34em) and `body-md` (16px default). Line-height and measure follow **Readability**. Body tone should be practical, specific, and operational.
- **Secondary text is an opacity of the ink, with a floor** — the text opacity tokens in **Colors**. Floors are ink 64% on light surfaces and white 56% on dark ones, enforced by `src/text-contrast.test.ts`.
- **Korean** (`display-hero-ko`, `display-section-ko`, `body-lg-ko`, `body-md-ko`): more leading (1.12 / 1.22 display, 1.75–1.8 body) and near-zero tracking. The `/kr` page sets `word-break: keep-all` (`break-keep`); without it the browser breaks Hangul between syllables, splitting words like "글 / 로벌" across lines.
- **UI labels** (`label-ui`, 14px, `600`–`800`): navigation links, button and CTA labels, form labels and helpers, captions, proof-strip labels, the contact line under the closing CTA. Not for running body copy.
- **The scale is closed**: 12 · 13 · 14 · 16 · 18 · 22 · 24 · 26, and `clamp()` only for display roles (28px floor). One role is one size on every page: hero leads are `body-lg` on the homepage and every service page; FAQ questions are 18px bold. 15/17/19/30px and fluid body sizes were removed on 2026-11-01. Enforced by `src/components/Typography.test.tsx`.
- **Kickers and badges**: `label-caps` (12px) or `label-mono` (13px), all caps, tracking `0.10em–0.18em`. They should signal systems, routes, network, and proof. The homepage no longer carries per-section kicker eyebrows — headlines stand alone there. Service landing pages keep a single eyebrow above the H1. Never stack two kickers. Use `01/02` numbering only where order is real: process steps and quote steps.

Avoid long unbroken English labels on mobile unless the element can wrap without harming touch targets.

## Layout

The layout system is built around large, confident sections and strong responsive behavior.

- **Page frame**: `24px` side padding on mobile, `40px` on small/tablet, `56px` on desktop.
- **Section rhythm**: `80px` vertical rhythm for major sections. Keep generous whitespace so logistics content feels premium and trustworthy.
- **Hero**: Two-column desktop grid: slogan, gateway subline, one-sentence lead, four mono service tags and the two CTAs on the left; the rotating photo panel on the right (the photo never sits behind the headline). Photos ship from `public/assets/hero`, each with its own caption and credit that fade with it (`src/lib/hero-slides.ts`). The trust strip (`#company`: one company line, then the WCA/MPL marks and proof values) closes the hero above a 4px bronze route line. On mobile, stack content and ensure CTAs are full-width.
- **Rules before cards**: Sections are separated by hairline rules (`border-light` / `border-dark`) and spacing, not by stacking rounded shadowed cards. Process steps are columns under a top rule. Rounded panels are reserved for the hero photo, the three core service cards and the closing contact block. Home services (UX step 3, 2026-12-24): FCL, LCL and Air Freight are photo cards (16:9 on mobile, 3:2 from `md`, photos in `src/lib/service-photos.ts`); Special Cargo, Incoterms & Pickup and BridgeLogis sit below as a ruled secondary group with icons. The company pillars were removed because they repeated the services and network bands.
- **Grid behavior**: Prefer 1-column mobile, 2–3 columns tablet. Avoid 5-column card grids — at desktop width each column fell to ~230px.
- **Service pages**: Long leads split into a large first sentence plus a smaller remainder. Content sections are one readable column next to an "On this page" index that stacks above the content on mobile (never sticky). Korean service pages (`KoreanServicePage`) answer one question per full-width band instead and have no index. Paper and raised bands alternate by position; the air page opens with what decides the schedule, the ocean page with the responsibility table.
- **Responsibility table** (`ResponsibilityTable`, Korean service pages): who does what per step. From `768px` the KSWAYS column is one unbroken navy lane (`24px` radius, `border-dark` edge so it still reads on the dark theme) beside the shipper column on the page surface; below that each step is a block with a navy KSWAYS half. The lane is a fixed dark island: palette names only. Use it only for a real division of work, once per page.
- **Touch targets**: Any clickable item must be at least `44px` high. Primary CTAs should be at least `52px` high and full-width on mobile.
- **Max width**: Footer and broad content containers can extend to `1500px`; text blocks should usually stay within `640–900px`.

No horizontal overflow is acceptable on `390px` mobile width. Any visual proof card, footer link, or CTA must be verified at mobile width before release.

## Elevation & Depth

Depth should feel like premium SaaS/logistics instrumentation, not decorative glassmorphism for its own sake.

- Shadows come from tokens, never raw `rgba()` in a class. Each one is built from the palette with `color-mix`, defined once in `src/app/globals.css` (`--ks-shadow-*`) and exposed as a Tailwind utility:

  | Utility | Value | Use |
  |---|---|---|
  | `shadow-surface` | 0 24px 90px, navy 8% | Large light panels (quote form card) |
  | `shadow-raised` | 0 16px 36px, navy 16% | A selected choice card |
  | `shadow-panel` | 0 24px 80px, navy 22% | Dark sticky panels on paper (quote aside) |
  | `shadow-overlay` | 0 28px 80px, navy 45% | Menus over dark bands (mobile nav) |
  | `shadow-dialog` | 0 32px 120px, navy 38% | Modal dialogs |
  | `shadow-cta` | 0 18px 46px, bronze 24% | Primary bronze CTAs |

- Dark-band glows are utilities too: `bg-glow-hero` (quote page header) and `bg-glow-footer`. `src/site-quality.test.ts` fails on any `rgba()`/`hsla()` inside an arbitrary class in `src/components` or `src/app`, because `brand-palette.test.ts` only sees hex.
- Use inset white highlights at 4–8% opacity on dark glass panels to create depth.
- Bronze glow may be used behind highlighted words, badges, or route lines, but keep it restrained and operational. The header/footer logos carry no glow — the official asset stands on its own.
- Avoid harsh drop shadows, neon-heavy effects, or consumer-gaming glow.

## Focus

Keyboard focus uses a **two-tone ring**, defined once in `globals.css` and inherited everywhere. Measured outward from the element edge:

| Layer | Token | Geometry |
|---|---|---|
| Inner | `primary` `#001112` | `box-shadow` spread `2px` |
| Outer | `accent-soft` `#E7C99A` | `outline` `3px`, `outline-offset: 2px` |

The bronze family is a mid-tone, so **no single ring color clears 3:1 on every surface**:

| Single-color candidate | dark | paper | white |
|---|---|---|---|
| `#E7C99A` | 12.14 ✅ | 1.47 ❌ | 1.59 ❌ |
| `#B88A5A` | 6.26 ✅ | 2.89 ❌ | 3.08 ⚠️ |
| `#805D3B` | 3.26 ⚠️ | 5.55 ✅ | 5.92 ✅ |

The two-tone ring solves it by complementarity — gold carries dark surfaces, navy carries light ones. Whichever surface the ring lands on, the better of the two layers measures at least **12.14:1**.

The `2px` offset is deliberate: it exactly matches the inner spread so no page background shows between the layers. A wider offset would make the indicator's contrast depend on whatever happens to sit behind it.

### Don't

- **Never** use `outline-none` without an equally visible replacement. Removing the indicator is a WCAG 2.4.7 (Level A) failure, not a styling choice.
- **Never** use Tailwind `ring-*` utilities on a focusable element. They compile to `box-shadow` and silently overwrite the inner layer — including static emphasis states, not just `focus:ring-*`.
- **Never** express focus as a single bronze ring, and never tune these values by eye. `src/focus-visible.test.ts` computes them.
- **Never hide a focusable element with `opacity` alone.** `opacity: 0` leaves the element in the tab order, so keyboard users land on something they cannot see — WCAG 2.4.7 again, and the focus ring fades with it because opacity is inherited by the whole subtree. Pair `opacity` with `visibility: hidden` (animatable, and it stays `visible` through a fade) or use `display: none`. The hero photo credits shipped this bug: four of six Unsplash links were tab-reachable while invisible, permanently so under `prefers-reduced-motion`.
- Border-color or background shifts on focus are supporting affordance only. They never carry the contrast requirement.

## Browser Support

The target is Next.js's `MODERN_BROWSERSLIST_TARGET`: **`chrome 111`, `edge 111`, `firefox 111`, `safari 16.4`**. Next already enforces this at build time — it is the effective target whether or not anyone writes it down.

There is deliberately **no `browserslist` config** in this project:

- Tailwind v4 never reads one. It drives lightningcss with its own targets, so a config would not change a byte of the CSS.
- Next.js does read one, and copying its default into `package.json` would pin us behind whenever Next raises that default — a silent downgrade with no upside.

`src/browser-target.test.ts` pins the value instead. If a Next upgrade moves the target, that test fails and this section has to be updated in the same commit.

Verify CSS behavior against the target rather than against whatever Chromium happens to do — two accessibility fixes shipped Chromium-only before this was written down. `scripts/verify-css-engines.mjs` covers Firefox; Safari is checked by hand (see the script header). Note the gap: local Safari is well above the 16.4 floor, so passing there does not prove the floor.

## Shapes

Shapes are rounded and confident, with pills reserved for actions and badges.

- **Pills**: CTAs, language toggles, badges, and compact control labels.
- **Large cards**: 28–38px radii for premium B2B surfaces.
- **Hero visual**: 32–38px radii for control-tower panels.
- **Footer credential cards**: 24px or 28px radius, with subtle borders and no excessive depth.
- **Route/stripe motifs**: Thin diagonal and horizontal route lines are allowed when they reinforce logistics/network movement.

Do not introduce sharp industrial corners unless the entire system is intentionally redesigned. Current KSWAYS should stay rounded, modern, and high-trust.

## Components

### Header

- Use the official colour KSWAYS logo (`ksways-logo-color.png`) in the light theme and the reverse logo (`ksways-logo-reverse.png`) in the dark theme. `BrandLogo` renders both; CSS shows one.
- **Site icon** (`src/app/favicon.ico`, `icon.png`, `apple-icon.png`): the "KS" letters cut from the official colour logo, white on its navy `#183C7C`, since the full wordmark cannot be read at 16px. The navy tile keeps it visible on light and dark browser tabs. The home screen icon is square because iOS rounds it. Keep the files directly in `src/app`, above the `(en)` and `(kr)` layouts; `e2e/favicon.spec.ts` checks every page. Replace them if an official symbol exists.
- The sun/moon theme toggle is a 44×44 icon button beside the language toggle (`ThemeToggle`, `aria-pressed`, labelled "Dark mode" / "다크 모드"). Below `425px` the row cannot fit a fifth 44px control, so it becomes the last row of the mobile menu there; the language toggle and quote CTA keep their places.
- Navigation should be concise: Company, Services, Network, Solutions, Contact/Quote.
- Maintain `44px` minimum height for every header control: logo link, the four desktop navigation links, language toggle, contact link, quote CTA and menu button. Measured on the rendered page at 375 and 1440px by `e2e/target-size.spec.ts` (the desktop links were 23px until 2026-11-01).
- Desktop navigation may be hidden on smaller screens; preserve the quote CTA and language toggle.
- Every page renders the one `SiteHeader` (**The One Desk Rule** in **Overview**). On the homepage section links stay in-page (`#services`); on subpages they return to the homepage (`/#services`). The toggle goes to the same page in the other language; an English subpage without a Korean version points to `/kr`.
- On mobile the quote CTA stays on one line (`whitespace-nowrap`). Below `360px` the row cannot fit logo, toggle, quote CTA and menu, so the language toggle moves into the mobile menu there; the logo never shrinks.

### Hero

- Hero headline should center the global logistics promise and highlight “global” / “글로벌” in `accent-text` (bronze `accent-ink` on the light band, warm gold `accent-soft` on the dark one).
- Primary CTA: quote/contact action with a flat bronze fill (`tertiary`), navy `ink` text, bold weight. Do not reintroduce a gradient fill, and do not use white text.
- Secondary CTA: partner/network exploration, outlined in ink at 45% (`border-ink/45`).
- Proof strip: WCA Inter Global, MPL and EAN marks · Ocean · Air · 30+ years. Keep proof labels compact and values bold. The membership cell ("Global networks") shows the WCA Inter Global, MPL and EAN marks, in that order, all `56px` high, in place of a text value, so every credential is visible on the first desktop screen (on phones and tablets the strip sits below the photo panel, as it always has; moving it is a separate decision); their `alt` texts are "WCA Inter Global member", "MarcoPoloLine Group (MPL) member" and "EAN Networks member". The three marks sit on one line from `390px` up: below `lg` the membership cell spans the full row, and from `lg` it is the wider column (`1.4fr 1fr 1fr`). They wrap only on narrower phones. This is the page's one full credential set (see **The Say It Once Rule**).
- Route-control visual should suggest global network, technology, ocean/air/data coordination.
- The photo panel crossfades four slides every 7s, and the credit line changes with them. Because it moves on its own for more than 5 seconds, it carries a 44px pause/play button in its top-right corner (WCAG 2.2.2 Pause, Stop, Hide), labelled in the page language. Pausing freezes the slide and its credit together. Under `prefers-reduced-motion` the first slide stays put and the button is hidden.

### Service Cards

- Render services as numbered full-width rows (index · title · description · arrow) on a white band. Each row is one link with a hover fill; the arrow becomes a bronze disc on hover and is hidden below `sm` so it never wraps onto its own line.
- Service rows should communicate operational ownership. The current rows are Ocean Freight, Air Freight, Special Cargo, Incoterms & Pickup, and BridgeLogis (external).
- For external services, open in a new tab and include accessible labeling.
- Avoid internal-margin, profit, or operationally sensitive language in public service cards.

### Network Section

- Use a dark section to create authority and contrast with the service area.
- WCA/member/partner coverage proof should be explicit and visible.
- **Network marks** — vectors converted from the networks' distributed PDFs, rendered by `NetworkBadge`. The order is always WCA, MPL, EAN, and all marks share the same height (equal weight):

  | Mark | File | Where | Height |
  |---|---|---|---|
  | **WCAworld** (umbrella brand, most recognized) | `public/assets/wcaworld-logo-{dark,white}.svg` | Footer, next to the KSWAYS logo — every page | `52px` |
  | **WCA Inter Global** (the network KSWAYS belongs to) | `public/assets/wca-inter-global-badge-{dark,white}.svg` | Home › hero proof strip only, labelled "Global network" (alt "WCA Inter Global member"). Moved from the Network section on 2026-11-05 so membership shows on the first desktop screen; it is not repeated there | `56px` |
  | **MPL** (MarcoPoloLine Group, member since 2026-12-18) | `public/assets/mpl-logo-{dark,white}.svg` | Footer after WCAworld (`52px`), and Home › hero proof strip after WCA Inter Global (`56px`) | `52px` / `56px` |
  | **EAN** (EAN Networks, member since 2026) | `public/assets/ean-logo-{dark,white}.svg` | Footer after MPL (`52px`), and Home › hero proof strip after MPL (`56px`) | `52px` / `56px` |

  Network marks are always single-colour (user decisions, 2026-12-19 and 2026-12-23: the colour marks on light plates drew more attention than the KSWAYS logo). Dark theme: solid white `*-white.svg`, the official artwork with the light plate removed and every fill and stroke set to `#ffffff`. Light theme: solid ink `*-dark.svg`, the same files with `#ffffff` replaced by `#001112` and nothing else changed. Shapes are never cropped, redrawn or re-lettered. The original colour files (`wcaworld-logo.svg`, `wca-inter-global-badge.svg`, `mpl-logo.svg`, `ean-logo.webp`) stay as masters only. EAN supplies raster images only, so its SVG is a trace of the white artwork in the 1190px master, checked by overlay (no edge off by more than 1px); swap the files if an official vector arrives. EAN is drawn at 86% of the cell height so its visible size matches the WCA mark; do not go lower, its small "NETWORKS" line stops being legible. Below `52px` the WCAworld "world" lettering stops being legible.

  Every network mark links to its network's official site in a new tab (`target="_blank" rel="noopener noreferrer"`): WCA marks → `https://www.wcaworld.com`, MPL → `https://www.marcopololine.com`, EAN → `https://www.ean-network.com` (user request, 2026-12-21). The link's accessible name is the mark's alt text; hover dims the mark to 80% opacity.

  The white WCA files keep the transparent space where the plate was, so `NetworkBadge` draws the MPL wordmark at 70% of the cell height inside a cell of the same height as the WCA mark, with no background. Replace the white and ink files with official one-colour and reverse versions if WCA or MPL supply them, and check both networks' logo usage rules when they arrive (still pending).
- **Email-signature asset stays off the site.** The WCA JPEG with the member ID and expiry date baked in is for email signatures only. Neither the image nor its ID/expiry text appears on the site (asserted in `HomePage.render.test.tsx`) — an expiry date in public copy silently goes stale.
- **WCAworld benefit seals (WQS · PartnerPay)** — rendered by `WcaMemberTools`, copy in COPY.md "WCAworld member tools":

  | Where | Tone | Seal | Layout |
  |---|---|---|---|
  | Home › Network section, under the points | `dark` | `64px` | two columns from `sm`, seal top-aligned with its text |
  | `/network/korea-agent-network`, white band before the checklist | `light` | `96px` | one item per row (two columns squeezed the text to ~150px) |

  Not on service pages — shippers are not WCAworld members. Sources are the official high-res PNGs from each product's own site (the wcaworld.com benefit pages only carry 150px/200px copies), trimmed to `384px` = 2× the largest display size; `next/image` serves display-size WebP. Seals carry their own edge, so they need no plate on either surface.
- **Partner cooperation principles** (`/network/korea-agent-network`, paper band after the member tools): numbered items under a 2px navy top rule, `md` 2 columns / `lg` 3 columns. Keep the item count a multiple of the column count (currently 6) so the last row never leaves an orphan — merge related principles rather than adding a seventh. Copy and its Code of Ethics sources: COPY.md §7.4.
- Copy must position KSWAYS as globally connected, ocean-strong, and accountable—not merely Korea-based.

### Form Field

The readability reference for controls (quote form): a visible boundary, a legible placeholder, and an error that never relies on color alone.

- Label above the field, 14px / `900` in `text-subtle` (ink 76%), with a bronze `accent-ink` `*` on required fields. Never use the placeholder as the label.
- Helper line under the field: 12px / `600` ink 66% (off-token, see **Still open**). It carries the format hints that do not fit the placeholder.
- Placeholder: `muted` at regular weight, so it never reads as typed data next to the `600` value. Example values start with "e.g."; every single-line placeholder fits a 320px-wide field, and longer format hints go in the helper line under the field. Enforced by `src/lib/quote-form.test.ts` and `e2e/placeholder-fit.spec.ts` (design review F-003). The fit check is font-dependent, so it runs in the visual suite inside the pinned Playwright image, not in the e2e job.
- Field: `paper` fill, 1px `border-control`, 16px radius, at least 48px high, value 16px / `600` `ink`. On focus the fill turns `white` and the border `tertiary`; the indicator itself is the two-tone ring (see **Focus**). DG fields, when the cargo type is DG, switch to a `white` fill with a full-strength `accent-ink` border inside an `accent-tint` group.
- Missing fields: one form-level message in `warning` (14px / `900`) lists every required field still empty, and each step tab shows its progress (`2 of 3 required`).
- Per-field errors, shown from the first failed "Choose email app" press until the field is filled: a 2px `warning` border, `aria-invalid="true"`, and a 14px / `600` `warning` message with an alert icon ("Enter company name to continue."), tied to the field by `aria-describedby`. Nothing is flagged before the visitor tries to continue. Enforced by `QuoteForm.render.test.tsx`.

### Contact CTA

- Use a dark, rounded CTA block near the end of the page. It is a fixed dark island: navy in both themes.
- Contact copy should encourage structured cargo details, partner introductions, or Google Meet/Cal.com consultation through `info@ksways.co`.
- The floating Cal.com "Book a consultation" button must never cover a primary action or proof content. It is hidden on `/quote` and `/kr/quote` (`<main data-cal-hidden>`, which already carry a booking link), on the privacy policy pages and while any `[data-cal-hide-zone]` is on screen (home hero with its proof strip, and the contact section). `scroll-padding-bottom: 96px` keeps keyboard focus clear of it (WCAG 2.4.11). Guarded by `e2e/cal-floating.spec.ts`.
- Buttons must stack full-width on mobile and remain at least `52px` high.

### Footer

- Footer is a trust-closing surface, not a decorative afterthought. It sits on `bg-band`: warm off-white in the light theme, navy in the dark theme, with the theme's KSWAYS logo and network marks.
- Include the official logo, global logistics tagline, WCA/ocean/air credential cards, company/service/contact navigation, legal company name, email, and copyright.
- Footer links must be at least `44px` high on mobile.
- Footer text must preserve the legal entity line `KSWAYS CO.,LTD.`, its business registration number (`196-81-01177`), and `info@ksways.co`.

## Do's and Don'ts

### Do

- Do lead with global ocean and air logistics, WCA network, and ocean freight strength.
- Do use the official KSWAYS logo assets instead of text placeholders.
- Do keep CTAs clear: quote, partner enquiry, schedule consultation.
- Do verify mobile typography, CTA stacking, footer links, and proof cards at `390px` width.
- Do preserve high contrast between dark surfaces and white/gold text, and verify any accent pairing against the contrast table in **Colors** before shipping.
- Do write the brand as `KSWAYS`, one word, in public-facing copy.
- Do keep the public tone polished, concise, and partner-ready.

### Don't

- Do not describe KSWAYS primarily as a Korea-based local company.
- Do not put a space in the brand or change its case (`KS WAYS`, `KS Ways`, `KSWays`) — `KSWAYS` is the only correct form (owner decision 2026-12-26). Enforced by `src/site-quality.test.ts`, which walks the exported copy data rather than grepping files, so identifiers like `NEXT_PUBLIC_KSWAYS_BOOKING_URL` do not false-positive.
- Do not add arbitrary colors outside the navy/bronze/gold/steel/paper palette.
- Do not place white text on the bronze accent (`#B88A5A`); it measures 3.08:1 and fails WCAG AA.
- Do not change a palette value in one component only — the palette is asserted site-wide by `src/brand-palette.test.ts`.
- Do not distort, recolor, or replace official logo assets with text-only placeholders.
- Do not create mobile CTAs that are narrow, cramped, or under `44px` high.
- Do not leak internal pricing, margin, or private operational assumptions into public copy.
- Do not rely on build success alone for design changes; use screenshot/DOM QA for production-facing UI.
