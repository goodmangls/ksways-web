import Image from 'next/image';
import Link from 'next/link';
import { Package, Route, ShieldAlert } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import { getLocalizedPath } from '@/lib/i18n';
import type { homeContent } from '@/lib/content';
import { bookingUrl, faqJsonLd, homeFaqs, organizationJsonLd } from '@/lib/seo';
import { getHeroSlides } from '@/lib/hero-slides';
import { servicePhotos, type PhotoServiceKey } from '@/lib/service-photos';
import { ContactActions } from './ContactActions';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { BodyText, CardHeading, SectionHeading } from './Typography';
import { NetworkBadge } from './NetworkBadge';
import { WcaMemberTools } from './WcaMemberTools';
import { ArrowIcon } from './ArrowIcon';
import { HeroPhotoPanel } from './HeroPhotoPanel';

type HomeCopy = (typeof homeContent)[Locale];

type Props = {
  locale: Locale;
  copy: HomeCopy;
};

const heroBackgroundSlides = getHeroSlides();

const moreServiceIcons = { special: ShieldAlert, incoterms: Route, bridgelogis: Package } as const;

// 섹션 제목·본문의 가독성 기준(DESIGN.md "Readability")은 Typography 컴포넌트가 갖고 있다.
const monoLabelClass = 'font-mono text-[13px] font-semibold text-accent-text';

function CheckIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true" className="mt-0.5 shrink-0">
      <circle cx="11" cy="11" r="10" className="stroke-accent" strokeWidth="1.5" />
      <path d="M6.5 11.2l3 3 6-6.4" className="stroke-accent-soft" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function HighlightedHeadline({ headline }: { headline: string }) {
  const english = headline.split(' global ');
  if (english.length === 2) {
    return (
      <>
        {english[0]} <span className="text-accent-text">global</span> {english[1]}
      </>
    );
  }

  const korean = headline.split('글로벌');
  if (korean.length === 2) {
    return (
      <>
        {korean[0]}<span className="text-accent-text">글로벌</span>{korean[1]}
      </>
    );
  }

  return headline;
}

