import Image from 'next/image';
import Link from 'next/link';

type Props = {
  /** Where the mark links to. The homepage passes a locale-aware path. */
  href?: string;
  /** Set on the first logo above the fold so Next preloads it. */
  priority?: boolean;
};

/**
 * The KS WAYS brand mark, wrapped in its home link.
 *
 * This used to be four near-identical copies (HomePage, SiteFooter,
 * ServiceLandingPage, quote page) that had already drifted apart in two ways
 * worth calling out, since both are fixed by consolidating:
 *
 *  - ServiceLandingPage's link had no `min-h-11`, leaving a 32–36px touch
 *    target where DESIGN.md requires 44px.
 *  - HomePage's copy lost `group-hover:scale-[1.03]` when the bronze pivot
 *    stripped the old teal glow from the same class list. The `group` class on
 *    its wrapper stayed behind and did nothing — a leftover, not a decision, so
 *    the hover affordance is restored here rather than removed from the other three.
 *
 * Two marks, one shown by CSS from the theme (globals.css `.ks-light-only` /
 * `.ks-dark-only`): the official colour logo on the light header and footer, the
 * reverse (light-on-dark) logo in dark mode. Both are in the HTML so a theme switch
 * never waits on a download or shifts the layout; the two files share one aspect ratio
 * (1127×407 and 935×337, both 2.77:1), so the box is identical. Only the default
 * (light) mark is preloaded; the dark one loads eagerly without priority.
 */
export function BrandLogo({ href = '/', priority = false }: Props) {
  // Intrinsic size = the largest rendered size (36px tall, sm:h-9). With the 935px source
  // size here, next/image served the 1080w variant for a ~100px mark on every page.
  const imageClass = 'h-8 w-auto object-contain transition-transform group-hover:scale-[1.03] sm:h-9';

  return (
    <Link href={href} aria-label="KS WAYS home" className="group inline-flex min-h-11 shrink-0 items-center">
      <Image src="/assets/ksways-logo-color.png" alt="KS WAYS" width={100} height={36} priority={priority} className={`ks-light-only ${imageClass}`} />
      <Image src="/assets/ksways-logo-reverse.png" alt="KS WAYS" width={100} height={36} loading="eager" className={`ks-dark-only ${imageClass}`} />
    </Link>
  );
}
