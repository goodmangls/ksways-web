// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { homeContent } from '@/lib/content';
import { getHeroSlides } from '@/lib/hero-slides';
import { servicePhotos } from '@/lib/service-photos';
import { HomePage } from './HomePage';

// 마크마다 두 판이 HTML 에 함께 있고 CSS 가 하나만 보인다(jsdom 은 CSS 를 적용하지 않는다):
// 라이트 테마는 진한 단색판(-dark.svg), 다크 테마는 흰색 단색판(-white.svg). 둘 다 같은 대체 텍스트·크기.
// 공식 컬러판은 쓰지 않는다(2026-12-19·12-23 사용자 결정). 라이트 판을 돌려준다.
function themedMark(scope: HTMLElement, name: string, file: string): HTMLElement {
  const variants = within(scope).getAllByRole('img', { name });
  expect(variants).toHaveLength(2);
  const [light, dark] = variants;
  expect(light.getAttribute('src')).toContain(`/assets/${file}-dark.svg`);
  expect(light.className).toContain('ks-light-only');
  expect(dark.getAttribute('src')).toContain(`/assets/${file}-white.svg`);
  expect(dark.className).toContain('ks-dark-only');
  expect(dark.getAttribute('width')).toBe(light.getAttribute('width'));
  expect(dark.getAttribute('height')).toBe(light.getAttribute('height'));
  return light;
}

