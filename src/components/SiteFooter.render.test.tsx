// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { homeContent } from '@/lib/content';
import { SiteFooter } from './SiteFooter';

describe('SiteFooter render', () => {
  afterEach(cleanup);

  it('prints the Seoul office on two lines in English', () => {
    render(<SiteFooter footer={homeContent.en.footer} />);

    expect(screen.getByText('RM 909, Gangseo IT Valley, 82, Hwagok-ro 68-gil, Gangseo-gu')).toBeInTheDocument();
    expect(screen.getByText('Seoul 07566, Republic of Korea')).toBeInTheDocument();
  });

  it('links the privacy policy of the page language, drawn apart from the other footer links', () => {
    render(<SiteFooter footer={homeContent.kr.footer} />);
    const link = screen.getByRole('link', { name: '개인정보 처리방침' });
    expect(link).toHaveAttribute('href', '/kr/privacy');
    // Guideline Article 20: set apart by size or colour. The neighbours are bold ink.
    expect(link.className).toContain('text-accent-text');
    expect(link.className).toContain('font-black');
    cleanup();
    render(<SiteFooter footer={homeContent.en.footer} />);
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/privacy');
  });

  it('prints both offices in Korean only on the Korean footer', () => {
    // The street line used to be followed by a hardcoded English country line.
    const { container } = render(<SiteFooter footer={homeContent.kr.footer} />);

    expect(screen.getByText('(07566) 서울특별시 강서구 화곡로68길 82, 강서IT밸리 909호')).toBeInTheDocument();
    expect(container.textContent).not.toContain('Republic of Korea');
  });
});
