# Monthly SEO / AEO KPI template (SEO-3, 2026-12-23)

Fill once a month. Every number names its source. A number that could not be read is written **unconfirmed**, never estimated.

## Sources and what is confirmed

| Source | Status on 2026-12-23 | Notes |
|---|---|---|
| Google Search Console | **Unconfirmed** — no access from the development session | Owner reads it in the GSC dashboard |
| Vercel Web Analytics (page views, referrers) | Installed (`@vercel/analytics` in `RootDocument.tsx`) | Dashboard access not confirmed from here (Vercel MCP returns 403) |
| Vercel custom events (funnel steps) | **Not enabled** | Custom events need a Pro or Enterprise plan (vercel.com/docs/analytics/custom-events); the team's plan is unconfirmed and events may be billed. See "Funnel events" below |
| RFQ log (`docs/seo/rfq-log-template.csv`) | Template only | Kept outside the repo once filled (see below) |
| AEO scorecard (`docs/seo/aeo-scorecard.md`) | Template only | No baseline yet |

## Monthly table

| Metric | Source | This month | Last month | Note |
|---|---|---|---|---|
| Organic clicks, site total | GSC | | | |
| Organic impressions, site total | GSC | | | |
| Clicks + impressions, `/services/exw-pickup-korea` | GSC | | | |
| Clicks + impressions, each `/guides/*` page | GSC | | | |
| Indexed pages vs sitemap (13 URLs) | GSC → Pages | | | |
| Page views, guides and service pages | Vercel Analytics | | | |
| Referrals from AI engines (chatgpt.com, perplexity.ai, copilot, claude.ai, gemini) | Vercel Analytics → Referrers | | | Referrer data is partial; many AI answers send no referrer |
| AEO scorecard total per engine | AEO scorecard | | | |
| RFQs received | RFQ log | | | |
| RFQs by first-touch page (guide / service / home / unknown) | RFQ log | | | |
| Median first-reply hours | RFQ log | | | |
| RFQs quoted / won | RFQ log | | | |

## Funnel steps (measured separately)

| Step | How it is measured today | Measurable on the site? |
|---|---|---|
| 1. Visit a service or guide page | Vercel page views | Yes |
| 2. Click a quote CTA | Not measured | Only with custom events |
| 3. Open the quote form | Vercel page views of `/quote`, `/kr/quote` | Yes |
| 4. Choose an email option in the dialog (default app, Gmail, Outlook, or copy the summary) | Not measured | Only with custom events. "Copy" puts the text on the clipboard and opens no draft, so it is counted as an option chosen, not as a draft created |
| 5. Email actually sent | — | **No.** With the email app, sending happens in the visitor's mail client. Report it as unmeasurable. Requests sent with "Send request" (only when `RESEND_API_KEY` is set) can be counted in the `info@` quote ledger |

RFQs received is a separate KPI, read from the RFQ log. It is not step 5: the log also holds enquiries from phone, WQS, MPL and direct email, and a sent email that never arrives is not in it. Report RFQs whose channel is `quote-form` on their own line if a form-specific figure is needed.

### Funnel events (spec only, not implemented)

To be added only after the owner confirms the plan supports custom events and accepts any cost.

| Event name | When | Allowed properties |
|---|---|---|
| `quote_cta_click` | A quote button is clicked | `page_path`, `locale`, `service_key` (preset key or `none`) |
| `quote_form_view` | The quote form renders | `locale`, `service_key` |
| `quote_email_option` | An option is chosen in the email dialog (only `default`, `gmail` and `outlook` open a draft) | `locale`, `service_key`, `option` (`default` / `gmail` / `outlook` / `copy`) |

**Never send** (brief §4): email addresses, names, company names, phone numbers, cargo descriptions, dimensions, weights, quote contents, the mailto URL, booking or reference numbers, free-text fields. Properties come from the fixed allow-list above, never from form values.

## Privacy

- The RFQ log template has no columns for customer names, contacts, or quote amounts. Do not add them.
- A filled RFQ log is business data: keep it in the company drive, not in this repository.
- Do not publish any enquiry as a case study or success story without the customer's written consent.
