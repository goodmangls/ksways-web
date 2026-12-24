import type { Locale } from './i18n';

/** globals.css `animation-delay: calc(var(--ks-slide-index) * 7s)` 와 같은 값. */
export const HERO_SLIDE_SECONDS = 7;

export type HeroSlide = {
  id: string;
  src: string;
  alt: string;
  /** Visible caption, in the page language. It names only what the photo shows. */
  caption: Record<Locale, string>;
  /** 크레딧 첫 줄 — 사진가 또는 에이전시 이름. */
  credit: string;
  creditUrl: string | null;
  /** 크레딧 둘째 줄 — 'Unsplash' 또는 'Unsplash+'. */
  sourceLabel: 'Unsplash' | 'Unsplash+';
  sourceUrl: string;
};

const referral = 'utm_source=ksways&utm_medium=referral';
const photoUrl = (id: string) => `https://unsplash.com/photos/${id}?${referral}`;
const profileUrl = (handle: string) => `https://unsplash.com/@${handle}?${referral}`;

/**
 * Hero photos, all shipped from public/assets/hero (KS WAYS Dropbox "Unsplash_Logistics", downscaled to 1600px).
 * Credits, licence and location were read from each photo's Unsplash page on 2026-12-24 — never derive them
 * from the file name. Alt text names a place only where the Unsplash page states it: the Busan photo says
 * Busan; the ramp photo was taken in Saigon, so its alt names no place. None of this implies an office there.
 */
const heroSlides: readonly HeroSlide[] = [
  {
    // 첫 장은 reduced-motion·시각 회귀 기준 이미지다.
    id: 'P0Kle3wbM98',
    src: '/assets/hero/busan-harbour.jpg',
    alt: 'Harbour cranes and tugboats in front of the Busan skyline at sunrise, a Korean ocean freight gateway',
    caption: { en: 'Busan harbour, Korea', kr: '부산항' },
    credit: 'Artan',
    creditUrl: profileUrl('a_sadiku'),
    sourceLabel: 'Unsplash',
    sourceUrl: photoUrl('P0Kle3wbM98'),
  },
  {
    id: 'e3pdZ99J2Uo',
    src: '/assets/hero/air-cargo-ramp.jpg',
    alt: 'Air cargo containers on dollies and ground handling equipment on an airport ramp',
    caption: { en: 'Air cargo ramp handling', kr: '항공 화물 계류장 조업' },
    credit: 'Kent Lâm',
    creditUrl: profileUrl('kentlam'),
    sourceLabel: 'Unsplash',
    sourceUrl: photoUrl('e3pdZ99J2Uo'),
  },
  {
    // Taken at Maasvlakte, Rotterdam (Unsplash page); the alt and caption name no place.
    id: 'tu64PVY0MTM',
    src: '/assets/hero/project-cargo-lift.jpg',
    alt: 'Heavy-lift cranes loading large cylindrical project cargo onto a ship for special cargo logistics',
    caption: { en: 'Project cargo heavy lift', kr: '프로젝트 화물 중량물 선적' },
    credit: 'Julia Taubitz',
    creditUrl: profileUrl('justmejuliee'),
    sourceLabel: 'Unsplash',
    sourceUrl: photoUrl('tu64PVY0MTM'),
  },
  {
    // Getty Images via Unsplash+ (KS WAYS Dropbox "WCA LOGO/Unsp", 원본 4896×3264 → 2048px).
    // Unsplash+ licence: not an API download target, never hotlinked.
    id: 'BcJ2daQRfxU',
    src: '/assets/hero/courier-handoff.jpg',
    alt: 'Courier handing a parcel to a recipient who signs for delivery on a tablet',
    caption: { en: 'Courier delivery handoff', kr: '특송 화물 인도' },
    credit: 'Getty Images',
    creditUrl: null,
    sourceLabel: 'Unsplash+',
    sourceUrl: photoUrl('BcJ2daQRfxU'),
  },
];

/** 히어로 회전 순서. 첫 장(부산항)은 reduced-motion·시각 회귀 기준이므로 맨 앞에 고정한다. */
export function getHeroSlides(): HeroSlide[] {
  return [...heroSlides];
}
