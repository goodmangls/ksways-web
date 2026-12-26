import Image from 'next/image';

// 공식 네트워크 마크. 단색판만 쓴다(2026-12-19 사용자 결정 — 컬러판·밝은 판이 너무 튀었다).
//  - 다크 테마: 흰색 단색판(*-white.svg). 원본 SVG 에서 밝은 판(배경) path 를 빼고 나머지 fill·stroke 를 #ffffff 로 바꾼 것.
//  - 라이트 테마: 진한 단색판(*-dark.svg). 흰색판과 같은 파일에서 #ffffff 를 ink(#001112)로만 바꿨다
//    (2026-12-23 사용자 결정 — 라이트 모드에서도 공식 컬러판 대신 단색). CSS invert 가 아니라 별도 파일이다.
// 모양은 그대로 두고 재작도하지 않는다. 원본 컬러 SVG 는 원본 보관용으로 public/assets 에 남겨 둔다.
// 두 판은 HTML 에 같은 크기로 함께 있고 globals.css 의 `.ks-light-only` / `.ks-dark-only` 가 하나만 보인다(전환 시 레이아웃 이동 없음).
// 숨은 판은 lazy 라 첫 전환 때 내려받는다(수 KB SVG).
// WCA·MPL 이 공식 단색·반전판을 보내 주면 파일만 바꾼다.
//
// WCA (WCA 공식 배포 PDF 를 SVG 로 변환):
//  - world        WCAworld 상위 브랜드. 인지도가 가장 높아 전 페이지 푸터에 쓴다.
//  - inter-global KSWAYS 가 속한 WCA Inter Global 네트워크. 홈 히어로 실적 띠 한 곳에서만 쓴다.
// 회원 ID·만료일이 박힌 JPEG 는 이메일 서명 전용이라 사이트에 쓰지 않는다.
//
// MPL (MarcoPoloLine Group, 2026-12-18 가입): MPL 이 보낸 Illustrator PDF(logoMPL2024.pdf)를 변환했다.
// MPL 로고 사용 규정이나 공식 반전(흰색) 판을 받으면 그것으로 바꾼다.
//
// EAN (EAN Networks, 2026 년부터 회원): EAN 은 이미지 파일만 준다. 사용자가 준 대표 로고(ean-logo.webp, 1190px,
// 그라데이션 위 흰색)에서 흰 그림만 외곽선으로 따서 SVG 로 만들었다(원본과 겹쳐 1px 넘는 차이 없음).
// EAN 이 공식 벡터를 보내 주면 파일만 바꾼다. 등급별 로고(Global·Critical·Exclusive)는 쓰지 않는다.
//
// 순서는 늘 WCA → MPL → EAN 이고, 네트워크 마크는 같은 높이의 칸에 그린다(동등 노출).
// WCA 흰색판은 원래 판 자리만큼 투명 여백이 남아 있으므로, 여백 없이 딴 MPL·EAN 은 칸 높이에 artScale 을 곱해
// 눈에 보이는 크기를 WCA 와 맞춘다.
//
// 마크는 각 네트워크 공식 사이트로 새 탭에서 연결한다(2026-12-21 사용자 요청).
const WCA_URL = 'https://www.wcaworld.com';
const MPL_URL = 'https://www.marcopololine.com';
const EAN_URL = 'https://www.ean-network.com';

const MARKS = {
  world: { name: 'wcaworld-logo', ratio: 359 / 206, artScale: 1, href: WCA_URL },
  'inter-global': { name: 'wca-inter-global-badge', ratio: 199 / 125, artScale: 1, href: WCA_URL },
  mpl: { name: 'mpl-logo', ratio: 344.6 / 91.7, artScale: 0.7, href: MPL_URL },
  ean: { name: 'ean-logo', ratio: 859.5 / 599.25, artScale: 0.86, href: EAN_URL },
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

/** Light-theme (ink) and dark-theme (white) files of one mark, the same size. */
function ThemedArt({ name, label, width, height, className }: { name: string; label: string; width: number; height: number; className: string }) {
  return (
    <>
      <Image src={`/assets/${name}-dark.svg`} alt={label} width={width} height={height} unoptimized className={`ks-light-only ${className}`} />
      <Image src={`/assets/${name}-white.svg`} alt={label} width={width} height={height} unoptimized className={`ks-dark-only ${className}`} />
    </>
  );
}

function Mark({ variant, label, height }: { variant: NetworkBadgeVariant; label: string; height: number }) {
  const mark = MARKS[variant];

  if (mark.artScale === 1) {
    const width = Math.round(height * mark.ratio);
    return <ThemedArt name={mark.name} label={label} width={width} height={height} className="block shrink-0" />;
  }

  const artHeight = Math.round(height * mark.artScale);
  const artWidth = Math.round(artHeight * mark.ratio);

  return (
    <span className="inline-flex shrink-0 items-center" style={{ height }}>
      <ThemedArt name={mark.name} label={label} width={artWidth} height={artHeight} className="block" />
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
      {caption ? <p className="text-sm font-bold leading-snug text-ink">{caption}</p> : null}
    </div>
  );
}
