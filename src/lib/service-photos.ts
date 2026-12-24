import type { Locale } from './i18n';

/** Core home service cards that carry a photo. The secondary cards use icons instead. */
export type PhotoServiceKey = 'fcl' | 'lcl' | 'air';

export type ServicePhoto = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: Record<Locale, string>;
  credit: string;
  creditUrl: string;
  sourceUrl: string;
};

const referral = 'utm_source=ksways&utm_medium=referral';

/**
 * Service card photos, shipped from public/assets/services (KS WAYS Dropbox "Unsplash_Logistics", 960px wide).
 * All free Unsplash License photos. Credits were read from each photo's Unsplash page on 2026-12-24.
 * Alt text describes only what is in the frame: no place names, no carrier or brand names.
 */
export const servicePhotos: Record<PhotoServiceKey, ServicePhoto> = {
  fcl: {
    id: 'HRsoSaOLXqA',
    src: '/assets/services/fcl-containers.jpg',
    width: 960,
    height: 721,
    alt: {
      en: 'A wall of stacked shipping containers in red, yellow and green',
      kr: '빨강·노랑·초록 컨테이너가 벽처럼 쌓인 모습',
    },
    credit: 'Richard Williams',
    creditUrl: `https://unsplash.com/@richardjw?${referral}`,
    sourceUrl: `https://unsplash.com/photos/HRsoSaOLXqA?${referral}`,
  },
  lcl: {
    id: 'GAdkOpqbTfo',
    src: '/assets/services/lcl-warehouse-loading.jpg',
    width: 960,
    height: 640,
    alt: {
      en: 'Forklift driver moving a pallet of cartons into a trailer at a warehouse dock',
      kr: '창고 도크에서 지게차로 화물 팔레트를 트레일러에 싣는 모습',
    },
    credit: 'Elevate',
    creditUrl: `https://unsplash.com/@elevatebeer?${referral}`,
    sourceUrl: `https://unsplash.com/photos/GAdkOpqbTfo?${referral}`,
  },
  air: {
    id: 'e3pdZ99J2Uo',
    src: '/assets/services/air-cargo-ramp.jpg',
    width: 960,
    height: 640,
    alt: {
      en: 'Air cargo containers on dollies and ground handling equipment on an airport ramp',
      kr: '공항 계류장의 항공 화물 컨테이너와 지상 조업 장비',
    },
    credit: 'Kent Lâm',
    creditUrl: `https://unsplash.com/@kentlam?${referral}`,
    sourceUrl: `https://unsplash.com/photos/e3pdZ99J2Uo?${referral}`,
  },
};
