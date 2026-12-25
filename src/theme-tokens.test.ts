import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { contrastRatio } from './test-utils/contrast';
import { blend, themeColor, type ThemeName } from './test-utils/theme-css';
import { parseStoredTheme, THEME_INIT_SCRIPT, THEME_STORAGE_KEY } from './lib/theme';

/**
 * Light/dark theme guard (DESIGN.md "Themes"). Every role a themed component uses must
 * stay legible in both themes, on every surface it can sit on: the page (`surface`),
 * cards (`raised`) and the header/hero/footer band (`band`).
 */
const css = readFileSync(join(process.cwd(), 'src/app/globals.css'), 'utf8');
const THEMES: ThemeName[] = ['light', 'dark'];
const SURFACES = ['--ks-surface', '--ks-raised', '--ks-band'] as const;
/** The `text-ink/NN` floor (text-contrast.test.ts): the lowest opacity a themed text may use. */
const INK_FLOOR = 0.64;

const color = (theme: ThemeName, name: string) => themeColor(css, theme, name);

describe.each(THEMES)('%s theme', (theme) => {
  it.each(SURFACES)('keeps body ink, the faint-ink floor, subtle text and accent text at AA on %s', (surface) => {
    const bg = color(theme, surface);
    const ink = color(theme, '--ks-ink');
    expect(contrastRatio(ink, bg)).toBeGreaterThanOrEqual(7);
    expect(contrastRatio(blend(ink, bg, INK_FLOOR), bg)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(color(theme, '--ks-subtle'), bg)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(color(theme, '--ks-accent-text'), bg)).toBeGreaterThanOrEqual(4.5);
  });

  it('draws form controls with a boundary of at least 3:1 on the surfaces fields sit on', () => {
    for (const surface of ['--ks-surface', '--ks-raised']) {
      expect(contrastRatio(color(theme, '--ks-control'), color(theme, surface))).toBeGreaterThanOrEqual(3);
    }
  });

  it('keeps ink and accent text readable on the accent tint callouts', () => {
    const tint = color(theme, '--ks-tint');
    expect(contrastRatio(blend(color(theme, '--ks-ink'), tint, 0.7), tint)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(color(theme, '--ks-accent-text'), tint)).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps form error text and borders at AA on the surfaces fields sit on', () => {
    for (const surface of ['--ks-surface', '--ks-raised']) {
      expect(contrastRatio(color(theme, '--ks-alert'), color(theme, surface))).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('keeps the inverse pill buttons (bg-ink text-raised) legible, at rest and on hover', () => {
    const ink = color(theme, '--ks-ink');
    const raised = color(theme, '--ks-raised');
    expect(contrastRatio(raised, ink)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(blend(raised, ink, 0.72), ink)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(raised, color(theme, '--ks-accent-text'))).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps the band visibly apart from the page surface', () => {
    expect(color(theme, '--ks-band')).not.toBe(color(theme, '--ks-surface'));
  });
});

describe('theme defaults', () => {
  it('makes light the :root default and dark an explicit attribute', () => {
    expect(color('light', '--ks-ink')).toBe(color('light', '--ks-navy'));
    expect(css).toMatch(/:root \{[^}]*color-scheme: light;/);
    expect(css).toMatch(/:root\[data-theme='dark'\] \{[^}]*color-scheme: dark;/);
    // Light is never keyed on the OS: no prefers-color-scheme query anywhere in the CSS.
    expect(css).not.toContain('prefers-color-scheme');
  });

  it('only ever switches to dark from a stored choice, never from the OS', () => {
    expect(THEME_INIT_SCRIPT).toContain(`localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})`);
    expect(THEME_INIT_SCRIPT).toContain('setAttribute("data-theme","dark")');
    expect(THEME_INIT_SCRIPT).not.toMatch(/matchMedia|prefers-color-scheme/);
    expect(THEME_INIT_SCRIPT).toContain('try{');
  });

  it.each([
    ['dark', 'dark'],
    ['light', 'light'],
    [null, 'light'],
    ['', 'light'],
    ['system', 'light'],
  ] as const)('reads a stored %s as %s', (stored, expected) => {
    expect(parseStoredTheme(stored)).toBe(expected);
  });

  it('hides the other theme variant of each asset with display rules, not filters', () => {
    expect(css).toContain(":root[data-theme='dark'] .ks-light-only,");
    expect(css).toContain(":root:not([data-theme='dark']) .ks-dark-only {");
    expect(css).not.toMatch(/filter:\s*(invert|hue-rotate)/);
  });
});
