// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { THEME_STORAGE_KEY } from '@/lib/theme';
import { ThemeToggle } from './ThemeToggle';

describe('ThemeToggle', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme');
    localStorage.clear();
  });
  afterEach(() => {
    cleanup();
    document.documentElement.removeAttribute('data-theme');
    localStorage.clear();
  });

  it('starts light, switches to dark and back, and remembers each choice', () => {
    render(<ThemeToggle label="Dark mode" />);
    const button = screen.getByRole('button', { name: 'Dark mode' });
    expect(button).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(button);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
    expect(button).toHaveAttribute('aria-pressed', 'true');

    fireEvent.click(button);
    // Light is the absence of the attribute, matching what the head script leaves for first visits.
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('reads the theme the head script already applied', () => {
    document.documentElement.setAttribute('data-theme', 'dark');
    render(<ThemeToggle label="다크 모드" />);
    expect(screen.getByRole('button', { name: '다크 모드' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('keeps every toggle on the page in step (header button and menu row)', () => {
    render(
      <>
        <ThemeToggle label="Dark mode" />
        <ThemeToggle label="Dark mode" variant="row" />
      </>,
    );
    const [icon, row] = screen.getAllByRole('button', { name: 'Dark mode' });
    fireEvent.click(row);
    expect(icon).toHaveAttribute('aria-pressed', 'true');
    expect(row).toHaveAttribute('aria-pressed', 'true');
  });

  it('follows a change made in another tab', () => {
    render(<ThemeToggle label="Dark mode" />);
    // The other tab only writes storage; this tab must apply the theme itself.
    act(() => {
      window.dispatchEvent(new StorageEvent('storage', { key: THEME_STORAGE_KEY, newValue: 'dark' }));
    });
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(screen.getByRole('button', { name: 'Dark mode' })).toHaveAttribute('aria-pressed', 'true');
    act(() => {
      window.dispatchEvent(new StorageEvent('storage', { key: THEME_STORAGE_KEY, newValue: 'light' }));
    });
    expect(document.documentElement.hasAttribute('data-theme')).toBe(false);
  });

  it('keeps a 44px target and hides its icons from assistive tech', () => {
    render(<ThemeToggle label="Dark mode" />);
    const button = screen.getByRole('button', { name: 'Dark mode' });
    expect(button.className).toContain('size-11');
    expect(button.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(2);
  });
});
