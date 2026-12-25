'use client';

import { Moon, Sun } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { parseStoredTheme, THEME_STORAGE_KEY, type Theme } from '@/lib/theme';

// The theme is the `data-theme` attribute on <html>, set before paint by RootDocument's
// head script. This button only flips that attribute and remembers the choice; the
// attribute is the single source of truth, so every toggle on the page stays in step.
const THEME_EVENT = 'ks-theme-change';

function readTheme(): Theme {
  return parseStoredTheme(document.documentElement.getAttribute('data-theme'));
}

function setThemeAttribute(theme: Theme) {
  if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
  else document.documentElement.removeAttribute('data-theme');
}

function subscribe(onChange: () => void) {
  // A choice made in another open tab arrives as a `storage` event; apply it here too.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== THEME_STORAGE_KEY) return;
    setThemeAttribute(parseStoredTheme(event.newValue));
    onChange();
  };
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener('storage', onStorage);
  };
}

function applyTheme(theme: Theme) {
  setThemeAttribute(theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage blocked: the theme still changes for this page view.
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

type Props = {
  label: string;
  /** `icon`: the round header button. `row`: a full-width row inside the mobile menu panel. */
  variant?: 'icon' | 'row';
  className?: string;
};

/**
 * Sun/moon switch. A 44×44 button (DESIGN.md touch target) with a 18px icon.
 * aria-pressed is the state ("Dark mode, pressed"); the server renders `false` and the
 * client corrects it after hydration. The icon itself is chosen by CSS from the same
 * attribute, so a dark visitor never sees the wrong icon flash.
 */
export function ThemeToggle({ label, variant = 'icon', className = '' }: Props) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => 'light' as const);
  const isDark = theme === 'dark';

  if (variant === 'row') {
    return (
      <button
        type="button"
        aria-pressed={isDark}
        onClick={() => applyTheme(isDark ? 'light' : 'dark')}
        className={`flex min-h-11 w-full items-center justify-between gap-3 rounded-2xl px-4 text-left text-sm font-extrabold text-ink/86 transition hover:bg-ink/10 hover:text-ink ${className}`}
      >
        {label}
        <Moon aria-hidden="true" className="ks-light-only size-[18px]" />
        <Sun aria-hidden="true" className="ks-dark-only size-[18px]" />
      </button>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={isDark}
      aria-label={label}
      title={label}
      onClick={() => applyTheme(isDark ? 'light' : 'dark')}
      className={`grid size-11 shrink-0 place-items-center rounded-full border border-ink/30 text-ink transition hover:border-ink/70 ${className}`}
    >
      <Moon aria-hidden="true" className="ks-light-only size-[18px]" />
      <Sun aria-hidden="true" className="ks-dark-only size-[18px]" />
    </button>
  );
}
