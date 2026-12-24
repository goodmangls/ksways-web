/**
 * Reads the theme role tokens out of globals.css so the guards check the values the
 * browser will use, in both themes. Light is the `:root` block; dark is
 * `:root[data-theme='dark']`, which overrides only the roles it lists.
 */
export type ThemeName = 'light' | 'dark';

function declarations(css: string, selector: string): Map<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`globals.css has no "${selector} {" block`);
  const body = css.slice(start + selector.length + 2, css.indexOf('\n}', start));
  const map = new Map<string, string>();
  for (const match of body.matchAll(/(--[\w-]+):\s*([^;]+);/g)) map.set(match[1], match[2].trim());
  return map;
}

/** Resolves a custom property to its `#rrggbb` value in the given theme, following var() chains. */
export function themeColor(css: string, theme: ThemeName, name: string): string {
  const light = declarations(css, ':root');
  const dark = theme === 'dark' ? declarations(css, ":root[data-theme='dark']") : new Map<string, string>();
  const lookup = (prop: string, depth = 0): string => {
    if (depth > 8) throw new Error(`var() chain too deep at ${prop}`);
    const raw = dark.get(prop) ?? light.get(prop);
    if (raw === undefined) throw new Error(`${prop} is not defined for the ${theme} theme`);
    const ref = raw.match(/^var\((--[\w-]+)\)$/);
    if (ref) return lookup(ref[1], depth + 1);
    if (!/^#[0-9a-fA-F]{6}$/.test(raw)) throw new Error(`${prop} is "${raw}", not a #rrggbb colour`);
    return raw.toLowerCase();
  };
  return lookup(name);
}

/** Composites `fg` at `alpha` over `bg` (both #rrggbb), as an `text-ink/64` utility renders. */
export function blend(fg: string, bg: string, alpha: number): string {
  const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const [f, b] = [channels(fg), channels(bg)];
  return `#${f.map((c, i) => Math.round(c * alpha + b[i] * (1 - alpha)).toString(16).padStart(2, '0')).join('')}`;
}
