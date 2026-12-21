import Image from 'next/image';

// 공식 네트워크 마크. 사이트의 마크는 모두 navy(어두운) 면 위에 놓이므로,
// KS WAYS 로고처럼 흰색 단색판(*-white.svg)을 쓴다(2026-12-19 사용자 결정 — 컬러판·밝은 판이 너무 튀었다).
// 흰색판은 원본 SVG 에서 밝은 판(배경) path 를 빼고 나머지 fill·stroke 를 #ffffff 로 바꾼 것이다.
// 모양은 그대로 두고 재작도하지 않는다. 원본 컬러 SVG 는 밝은 면용 원본으로 public/assets 에 남겨 둔다.
//
// WCA (WCA 공식 배포 PDF 를 SVG 로 변환):
//  - world        WCAworld 상위 브랜드. 인지도가 가장 높아 전 페이지 푸터에 쓴다.
//  - inter-global KS WAYS 가 속한 WCA Inter Global 네트워크. 홈 히어로 실적 띠 한 곳에서만 쓴다.
// 회원 ID·만료일이 박힌 JPEG 는 이메일 서명 전용이라 사이트에 쓰지 않는다.
//
// MPL (MarcoPoloLine Group, 2026-12-18 가입): MPL 이 보낸 Illustrator PDF(logoMPL2024.pdf)를 변환했다.
// MPL 로고 사용 규정이나 공식 반전(흰색) 판을 받으면 그것으로 바꾼다.
//
// 이름은 항상 WCA 가 먼저지만, 두 네트워크 마크는 같은 높이의 칸에 그린다(동등 노출).
// WCA 흰색판은 원래 판 자리만큼 투명 여백이 남아 있으므로, MPL 글자는 칸 높이의 ART_SCALE 로 맞춘다.
//
// 마크는 각 네트워크 공식 사이트로 새 탭에서 연결한다(2026-12-21 사용자 요청).
const WCA_URL = 'https://www.wcaworld.com';
const MPL_URL = 'https://www.marcopololine.com';

const MARKS = {
  world: { src: '/assets/wcaworld-logo-white.svg', ratio: 359 / 206, wordmark: false, href: WCA_URL },
  'inter-global': { src: '/assets/wca-inter-global-badge-white.svg', ratio: 199 / 125, wordmark: false, href: WCA_URL },
  mpl: { src: '/assets/mpl-logo-white.svg', ratio: 344.6 / 91.7, wordmark: true, href: MPL_URL },
} as const;

export type NetworkBadgeVariant = keyof typeof MARKS;

type Props = {
  variant: NetworkBadgeVariant;
  /** Accessible name — the mark's meaning, e.g. "WCAworld member". */
  label: string;
  /** Visible caption beside the mark. Omit when the context already says it. */
  caption?: string;
  /** Rendered height in px, plate included; width follows the official aspect ratio. */
  height?: number;
};

const ART_SCALE = 0.7;

function Mark({ variant, label, height }: { variant: NetworkBadgeVariant; label: string; height: number }) {
  const mark = MARKS[variant];

  if (!mark.wordmark) {
    const width = Math.round(height * mark.ratio);
    return <Image src={mark.src} alt={label} width={width} height={height} unoptimized className="block shrink-0" />;
  }

  const artHeight = Math.round(height * ART_SCALE);
  const artWidth = Math.round(artHeight * mark.ratio);

  return (
    <span className="inline-flex shrink-0 items-center" style={{ height }}>
      <Image src={mark.src} alt={label} width={artWidth} height={artHeight} unoptimized className="block" />
    </span>
  );
}

export function NetworkBadge({ variant, label, caption, height = 56 }: Props) {
  return (
    <div className="flex items-center gap-4">
      <a
        href={MARKS[variant].href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 rounded-sm transition-opacity hover:opacity-80"
      >
        <Mark variant={variant} label={label} height={height} />
      </a>
      {caption ? <p className="text-sm font-bold leading-snug text-white">{caption}</p> : null}
    </div>
  );
}