export function HomePage({ locale, copy }: Props) {
  const alternateLocale: Locale = locale === 'en' ? 'kr' : 'en';
  const toggleHref = getLocalizedPath(locale === 'en' ? '/' : '/kr', alternateLocale);
  // 국문 홈의 견적 버튼은 국문 견적서로 간다(언어 유지).
  const quoteHref = getLocalizedPath('/quote', locale);
  const networkHref = '/network/korea-agent-network';
  const contactPhoneHref = `tel:${copy.contact.phone.replace(/[^+\d]/g, '')}`;
  const faqs = homeFaqs[locale];
  const coreServices = copy.operating.services.filter((service) => service.tier === 'core');
  const moreServices = copy.operating.services.filter((service) => service.tier === 'more');

  return (
    <main className={`min-h-screen bg-surface text-ink ${locale === 'kr' ? 'break-keep' : ''}`}>
      <script
        id={`organization-jsonld-${locale}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd(locale)) }}
      />
      <script
        id={`faq-jsonld-${locale}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      {/* data-cal-hide-zone: the floating Cal.com button hides while the hero and its proof strip are on screen. */}
      <section data-cal-hide-zone aria-labelledby="hero-heading" className="relative isolate bg-band text-ink">
        <SiteHeader nav={copy.nav} homeHref={locale === 'en' ? '/' : '/kr'} toggleHref={toggleHref} quoteHref={quoteHref} isHome />

        <div id="content" className="relative z-10 mx-auto grid w-full max-w-[1280px] items-center gap-12 px-6 pb-16 pt-10 sm:px-10 lg:min-h-[640px] lg:grid-cols-[1.05fr_.95fr] lg:gap-14 lg:px-14 lg:pb-20 lg:pt-14">
          <div>
            <p className="font-mono text-[13px] font-semibold uppercase tracking-[.12em] text-accent-text">{copy.hero.eyebrow}</p>
            <h1 id="hero-heading" className="ks-type-hero mt-6 text-[clamp(40px,11vw,52px)] font-black leading-[1.04] tracking-[-.028em] text-balance sm:text-[clamp(52px,6.2vw,88px)] sm:leading-[1] sm:tracking-[-.03em]">
              <HighlightedHeadline headline={copy.hero.headline} />
            </h1>
            <p className="mt-6 max-w-[26em] text-[22px] font-bold tracking-[-.015em] text-ink text-balance sm:text-[26px]">{copy.hero.subline}</p>
            <p className="ks-type-body-lg ks-measure mt-4 max-w-[34em] text-lg leading-[1.6] text-ink/76 text-pretty">{copy.hero.lead}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label={locale === 'kr' ? '주요 서비스와 네트워크' : 'Core services and networks'}>
              {copy.hero.tags.map((tag) => (
                <li key={tag} className="rounded-full border border-ink/20 px-3.5 py-1.5 font-mono text-[13px] font-semibold text-ink/86">{tag}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a href={quoteHref} className="inline-flex min-h-[52px] w-full justify-center items-center gap-2.5 rounded-full bg-accent px-7 font-extrabold text-navy transition hover:bg-accent-strong sm:w-auto">
                {copy.hero.primaryCta}
                <ArrowIcon />
              </a>
              <a href="#network" className="inline-flex min-h-[52px] w-full justify-center items-center rounded-full border border-ink/45 px-7 font-bold text-ink transition hover:border-ink hover:bg-ink/[.06] sm:w-auto">{copy.hero.secondaryCta}</a>
            </div>
          </div>
          <HeroPhotoPanel slides={heroBackgroundSlides} locale={locale} />
        </div>

        <div id="company" className="scroll-mt-24 border-t border-hairline">
          <div className="mx-auto grid max-w-[1280px] gap-3 px-6 pt-9 sm:px-10 lg:grid-cols-[.9fr_1.1fr] lg:items-baseline lg:gap-16 lg:px-14 lg:pt-11">
            <h2 id="company-heading" className="text-[22px] font-extrabold leading-[1.2] tracking-[-.02em] text-ink text-balance sm:text-[26px]">{copy.company.headline}</h2>
            <BodyText size="md" measure="default">{copy.company.body}</BodyText>
          </div>
          <dl className="mx-auto grid max-w-[1280px] px-6 sm:grid-cols-2 sm:px-10 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-14" aria-label="Key proof points">
            {/* 마크 세 개가 한 줄에 서도록 태블릿은 마크 칸을 한 줄 전체로, 데스크톱은 첫 칸을 넓게 쓴다 */}
            {copy.hero.proof.map((item) => (
              <div key={item.label} className={`flex flex-col-reverse gap-2.5 border-b border-hairline py-7 sm:py-9 ${item.marks ? 'sm:col-span-2 lg:col-span-1 lg:border-b-0 lg:border-r lg:pr-8' : 'last:border-b-0 sm:border-b-0 sm:border-r sm:pr-8 sm:last:border-r-0 sm:last:pl-8 lg:pl-8'}`}>
                <dt className="text-sm text-ink/76">{item.label}</dt>
                {item.marks ? (
                  <dd className="flex flex-wrap items-center gap-x-4 gap-y-3">
                    {item.marks.map((mark) => (
                      <NetworkBadge key={mark.variant} variant={mark.variant} label={mark.label} height={56} />
                    ))}
                  </dd>
                ) : (
                  <dd className="text-[clamp(28px,3vw,40px)] font-black leading-none tracking-[-.025em] text-ink">{item.value}</dd>
                )}
              </div>
            ))}
          </dl>
        </div>
        <div className="h-1 bg-accent" />
      </section>

      <section id="services" aria-labelledby="services-heading" className="border-y border-hairline bg-raised">
        <div className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
            <SectionHeading id="services-heading" className="max-w-[15em]">{copy.operating.headline}</SectionHeading>
            <BodyText measure="default">{copy.operating.body}</BodyText>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-14 lg:gap-6">
            {coreServices.map((service) => {
              const photo = servicePhotos[service.key as PhotoServiceKey];
              return (
                <li key={service.key} className="group relative flex flex-col overflow-hidden rounded-[22px] border border-hairline bg-surface transition-shadow hover:shadow-raised">
                  <div className="relative aspect-[16/9] overflow-hidden bg-navy-2 md:aspect-[3/2]">
                    <Image
                      src={photo.src}
                      alt={photo.alt[locale]}
                      fill
                      sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <h3 className="text-[22px] font-extrabold tracking-[-.02em]">
                      {/* The link covers the whole card; only the title is its accessible name. */}
                      <Link href={service.href} className="flex items-center justify-between gap-4 after:absolute after:inset-0 after:content-['']">
                        {service.title}
                        <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/20 transition group-hover:border-accent group-hover:bg-accent group-hover:text-navy">
                          <ArrowIcon />
                        </span>
                      </Link>
                    </h3>
                    <BodyText as="span" size="md">{service.body}</BodyText>
                  </div>
                </li>
              );
            })}
          </ul>
          <h3 className="mt-12 font-mono text-[13px] font-semibold uppercase tracking-[.12em] text-accent-text lg:mt-14">{copy.operating.moreHeading}</h3>
          <ul className="mt-4 grid border-t border-hairline md:grid-cols-3 md:gap-x-8">
            {moreServices.map((service) => {
              const Icon = moreServiceIcons[service.key as keyof typeof moreServiceIcons];
              const isExternal = service.href.startsWith('http');
              const linkClass = 'flex items-center gap-3 after:absolute after:inset-0 after:content-[\'\']';
              return (
                <li key={service.key} className="group relative flex gap-4 border-b border-hairline py-6">
                  <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-accent-soft">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <div>
                    <p className="text-lg font-extrabold tracking-[-.01em] text-ink">
                      {isExternal ? (
                        <a href={service.href} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`${service.title} ${locale === 'kr' ? '(새 탭에서 열림)' : 'opens in a new tab'}`}>
                          {service.title}
                          <span aria-hidden="true" className="text-ink/76 transition group-hover:text-accent-text"><ArrowIcon external /></span>
                        </a>
                      ) : (
                        <Link href={service.href} className={linkClass}>
                          {service.title}
                          <span aria-hidden="true" className="text-ink/76 transition group-hover:text-accent-text"><ArrowIcon /></span>
                        </Link>
                      )}
                    </p>
                    <BodyText as="span" size="md" className="mt-1.5 block">{service.body}</BodyText>
                  </div>
                </li>
              );
            })}
          </ul>
          {/* Credits as a list of 44px targets (DESIGN.md click areas), not a run-on sentence of small links. */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 text-xs text-ink/76">
            <span>{copy.operating.photoCredits}</span>
            {coreServices.map((service) => {
              const photo = servicePhotos[service.key as PhotoServiceKey];
              return (
                <span key={photo.id} className="inline-flex items-center gap-1">
                  <a href={photo.creditUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{photo.credit}</a>
                  <span aria-hidden="true">/</span>
                  <a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">Unsplash</a>
                </span>
              );
            })}
          </div>
        </div>
      </section>

      <section id="network" aria-labelledby="network-heading" className="bg-navy text-white">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-16 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-14 lg:py-22">
          <div>
            <SectionHeading id="network-heading" className="max-w-[13em]">{copy.network.headline}</SectionHeading>
            <BodyText tone="inverse" measure="default" className="mt-6">{copy.network.body}</BodyText>
            <Link href={networkHref} className="mt-8 inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-accent-soft/60 px-7 font-bold text-accent-soft transition hover:border-accent-soft hover:bg-accent-soft/[.08]">
              {locale === 'kr' ? '파트너 네트워크 자세히 보기' : 'Explore Korea agent network'}
              <ArrowIcon />
            </Link>
          </div>
          <div className="self-center">
            <ul className="grid border-t border-border-dark sm:grid-cols-2 sm:gap-x-8">
              {copy.network.points.map((point) => (
                <li key={point} className="flex items-start gap-4 border-b border-border-dark py-7 text-lg font-bold">
                  <CheckIcon />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <WcaMemberTools heading={copy.network.tools.heading} items={copy.network.tools.items} tone="dark" />
            </div>
          </div>
        </div>
      </section>

      <section id="solutions" aria-labelledby="solutions-heading" className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 lg:px-14 lg:py-22">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
          <SectionHeading id="solutions-heading">{copy.solutions.headline}</SectionHeading>
          <BodyText measure="default">{copy.solutions.body}</BodyText>
        </div>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 lg:mt-18">
          {copy.solutions.steps.map((step, index) => {
            const [number, title] = step.title.split(' · ');
            const isLast = index === copy.solutions.steps.length - 1;
            return (
              <li key={step.title}>
                <div className="flex items-center gap-3" aria-hidden="true">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full font-mono text-sm font-semibold bg-navy text-accent-soft`}>
                    {number}
                  </span>
                  {/* The line leads to the next step; the last step has none to lead to (design review F-007). */}
                  <span className={`h-0.5 flex-1 ${isLast ? 'invisible' : 'bg-accent'}`} />
                </div>
                <CardHeading size="md" className="mt-4">
                  <span className="sr-only">{number} · </span>
                  {title ?? step.title}
                </CardHeading>
                <BodyText size="md" className="mt-3">{step.body}</BodyText>
              </li>
            );
          })}
        </ol>
      </section>

      <section id="faq" aria-labelledby="faq-heading" className="mx-auto max-w-[1280px] px-6 pb-20 sm:px-10 lg:px-14 lg:pb-28">
        <div className="grid gap-10 border-t border-hairline pt-20 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:pt-24">
          <div>
            <SectionHeading id="faq-heading" size="md">
              {locale === 'kr' ? '자주 묻는 물류 문의' : 'Freight questions, answered clearly.'}
            </SectionHeading>
            <BodyText measure="narrow" className="mt-5">
              {locale === 'kr'
                ? '견적과 파트너십 문의 전에 필요한 핵심 정보를 짧고 명확하게 정리했습니다.'
                : 'Clear answers for ocean freight, air freight, and WCA, MPL and EAN partner enquiries.'}
            </BodyText>
          </div>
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

      <section id="contact" data-cal-hide-zone aria-labelledby="contact-heading" className="mx-auto max-w-[1280px] px-6 pb-20 sm:px-10 lg:px-14 lg:pb-28">
        <div className="rounded-[28px] bg-navy p-8 text-white sm:p-12 lg:flex lg:items-end lg:justify-between lg:gap-16 lg:p-16">
          <div>
            <h2 id="contact-heading" className="ks-type-hero max-w-3xl text-[clamp(34px,9vw,42px)] font-black leading-[1.04] tracking-[-.028em] sm:text-[clamp(40px,4vw,60px)] sm:leading-[1.02] sm:tracking-[-.03em]">{copy.contact.headline}</h2>
            <BodyText tone="inverse" measure="default" className="mt-5">{copy.contact.body}</BodyText>
            <div className="mt-5 flex flex-col gap-1 text-sm font-semibold text-white/86 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7">
              <a href={`mailto:${copy.contact.email}`} className="inline-flex min-h-11 items-center transition hover:text-accent-soft">{copy.contact.email}</a>
              <a href={contactPhoneHref} className="inline-flex min-h-11 items-center transition hover:text-accent-soft">{copy.contact.phone}</a>
              <span className="inline-flex min-h-11 items-center text-white/76">{copy.contact.fax}</span>
            </div>
          </div>
          <ContactActions
            quoteLabel={copy.contact.quote}
            partnerLabel={copy.contact.partner}
            scheduleLabel={copy.contact.schedule}
            email={copy.contact.email}
            locale={locale}
            scheduleUrl={bookingUrl}
          />
        </div>
      </section>

      <SiteFooter footer={copy.footer} />
    </main>
  );
}
