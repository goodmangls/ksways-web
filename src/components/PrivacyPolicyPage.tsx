import Link from 'next/link';
import { homeContent } from '@/lib/content';
import { privacyPolicyLink, type Locale } from '@/lib/i18n';
import { privacyPolicies } from '@/lib/privacy-policy';
import { PolicyBlocks } from './PolicyBlocks';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { BodyText } from './Typography';

/** /privacy and /kr/privacy: one layout, the approved text of each language (src/lib/privacy-policy.*.ts). */
export function PrivacyPolicyPage({ locale }: { locale: Locale }) {
  const policy = privacyPolicies[locale];
  const home = homeContent[locale];
  const isKr = locale === 'kr';
  const homeHref = isKr ? '/kr' : '/';
  const other = privacyPolicyLink[isKr ? 'en' : 'kr'];
  const title = privacyPolicyLink[locale].label;

  return (
    // data-cal-hidden: a floating booking button would sit on top of the policy text (globals.css).
    <main data-cal-hidden className={`min-h-screen bg-surface text-ink ${isKr ? 'break-keep' : ''}`}>
      <section aria-labelledby="privacy-heading" className="bg-band text-ink">
        <SiteHeader nav={home.nav} homeHref={homeHref} toggleHref={other.href} quoteHref={isKr ? '/kr/quote' : '/quote'} />
        <div id="content" className="mx-auto max-w-[1280px] px-6 pb-14 pt-10 sm:px-10 lg:px-14 lg:pb-16 lg:pt-14">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-ink/72">
              <li><Link href={homeHref} className="inline-flex min-h-11 items-center transition hover:text-ink">{policy.home}</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="font-semibold text-accent-text">{title}</li>
            </ol>
          </nav>
          <h1 id="privacy-heading" className="ks-type-hero mt-4 text-[clamp(36px,9vw,48px)] font-black leading-[1.04] tracking-[-.028em] text-balance sm:text-[clamp(44px,4.6vw,64px)]">{title}</h1>
          <p className="mt-5 text-sm font-bold text-ink/78">{policy.effectiveLabel}: {policy.effectiveDate}</p>
          <BodyText measure="default" className="mt-5">{policy.intro}</BodyText>
          {policy.precedence ? (
            <BodyText size="md" measure="default" className="mt-4">
              {policy.precedence.text}{' '}
              <Link href={other.href} className="inline-flex min-h-11 items-center font-bold text-ink underline decoration-accent decoration-2 underline-offset-[6px] transition hover:decoration-ink">{policy.precedence.link}</Link>
            </BodyText>
          ) : null}
        </div>
        <div className="h-1 bg-accent" />
      </section>

      <div className="mx-auto flex max-w-[1280px] flex-wrap items-start gap-x-18 gap-y-10 px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
        <nav aria-label={policy.contents} className="flex-[1_1_240px] lg:sticky lg:top-8 lg:max-h-[calc(100dvh-4rem)] lg:overflow-y-auto">
          <p className="text-sm font-bold text-subtle">{policy.contents}</p>
          <ul className="mt-3">
            {policy.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="flex min-h-11 items-center border-l-2 border-hairline py-2 pl-4 text-sm font-semibold leading-snug text-ink/78 transition hover:border-accent hover:text-ink">{section.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="min-w-0 flex-[999_1_560px]">
          {policy.sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-8 border-t border-ink py-10 first:border-t-0 first:pt-0 last:pb-0">
              <h2 id={`${section.id}-heading`} className="text-[22px] font-extrabold leading-[1.2] tracking-[-.02em] sm:text-[26px]">{section.title}</h2>
              <PolicyBlocks blocks={section.blocks} label={section.title} />
            </section>
          ))}
        </div>
      </div>
      <SiteFooter footer={home.footer} />
    </main>
  );
}
