import Image from 'next/image';

// 공식 네트워크 마크. 받은 그대로 쓰고 재색칠·재작도하지 않는다.
//
// WCA (WCA 공식 배포 PDF 를 SVG 로 변환한 벡터 마크): 두 마크 모두 "for black & color background"
// 판(연회색 라운드 판 포함)이라 navy 면 위에서 그대로 쓴다.
//  - world        WCAworld 상위 브랜드. 인지도가 가장 높아 전 페이지 푸터에 쓴다.
//  - inter-global KS WAYS 가 속한 WCA Inter Global 네트워크. 홈 히어로 실적 띠 한 곳에서만 쓴다.
// 회원 ID·만료일이 박힌 JPEG 는 이메일 서명 전용이라 사이트에 쓰지 않는다.
//
// MPL (MarcoPoloLine Group, 2026-12-18 가입): MPL 이 보낸 Illustrator PDF(logoMPL2024.pdf)를
// 변환했다. 남색·주황 글자에 배경이 투명하고 어두운 배경용 판이 없어, 재색칠하지 않고
// WCA 마크처럼 밝은 판 위에 올린다. MPL 로고 사용 규정이나 반전(흰색) 판을 받으면 다시 본다.
//
// 이름은 항상 WCA 가 먼저지만, 두 네트워크 마크는 같은 높이로 그린다(동등 노출).
const MARKS = {
  world: { src: '/assets/wcaworld-logo.svg', ratio: 359 / 206, plate: false },
  'inter-global': { src: '/assets/wca-inter-global-badge.svg', ratio: 199 / 125, plate: false },
  mpl: { src: '/assets/mpl-logo.svg', ratio: 344.6 / 91.7, plate: true },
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

// 판 높이 대비 MPL 로고 높이와 좌우 여백 비율. 판 색·모서리는 WCA 마크의 연회색 판(#e9e9e9)에 맞춘다.
const PLATE_ART_SCALE = 0.7;
const PLATE_SIDE_PADDING = 0.2;

function Mark({ variant, label, height }: { variant: NetworkBadgeVariant; label: string; height: number }) {
  const mark = MARKS[variant];

  if (!mark.plate) {
    const width = Math.round(height * mark.ratio);
    return <Image src={mark.src} alt={label} width={width} height={height} unoptimized className="block shrink-0" />;
  }

  const artHeight = Math.round(height * PLATE_ART_SCALE);
  const artWidth = Math.round(artHeight * mark.ratio);
  const padding = Math.round(height * PLATE_SIDE_PADDING);

  return (
    <span className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#e9e9e9]" style={{ height, paddingInline: padding }}>
      <Image src={mark.src} alt={label} width={artWidth} height={artHeight} unoptimized className="block" />
    </span>
  );
}

export function NetworkBadge({ variant, label, caption, height = 56 }: Props) {
  return (
    <div className="flex items-center gap-4">
      <Mark variant={variant} label={label} height={height} />
      {caption ? <p className="text-sm font-bold leading-snug text-white">{caption}</p> : null}
    </div>
  );
}
