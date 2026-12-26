import Link from 'next/link';
import { incotermTerms, type IncotermTerm, type ServicePage } from '@/lib/service-pages';
import { homeContent } from '@/lib/content';
import { koreanTwinPath } from '@/lib/i18n';
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, serviceJsonLd, siteUrl } from '@/lib/seo';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { BodyText, CardHeading, SectionHeading } from './Typography';
import { WcaMemberTools } from './WcaMemberTools';

const monoLabelClass = 'font-mono text-xs font-semibold uppercase tracking-[.12em]';

function sectionAnchor(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** 긴 리드(70단어+)를 첫 문장과 나머지로 나눠, 첫 문장만 크게 보여 준다. */
function splitLead(lead: string): { first: string; rest: string } {
  const [first, ...rest] = lead.split(/(?<=\.)\s+/);
  return { first, rest: rest.join(' ') };
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const incotermsAnchor = 'incoterms-2020-rules';

const modeLabel: Record<IncotermTerm['mode'], string> = {
  any: 'All modes',
  sea: 'Sea & inland waterway only',
};

/** Incoterms® 2020 규칙 11개를 E/F/C/D 묶음으로 — 누가 본선 운송을 잡는지가 묶음의 기준이다. */
function IncotermsGrid({ incoterms }: { incoterms: NonNullable<ServicePage['incoterms']> }) {
  return (
    <section id={incotermsAnchor} aria-labelledby="incoterms-heading" className="scroll-mt-8 border-t border-hairline bg-raised">
      <div className="mx-auto max-w-[1280px] px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-end lg:gap-16">
          <div>
            <p className={`${monoLabelClass} text-accent-text`}>{incoterms.heading}</p>
            <SectionHeading id="incoterms-heading" size="md" className="mt-4">
              {incoterms.title}
            </SectionHeading>
          </div>
          <BodyText measure="default">{incoterms.body}</BodyText>
        </div>

        <div className="mt-14 grid gap-14">
          {incoterms.groups.map((group) => (
            <article key={group.family} aria-labelledby={`incoterms-family-${group.family}`} className="grid gap-8 border-t-2 border-ink pt-8 lg:grid-cols-[.8fr_2.2fr] lg:gap-16">
              <div>
                <p aria-hidden="true" className="font-mono text-[26px] font-semibold leading-none text-accent-text">{group.family}</p>
                <CardHeading id={`incoterms-family-${group.family}`} className="mt-4">
                  <span className="sr-only">{group.family} — </span>
                  {group.title}
                </CardHeading>
                <BodyText size="md" className="mt-2.5">{group.body}</BodyText>
              </div>
              <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
                {group.terms.map((term) => (
                  <li key={term.code} className="border-t border-hairline pt-5">
                    <dl>
                      <dt className="font-mono text-2xl font-semibold tracking-[.04em] text-ink">{term.code}</dt>
                      <dd className="mt-1 font-bold text-ink">{term.name}</dd>
                    </dl>
                    <p className={`${monoLabelClass} mt-3 ${term.mode === 'sea' ? 'text-accent-text' : 'text-subtle'}`}>{modeLabel[term.mode]}</p>
                    <BodyText size="md" className="mt-2.5">{term.delivery}</BodyText>
                    {term.href ? (
                      <Link href={term.href} className="mt-2 inline-flex min-h-11 items-center gap-2 font-extrabold text-ink underline decoration-accent decoration-2 underline-offset-[6px] transition hover:decoration-ink">
                        {term.linkLabel ?? term.code}
                        <ArrowIcon />
                      </Link>
                    ) : null}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** 서비스 페이지마다 같은 인코텀즈 띠를 둔다 — 한 조건만 강조되지 않게(벤치마킹: SAR). */
function IncotermsStrip({ scope }: { scope: NonNullable<ServicePage['incotermsStrip']> }) {
  const terms = incotermTerms().filter((term) => scope === 'all' || term.mode === 'any');
  return (
    <aside aria-labelledby="incoterms-strip-heading" className="mt-12 border-t border-ink pt-10">
      <p className={`${monoLabelClass} text-subtle`}>Incoterms® 2020</p>
      <h2 id="incoterms-strip-heading" className="mt-3 text-[22px] font-extrabold leading-[1.2] tracking-[-.02em] sm:text-[26px]">
        {scope === 'air' ? 'The rules that work for air freight' : 'Shipments under any of the eleven rules'}
      </h2>
      <BodyText measure="default" className="mt-4">
        {scope === 'air'
          ? 'Whether the buyer nominates KSWAYS under EXW or FCA, or the Korean seller books under CPT, CIP, DAP, or DDP, we confirm where cost and risk change hands before quoting. FAS, FOB, CFR, and CIF are sea rules and are not used for air cargo.'
          : 'Whether the buyer nominates KSWAYS under EXW, FCA, or FOB, or the Korean seller books under CFR, CIF, DAP, or DDP, we confirm where cost and risk change hands before quoting.'}
      </BodyText>
      <ul aria-label="Incoterms rules" className="mt-6 flex flex-wrap gap-2">
        {terms.map((term) => (
          <li key={term.code} title={term.name} className="rounded-full border border-hairline px-3.5 py-1.5 font-mono text-sm font-semibold tracking-[.04em] text-ink">
            {term.code}
          </li>
        ))}
      </ul>
      <Link href="/services/incoterms-korea" className="mt-4 inline-flex min-h-11 items-center gap-2 font-extrabold text-ink underline decoration-accent decoration-2 underline-offset-[6px] transition hover:decoration-ink">
        How each rule splits cost and risk
        <ArrowIcon />
      </Link>
    </aside>
  );
}

const CRUMBS: Record<'services' | 'network' | 'guides', { label: string; href?: string }> = {
  services: { label: 'Services', href: '/#services' },
  network: { label: 'Network', href: '/#network' },
  // There is no guides index page yet, so the crumb is plain text rather than a link to nowhere.
  guides: { label: 'Guides' },
};

export function ServiceLandingPage({ page, basePath }: { page: ServicePage; basePath: 'services' | 'network' | 'guides' }) {
  const quoteHref = page.quoteServiceKey ? `/quote?service=${page.quoteServiceKey}` : '/quote';
  const pageUrl = `${siteUrl}/${basePath}/${page.slug}`;
  const lead = splitLead(page.lead);
  const crumb = CRUMBS[basePath];
  // A guide is an article, not an offer: it keeps the FAQ schema but must not claim to be a Service.
  const isGuide = basePath === 'guides';
  // Schema breadcrumb mirrors the visible one, but a crumb without its own page (Guides) is left out,
  // because every item before the last must have a URL.
  const breadcrumbTrail = [
    { name: 'Home', url: siteUrl },
    ...(crumb.href ? [{ name: crumb.label, url: `${siteUrl}${crumb.href}` }] : []),
    { name: page.eyebrow, url: pageUrl },
  ];

  return (
    <main className="min-h-screen bg-surface text-ink">
      <script
        id={`${isGuide ? 'article' : 'service'}-jsonld-${page.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            isGuide
              ? articleJsonLd({
                  headline: page.title,
                  description: String(page.meta.description ?? page.lead),
                  url: pageUrl,
                  datePublished: page.published ?? page.contentUpdated,
                  dateModified: page.contentUpdated,
                })
              : serviceJsonLd({ name: page.eyebrow, description: page.lead, url: pageUrl }),
          ),
        }}
      />
      <script
        id={`breadcrumb-jsonld-${page.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(breadcrumbTrail)) }}
      />
      <script
        id={`service-faq-jsonld-${page.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(page.faqs)) }}
      />

      <section aria-labelledby="service-heading" className="bg-band text-ink">
        <SiteHeader nav={homeContent.en.nav} homeHref="/" toggleHref={koreanTwinPath(`/${basePath}/${page.slug}`) ?? '/kr'} quoteHref={quoteHref} />

        <div id="content" className="mx-auto max-w-[1280px] px-6 pb-16 pt-10 sm:px-10 lg:px-14 lg:pb-20 lg:pt-16">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-ink/72">
              <li>
                {crumb.href ? (
                  <Link href={crumb.href} className="inline-flex min-h-11 items-center transition hover:text-ink">{crumb.label}</Link>
                ) : (
                  <span className="inline-flex min-h-11 items-center">{crumb.label}</span>
                )}
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-accent-text">{page.eyebrow}</li>
            </ol>
          </nav>
          <h1 id="service-heading" className="ks-type-hero mt-4 max-w-[14em] text-[clamp(40px,10.5vw,52px)] font-black leading-[1.04] tracking-[-.028em] text-balance sm:text-[clamp(48px,5.6vw,80px)] sm:leading-[1.02] sm:tracking-[-.03em]">
            {page.title}
          </h1>
          <div className="mt-8 grid max-w-[1120px] gap-5 lg:grid-cols-2 lg:gap-14">
            <p className="text-lg font-medium leading-[1.65] text-ink/92 text-pretty ks-type-body-lg">{lead.first}</p>
            {lead.rest ? <p className="ks-type-body-lg text-lg leading-[1.65] text-ink/76 text-pretty">{lead.rest}</p> : null}
          </div>
          <div className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a href={quoteHref} className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-accent px-7 font-extrabold text-navy transition hover:bg-accent-strong sm:w-auto">
              Send shipment details
              <ArrowIcon />
            </a>
            <Link href="/#services" className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full border border-ink/45 px-7 font-bold text-ink transition hover:border-ink hover:bg-ink/[.06] sm:w-auto">
              {isGuide ? 'See our services' : 'Back to services'}
            </Link>
          </div>
        </div>

        {page.trustCards ? (
          <div className="border-t border-hairline">
            <div className="mx-auto max-w-[1280px] px-6 pt-8 sm:px-10 lg:px-14">
              <p className={`${monoLabelClass} text-accent-text`}>Partner confidence</p>
              <div className="grid lg:grid-cols-3">
                {page.trustCards.map((card) => (
                  <article key={card.label} className="border-b border-hairline py-7 last:border-b-0 lg:border-b-0 lg:border-r lg:pb-10 lg:pr-8 lg:last:border-r-0 lg:[&:not(:first-child)]:pl-8">
                    <p className={`${monoLabelClass} text-ink/72`}>{card.label}</p>
                    <h2 className="mt-2.5 text-2xl font-extrabold tracking-[-.02em] text-ink">{card.value}</h2>
                    <BodyText size="md" className="mt-2.5">{card.body}</BodyText>
                  </article>
                ))}
              </div>
            </div>
          </div>
        ) : null}
        <div className="h-1 bg-accent" />
      </section>

      <div className="mx-auto flex max-w-[1280px] flex-wrap items-start gap-x-18 gap-y-10 px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
        <nav aria-label="On this page" className="flex-[1_1_240px]">
          <p className={`${monoLabelClass} text-subtle`}>On this page</p>
          <ul className="mt-3">
            {[...page.sections.map((section) => ({ title: section.title, anchor: sectionAnchor(section.title) })), ...(page.incoterms ? [{ title: page.incoterms.title, anchor: incotermsAnchor }] : [])].map((section) => (
              <li key={section.anchor}>
                <a
                  href={`#${section.anchor}`}
                  className="flex min-h-11 items-center border-l-2 border-hairline py-2 pl-4 text-sm font-semibold leading-snug text-ink/78 transition hover:border-accent hover:text-ink"
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 flex-[999_1_560px]">
          {page.sections.map((section, index) => (
            <article
              key={section.title}
              id={sectionAnchor(section.title)}
              className={`scroll-mt-8 ${index === 0 ? 'pb-12' : 'border-t border-ink py-12'} last:pb-0`}
            >
              <h2 className="text-[22px] font-extrabold leading-[1.2] tracking-[-.02em] sm:text-[26px]">{section.title}</h2>
              <BodyText measure="default" className="mt-4">{section.body}</BodyText>
              {section.items ? (
                <ul className="mt-6 grid border-t border-hairline sm:grid-cols-2 sm:gap-x-8">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3 border-b border-hairline py-4 font-semibold leading-normal">
                      <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rounded-[2px] bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
          {page.incotermsStrip ? <IncotermsStrip scope={page.incotermsStrip} /> : null}
          {page.related ? (
            <aside aria-label="Related pages" className="mt-12 border-t border-ink pt-10">
              <p className={`${monoLabelClass} text-subtle`}>Related</p>
              <ul className="mt-4 grid gap-6">
                {page.related.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="inline-flex min-h-11 items-center gap-2 text-lg font-extrabold tracking-[-.01em] text-ink underline decoration-accent decoration-2 underline-offset-[6px] transition hover:decoration-ink">
                      {link.label}
                      <ArrowIcon />
                    </Link>
                    <BodyText size="md" measure="default" className="mt-1.5">{link.body}</BodyText>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>
      </div>

      {page.incoterms ? <IncotermsGrid incoterms={page.incoterms} /> : null}

      {page.memberTools ? (
        <section aria-labelledby="member-tools-heading" className="border-t border-hairline bg-raised">
          <div className="mx-auto grid max-w-[1280px] gap-10 px-6 py-20 sm:px-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-14 lg:py-24">
            <div>
              <SectionHeading id="member-tools-heading" size="md">
                {page.memberTools.title}
              </SectionHeading>
              <BodyText measure="default" className="mt-5">{page.memberTools.body}</BodyText>
            </div>
            <WcaMemberTools heading={page.memberTools.heading} items={page.memberTools.items} tone="light" />
          </div>
        </section>
      ) : null}

      {page.principles ? (
        <section aria-labelledby="principles-heading" className="border-t border-hairline">
          <div className="mx-auto max-w-[1280px] px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
            <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-end lg:gap-16">
              <div>
                <p className={`${monoLabelClass} text-accent-text`}>{page.principles.heading}</p>
                <SectionHeading id="principles-heading" size="md" className="mt-4">
                  {page.principles.title}
                </SectionHeading>
              </div>
              <BodyText measure="default">{page.principles.body}</BodyText>
            </div>
            <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
              {page.principles.items.map((item, index) => (
                <li key={item.title} className="border-t-2 border-ink pt-5">
                  <p aria-hidden="true" className="font-mono text-[13px] font-semibold text-accent-text">{String(index + 1).padStart(2, '0')}</p>
                  <CardHeading className="mt-2.5">{item.title}</CardHeading>
                  <BodyText size="md" className="mt-2.5">{item.body}</BodyText>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="checklist-heading" className="bg-navy text-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 sm:px-10 lg:px-14 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <SectionHeading id="checklist-heading" size="md" className="max-w-[16em]">
              {page.checklistTitle}
            </SectionHeading>
            <a href={quoteHref} className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-accent px-7 font-extrabold text-navy transition hover:bg-accent-strong sm:w-auto">
              Send shipment details
              <ArrowIcon />
            </a>
          </div>
          <ol className="mt-10 grid border-t border-border-dark md:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
            {page.checklist.map((item, index) => (
              <li key={item} className="flex items-baseline gap-4 border-b border-border-dark py-5 text-lg font-semibold">
                <span aria-hidden="true" className="w-7 shrink-0 font-mono text-[13px] text-accent-soft">{String(index + 1).padStart(2, '0')}</span>
                {item}
              </li>
            ))}
          </ol>
        </div>
        <div className="h-1 bg-accent" />
      </section>

      <section aria-labelledby="service-faq-heading" className="mx-auto max-w-[1280px] px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <p className={`${monoLabelClass} text-subtle`}>FAQ</p>
            <SectionHeading id="service-faq-heading" size="md" className="mt-4">
              Practical answers before you ship.
            </SectionHeading>
          </div>
          <div className="border-t border-ink">
            {page.faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-hairline py-1">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-3 text-lg font-bold tracking-[-.01em] text-ink marker:hidden">
                  <span>{faq.question}</span>
                  <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/25 text-lg transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <BodyText size="md" measure="default" className="mb-6">{faq.answer}</BodyText>
              </details>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter footer={homeContent.en.footer} />
    </main>
  );
}
