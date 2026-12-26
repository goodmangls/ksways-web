import Link from 'next/link';
import type { ReactNode } from 'react';
import { homeContent } from '@/lib/content';
import { bookingUrl, breadcrumbJsonLd, contactEmail, faqJsonLd, serviceJsonLd, siteUrl } from '@/lib/seo';
import { koreanServicePagePath, type KoreanServicePageData } from '@/lib/service-pages.kr';
import { ArrowIcon } from './ArrowIcon';
import { buildMailto } from './ContactActions';
import { StackingTable } from './PolicyBlocks';
import { ResponsibilityTable } from './ResponsibilityTable';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { BodyText, CardHeading, SectionHeading } from './Typography';

const QUOTE_HREF = '/kr/quote';
const { nav, footer, contact } = homeContent.kr;

const frame = 'mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14';
const sectionSpace = 'py-20 lg:py-24';
const primaryCta = 'inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-accent px-7 font-extrabold text-navy transition hover:bg-accent-strong sm:w-auto';

function JsonLd({ id, data }: { id: string; data: object }) {
  return <script id={id} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** Books a call when a booking URL is configured, otherwise opens a prepared Korean email (as on the home page). */
function ScheduleLink() {
  const external = Boolean(bookingUrl);
  return (
    <a
      href={bookingUrl ?? buildMailto(contactEmail, 'kr', 'schedule')}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full border border-ink/45 px-7 font-bold text-ink transition hover:border-ink hover:bg-ink/[.06] sm:w-auto"
    >
      {contact.schedule}
    </a>
  );
}

function Hero({ page }: { page: KoreanServicePageData }) {
  return (
    <section data-cal-hide-zone aria-labelledby="service-heading" className="bg-band text-ink">
      <SiteHeader nav={nav} homeHref="/kr" toggleHref={`/services/${page.slug}`} quoteHref={QUOTE_HREF} />
      <div id="content" className={`${frame} pb-14 pt-4 sm:pt-10 lg:pb-20 lg:pt-16`}>
        <nav aria-label="현재 위치">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-ink/72">
            <li><Link href="/kr#services" className="inline-flex min-h-11 items-center transition hover:text-ink">{nav.services}</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold text-accent-text">{page.name}</li>
          </ol>
        </nav>
        <h1 id="service-heading" className="ks-type-hero mt-4 max-w-[14em] text-[clamp(40px,10.5vw,52px)] font-black leading-[1.04] tracking-[-.028em] text-balance sm:text-[clamp(48px,5.6vw,80px)] sm:leading-[1.02] sm:tracking-[-.03em]">
          {page.title}
        </h1>
        <p className="ks-type-body-lg ks-measure mt-6 max-w-[34em] text-lg font-medium leading-[1.65] text-ink/92 text-pretty lg:mt-8">{page.lead}</p>
        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a id="hero-quote" href={QUOTE_HREF} className={primaryCta}>{contact.quote}<ArrowIcon /></a>
          <ScheduleLink />
        </div>
      </div>
      <div className="h-1 bg-accent" />
    </section>
  );
}

/** Heading on the left, introduction on the right, as on the English service pages. */
function SectionIntro({ id, title, body }: { id: string; title: string; body: string }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[.8fr_1.2fr] lg:items-end lg:gap-16">
      <SectionHeading id={id} size="md">{title}</SectionHeading>
      <BodyText measure="default">{body}</BodyText>
    </div>
  );
}

/** Paper and raised bands alternate; which one a section gets depends on its place on the page. */
type Tone = 'plain' | 'raised';

function Band({ id, tone, first = false, children }: { id: string; tone: Tone; first?: boolean; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className={`${first ? '' : 'border-t border-hairline'} ${tone === 'raised' ? 'bg-raised' : ''}`}>
      <div className={`${frame} ${sectionSpace}`}>{children}</div>
    </section>
  );
}

function Schedule({ data }: { data: NonNullable<KoreanServicePageData['schedule']> }) {
  return (
    <Band id="schedule-heading" tone="raised" first>
      <SectionIntro id="schedule-heading" title={data.title} body={data.body} />
      <ul className="mt-10 grid border-t border-ink md:grid-cols-2 md:gap-x-16 lg:mt-12">
        {data.items.map((item) => (
          <li key={item.title} className="border-b border-hairline py-7">
            <CardHeading>{item.title}</CardHeading>
            <BodyText size="md" measure="default" className="mt-2.5 text-pretty">{item.body}</BodyText>
          </li>
        ))}
      </ul>
    </Band>
  );
}

function Responsibility({ data, first }: { data: KoreanServicePageData['responsibility']; first: boolean }) {
  return (
    <Band id="responsibility-heading" tone="plain" first={first}>
      <SectionIntro id="responsibility-heading" title={data.title} body={data.body} />
      <div className="mt-10 lg:mt-12"><ResponsibilityTable steps={data.steps} labelledBy="responsibility-heading" /></div>
      <BodyText size="md" measure="default" className="mt-8">{data.note}</BodyText>
    </Band>
  );
}

