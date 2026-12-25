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
 * All free Unsplash License photos. Credits were read from each photo's Unsplash page on 2026-12-24 (Air: 2026-12-25).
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
    id: 'WZrmEaufAyQ',
    src: '/assets/services/lcl-dock-loading.jpg',
    width: 960,
    height: 640,
    alt: {
      en: 'Palletised cargo being loaded into a trailer at a warehouse loading dock',
      kr: '창고 하역장에서 팔레트 화물을 트레일러에 싣는 모습',
    },
    credit: 'Zemos',
    creditUrl: `https://unsplash.com/@zemos?${referral}`,
    sourceUrl: `https://unsplash.com/photos/WZrmEaufAyQ?${referral}`,
  },
  air: {
    // Cropped to the pallet and tug so no airline livery or advertising sign is in frame.
    id: 'tOEUa-6GT_o',
    src: '/assets/services/air-cargo-loading.jpg',
    width: 960,
    height: 640,
    alt: {
      en: 'Ground crew moving a wrapped air cargo pallet on a dolly beside an aircraft',
      kr: '항공기 옆에서 지상 조업원이 포장된 항공 화물 팔레트를 옮기는 모습',
    },
    credit: 'Kent Lâm',
    creditUrl: `https://unsplash.com/@kentlam?${referral}`,
    sourceUrl: `https://unsplash.com/photos/tOEUa-6GT_o?${referral}`,
  },
};