describe('HomePage render smoke', () => {
  afterEach(cleanup);

  it('renders the English hero, FAQ, and JSON-LD scripts', () => {
    const { container } = render(<HomePage locale="en" copy={homeContent.en} />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(homeContent.en.hero.headline.trim().slice(0, 12));
    expect(container.querySelectorAll('script[type="application/ld+json"]')).toHaveLength(2);
    // Hero photos ship from public/assets/hero; the home page hotlinks nothing from Unsplash.
    expect(container.querySelectorAll('img[src*="images.unsplash.com"], img[srcset*="images.unsplash.com"]')).toHaveLength(0);
    expect(container.querySelectorAll('img.ks-hero-bg-slide[src*="%2Fassets%2Fhero%2F"], img.ks-hero-bg-slide[src^="/assets/hero/"]').length).toBe(getHeroSlides().length);
  });

  it('renders Korean copy on the kr locale', () => {
    render(<HomePage locale="kr" copy={homeContent.kr} />);

    expect(screen.getAllByText(homeContent.kr.nav.quote).length).toBeGreaterThan(0);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('글로벌');
  });

  it('renders FAQ disclosure widgets with a decorative toggle icon', () => {
    const { container } = render(<HomePage locale="en" copy={homeContent.en} />);

    const faqItems = container.querySelectorAll('#faq details');
    expect(faqItems.length).toBeGreaterThanOrEqual(3);
    faqItems.forEach((item) => {
      expect(item.querySelector('summary')).not.toBeNull();
      expect(item.querySelector('[aria-hidden="true"]')).not.toBeNull();
    });
  });

  it('shows WCA Inter Global, MPL and EAN once each, in that order, in the hero proof strip, and all three networks in the site-wide footer', () => {
    for (const locale of ['en', 'kr'] as const) {
      const { container } = render(<HomePage locale={locale} copy={homeContent[locale]} />);
      const membership = homeContent[locale].hero.proof.find((item) => item.marks)!;
      const [wcaMark, mplMark, eanMark] = membership.marks!;

      // 첫 화면에서 회원 자격이 보이도록 히어로 실적 띠의 텍스트 대신 공식 마크를 쓴다
      const proofStrip = container.querySelector('dl[aria-label="Key proof points"]') as HTMLElement;
      const interGlobal = themedMark(proofStrip, wcaMark.label, 'wca-inter-global-badge');
      const mpl = themedMark(proofStrip, mplMark.label, 'mpl-logo');
      const ean = themedMark(proofStrip, eanMark.label, 'ean-logo');
      expect(within(proofStrip).getByText(membership.label)).toBeInTheDocument();

      // 마크는 각 네트워크 공식 사이트로 새 탭에서 연결한다
      const expectExternalLink = (img: HTMLElement, href: string) => {
        const link = img.closest('a')!;
        expect(link).not.toBeNull();
        expect(link.getAttribute('href')).toBe(href);
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toBe('noopener noreferrer');
      };
      expectExternalLink(interGlobal, 'https://www.wcaworld.com');
      expectExternalLink(mpl, 'https://www.marcopololine.com');
      expectExternalLink(ean, 'https://www.ean-network.com');

      // WCA → MPL → EAN 순서, 세 마크는 같은 높이(동등 노출)
      expect(interGlobal.compareDocumentPosition(mpl) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(mpl.compareDocumentPosition(ean) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect((ean.parentElement as HTMLElement).style.height).toBe(`${interGlobal.getAttribute('height')}px`);
      const mplBox = mpl.parentElement as HTMLElement;
      expect(mplBox.style.height).toBe(`${interGlobal.getAttribute('height')}px`);
      expect(mplBox.className).not.toMatch(/\bbg-/);

      // Say It Once — 네트워크 섹션에는 다시 붙이지 않는다
      expect(document.getElementById('network')!.querySelector('img[src*="wca-inter-global-badge"], img[src*="mpl-logo"], img[src*="ean-logo"]')).toBeNull();
      expect(container.querySelectorAll('img.ks-light-only[src*="wca-inter-global-badge"]')).toHaveLength(1);

      // 푸터는 모든 페이지에 붙으므로 WCA 는 인지도가 높은 WCAworld 상위 브랜드, 그다음 MPL, EAN
      const footer = screen.getByRole('contentinfo');
      // 대체 텍스트는 페이지 언어로 — /kr 스크린 리더 사용자에게 영어로 읽히지 않게
      const footerMarkNames = {
        en: { wcaWorld: 'WCAworld member', mpl: 'MarcoPoloLine Group (MPL) member', ean: 'EAN Networks member' },
        kr: { wcaWorld: 'WCAworld 회원사', mpl: 'MarcoPoloLine Group(MPL) 회원사', ean: 'EAN Networks 회원사' },
      }[locale];
      const wcaWorld = themedMark(footer, footerMarkNames.wcaWorld, 'wcaworld-logo');
      const footerMpl = themedMark(footer, footerMarkNames.mpl, 'mpl-logo');
      expectExternalLink(wcaWorld, 'https://www.wcaworld.com');
      expectExternalLink(footerMpl, 'https://www.marcopololine.com');
      const footerEan = themedMark(footer, footerMarkNames.ean, 'ean-logo');
      expectExternalLink(footerEan, 'https://www.ean-network.com');
      expect(footerMpl.compareDocumentPosition(footerEan) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      expect(wcaWorld.compareDocumentPosition(footerMpl) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
      cleanup();
    }
  });

  it('shows the WQS and PartnerPay seals in the network section, in both locales', () => {
    for (const locale of ['en', 'kr'] as const) {
      render(<HomePage locale={locale} copy={homeContent[locale]} />);
      const network = document.getElementById('network')!;
      expect(within(network).getByRole('img', { name: 'WCAworld Quotation System seal' })).toBeInTheDocument();
      expect(within(network).getByRole('img', { name: 'WCAworld PartnerPay seal' })).toBeInTheDocument();
      homeContent[locale].network.tools.items.forEach((item) => {
        expect(item.body).not.toMatch(/sav(e|es|ing)|fee|free|cheap|guarantee|절감|무료|수수료/i);
      });
      cleanup();
    }
  });

  it('keeps email-signature-only membership details off the site', () => {
    // 회원 ID·만료일이 박힌 WCA JPEG 는 이메일 서명 전용이다 — 사이트 문구로도 노출하지 않는다
    const { container } = render(<HomePage locale="en" copy={homeContent.en} />);
    expect(container.textContent).not.toMatch(/96376|Expires/);
  });

  it('renders footer navigation columns with their links', () => {
    render(<HomePage locale="en" copy={homeContent.en} />);

    const footerNav = screen.getByRole('navigation', { name: 'Footer navigation' });
    for (const column of homeContent.en.footer.columns) {
      for (const link of column.links) {
        expect(within(footerNav).getByRole('link', { name: link.label })).toHaveAttribute('href', link.href);
      }
    }
  });

  it('credits Unsplash photographers for the hero background slides', () => {
    const { container } = render(<HomePage locale="en" copy={homeContent.en} />);

    // globals.css의 ks-hero-bg-cycle keyframes가 실제로 적용될 슬라이드 요소
    expect(container.querySelectorAll('img.ks-hero-bg-slide').length).toBe(getHeroSlides().length);

    const heroFigure = container.querySelector('img.ks-hero-bg-slide')!.closest('figure') as HTMLElement;
    const credits = within(heroFigure).getAllByText(/^Unsplash\+?$/);
    expect(credits.length).toBe(getHeroSlides().length);
    credits.forEach((credit) => {
      const link = credit.closest('a');
      expect(link?.getAttribute('href')).toContain('unsplash.com');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    });
  });

  it('shows FCL, LCL and Air as photo cards and the rest as a secondary group, in both locales', () => {
    for (const locale of ['en', 'kr'] as const) {
      render(<HomePage locale={locale} copy={homeContent[locale]} />);
      const services = document.getElementById('services')!;
      const copy = homeContent[locale].operating;

      for (const service of copy.services) {
        // Each card's link is named by its title alone, not by the photo alt or body copy.
        const link = within(services).getByRole('link', { name: service.href.startsWith('http') ? new RegExp(`^${service.title}`) : service.title });
        expect(link).toHaveAttribute('href', service.href);
      }
      for (const key of ['fcl', 'lcl', 'air'] as const) {
        const img = within(services).getByRole('img', { name: servicePhotos[key].alt[locale] });
        expect(img.getAttribute('src')).toContain(servicePhotos[key].src);
        expect(within(services).getByRole('link', { name: servicePhotos[key].credit })).toHaveAttribute('href', servicePhotos[key].creditUrl);
      }
      // Secondary cards carry icons, not photos.
      expect(within(services).getAllByRole('img')).toHaveLength(3);
      expect(within(services).getByRole('heading', { name: copy.moreHeading })).toBeInTheDocument();
      cleanup();
    }
  });

  it('lets visitors pause and resume the hero slideshow (WCAG 2.2.2)', () => {
    const { container } = render(<HomePage locale="en" copy={homeContent.en} />);
    const figure = container.querySelector('img.ks-hero-bg-slide')?.closest('figure');
    expect(figure).toHaveAttribute('data-paused', 'false');

    fireEvent.click(screen.getByRole('button', { name: 'Pause photo slideshow' }));
    expect(figure).toHaveAttribute('data-paused', 'true');

    fireEvent.click(screen.getByRole('button', { name: 'Play photo slideshow' }));
    expect(figure).toHaveAttribute('data-paused', 'false');
  });

  it('labels the slideshow control in Korean on /kr', () => {
    render(<HomePage locale="kr" copy={homeContent.kr} />);
    expect(screen.getByRole('button', { name: '사진 슬라이드 멈추기' })).toBeInTheDocument();
  });

  it('gives every process step the same badge, so the list reads as steps, not progress stuck on 03', () => {
    // Design review F-007: step 03 alone was bronze.
    const { container } = render(<HomePage locale="en" copy={homeContent.en} />);
    const badges = [...container.querySelectorAll('#solutions-heading ~ * ol > li span.rounded-full, section[aria-labelledby="solutions-heading"] ol > li span.rounded-full')];
    expect(badges.length).toBe(homeContent.en.solutions.steps.length);
    expect(new Set(badges.map((badge) => badge.className)).size).toBe(1);
  });
});