function TableSection({ id, data, tone }: { id: string; data: KoreanServicePageData['comparison']; tone: Tone }) {
  return (
    <Band id={id} tone={tone}>
      <SectionIntro id={id} title={data.title} body={data.body} />
      <div className="mt-10"><StackingTable large label={data.title} columns={data.columns} rows={data.rows} /></div>
    </Band>
  );
}

function Scope({ data, tone }: { data: KoreanServicePageData['scope']; tone: Tone }) {
  return (
    <Band id="scope-heading" tone={tone}>
      <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <SectionHeading id="scope-heading" size="md">{data.title}</SectionHeading>
        <ul className="border-t border-ink">
          {data.items.map((item) => (
            <li key={item.title} className="border-b border-hairline py-7">
              <CardHeading>{item.title}</CardHeading>
              <p className="ks-type-body-lg mt-2.5 text-lg leading-[1.65] text-ink">{item.body}</p>
              <BodyText size="md" className="mt-1.5">{item.condition}</BodyText>
            </li>
          ))}
        </ul>
      </div>
    </Band>
  );
}

function Incoterms({ data, tone }: { data: KoreanServicePageData['incoterms']; tone: Tone }) {
  return (
    <Band id="incoterms-heading" tone={tone}>
      <SectionIntro id="incoterms-heading" title={data.title} body={data.body} />
      <ul className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-12">
        {data.groups.map((group) => (
          <li key={group.title} className="border-t-2 border-ink pt-6">
            <CardHeading>{group.title}</CardHeading>
            <p className="mt-3 font-mono text-lg font-semibold tracking-[.04em] text-ink">{group.codes.join(' · ')}</p>
            <BodyText size="md" className="mt-3">{group.body}</BodyText>
          </li>
        ))}
      </ul>
      <Link href={data.href} hrefLang="en" className="mt-10 inline-flex min-h-11 items-center gap-2 font-extrabold text-ink underline decoration-accent decoration-2 underline-offset-[6px] transition hover:decoration-ink">
        {data.linkLabel} (영문)
        <ArrowIcon />
      </Link>
    </Band>
  );
}

/** Air: can it make the date, then who does what. Ocean: who does what, then which container. */
function MiddleSections({ page }: { page: KoreanServicePageData }) {
  if (page.schedule && page.specialCargo) {
    return (
      <>
        <Schedule data={page.schedule} />
        <Responsibility data={page.responsibility} first={false} />
        <Scope data={page.scope} tone="raised" />
        <TableSection id="special-cargo-heading" data={page.specialCargo} tone="plain" />
        <TableSection id="comparison-heading" data={page.comparison} tone="raised" />
        <Incoterms data={page.incoterms} tone="plain" />
      </>
    );
  }
  return (
    <>
      <Responsibility data={page.responsibility} first />
      <TableSection id="comparison-heading" data={page.comparison} tone="raised" />
      <Scope data={page.scope} tone="plain" />
      <Incoterms data={page.incoterms} tone="raised" />
    </>
  );
}

function Checklist({ data }: { data: KoreanServicePageData['checklist'] }) {
  return (
    <section aria-labelledby="checklist-heading" className="bg-navy text-white">
      <div className={`${frame} ${sectionSpace}`}>
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
          <SectionHeading id="checklist-heading" size="md" className="max-w-[16em]">{data.title}</SectionHeading>
          <a href={QUOTE_HREF} className={primaryCta}>{contact.quote}<ArrowIcon /></a>
        </div>
        <ul className="mt-10 grid border-t border-border-dark md:grid-cols-2 md:gap-x-10">
          {data.items.map((item) => (
            <li key={item} className="flex gap-3 border-b border-border-dark py-5 text-lg font-semibold">
              <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-[2px] bg-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="h-1 bg-accent" />
    </section>
  );
}

function Faq({ title, faqs }: { title: string; faqs: KoreanServicePageData['faqs'] }) {
  return (
    <section aria-labelledby="service-faq-heading" className={`${frame} py-20 lg:py-28`}>
      <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <SectionHeading id="service-faq-heading" size="md">{title}</SectionHeading>
        <div className="border-t border-ink">
          {faqs.map((faq) => (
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
  );
}

export function KoreanServicePage({ page }: { page: KoreanServicePageData }) {
  const pageUrl = `${siteUrl}${koreanServicePagePath(page.slug)}`;
  const trail = [
    { name: '홈', url: `${siteUrl}/kr` },
    { name: nav.services, url: `${siteUrl}/kr#services` },
    { name: page.name, url: pageUrl },
  ];

  return (
    <main className="min-h-screen break-keep bg-surface text-ink">
      <JsonLd id={`service-jsonld-${page.slug}`} data={serviceJsonLd({ name: page.name, description: page.lead, url: pageUrl })} />
      <JsonLd id={`breadcrumb-jsonld-${page.slug}`} data={breadcrumbJsonLd(trail)} />
      <JsonLd id={`service-faq-jsonld-${page.slug}`} data={faqJsonLd(page.faqs)} />
      <Hero page={page} />
      <MiddleSections page={page} />
      <Checklist data={page.checklist} />
      <Faq title={page.faqTitle} faqs={page.faqs} />
      <SiteFooter footer={footer} />
    </main>
  );
}
