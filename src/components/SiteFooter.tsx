import Link from 'next/link';
import type { FooterCopy } from '@/lib/content';
import { BrandLogo } from './BrandLogo';
import { BodyText } from './Typography';
import { NetworkBadge } from './NetworkBadge';

function FooterLink({ href, label }: { href: string; label: string }) {
  const isExternal = href.startsWith('http');
  const isInternalRoute = href.startsWith('/');
  const className = 'inline-flex min-h-11 items-center text-sm font-bold text-ink/78 transition hover:text-accent-text';

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {label}
      </a>
    );
  }

  if (isInternalRoute) {
    return (
      <Link href={href} className={className}>
        {label}
      </Link>
    );
  }

  return (
    <a href={href} className={className}>
      {label}
    </a>
  );
}

function FooterAddress({ address }: { address: FooterCopy['address'] }) {
  return (
    <p className="ks-type-body mt-2 max-w-xl text-base leading-[1.6] text-ink/72">
      {address.map((line) => (
        <span key={line} className="block">{line}</span>
      ))}
    </p>
  );
}

function FooterBranch({ branch }: { branch: FooterCopy['branch'] }) {
  return (
    <p className="ks-type-body mt-3 max-w-xl text-base leading-[1.6] text-ink/72">
      <span className="block font-bold text-ink/78">{branch.label}</span>
      {branch.lines.map((line) => (
        <span key={line} className="block">{line}</span>
      ))}
    </p>
  );
}

export function SiteFooter({ footer }: { footer: FooterCopy }) {
  const phoneHref = `tel:${footer.phone.replace(/[^+\d]/g, '')}`;

  return (
    <footer aria-label="KSWAYS global logistics footer" className="relative overflow-hidden bg-band px-6 pb-8 pt-20 text-ink sm:px-10 lg:px-14">
      <div className="absolute inset-0 bg-glow-footer" />
      <div className="relative z-10 mx-auto max-w-[1280px]">
        <div className="grid gap-10 border-b border-ink/10 pb-10 lg:grid-cols-[1.12fr_.88fr] lg:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <BrandLogo />
              <span aria-hidden="true" className="h-10 w-px bg-ink/16" />
              <NetworkBadge variant="world" label={footer.marks.wcaWorld} height={52} />
              <NetworkBadge variant="mpl" label={footer.marks.mpl} height={52} />
              <NetworkBadge variant="ean" label={footer.marks.ean} height={52} />
            </div>
            <BodyText measure="default" className="mt-6">{footer.tagline}</BodyText>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {footer.credentials.map((item) => (
                <div key={item.label} className="rounded-3xl border border-ink/10 bg-ink/[.04] p-5">
                  <p className="text-xs font-black uppercase tracking-[.16em] text-accent-text">{item.label}</p>
                  <p className="mt-3 text-sm font-black leading-snug text-ink/78">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation" className="grid gap-8 sm:grid-cols-3">
            {footer.columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-xs font-black uppercase tracking-[.18em] text-ink/72">{column.title}</h2>
                <ul className="mt-4 space-y-1">
                  {column.links.map((link) => (
                    <li key={link.href + link.label}>
                      <FooterLink href={link.href} label={link.label} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="grid gap-6 pb-32 pt-8 text-sm text-ink/72 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:justify-between lg:pb-28">
          <div className="max-w-2xl">
            <p className="font-black text-ink">{footer.companyName}</p>
            <p className="mt-1">{footer.businessRegistration}</p>
            <p className="mt-1">{footer.legal}</p>
            <FooterAddress address={footer.address} />
            <FooterBranch branch={footer.branch} />
          </div>
          <div className="flex max-w-xl flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:gap-y-1 lg:justify-end lg:text-right">
            <a href={`mailto:${footer.email}`} className="inline-flex min-h-11 items-center font-bold text-ink/78 transition hover:text-accent-text lg:justify-end">{footer.email}</a>
            <a href={phoneHref} className="inline-flex min-h-11 items-center font-bold text-ink/78 transition hover:text-accent-text lg:justify-end">{footer.phone}</a>
            <span className="inline-flex min-h-11 items-center font-bold text-ink/78 lg:justify-end">{footer.fax}</span>
            <Link href={footer.privacy.href} className="inline-flex min-h-11 items-center font-black text-accent-text underline underline-offset-4 transition hover:text-ink lg:justify-end">{footer.privacy.label}</Link>
            <span className="basis-full text-ink/66">© {new Date().getFullYear()} KSWAYS. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
