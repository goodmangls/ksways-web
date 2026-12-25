// Light/dark theme. Light is the default for every first visit, whatever the OS says
// (brief §1); only an explicit choice stored here switches a visitor to dark.
// The choice lives in localStorage, not a cookie: reading a cookie on the server would
// cost every route its static prerendering (RootDocument).

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'ks-theme';

/** The value a stored string stands for. Anything but "dark" is the light default. */
export function parseStoredTheme(value: string | null | undefined): Theme {
  return value === 'dark' ? 'dark' : 'light';
}

/**
 * Runs in <head> before the first paint, so a saved dark choice never flashes light.
 * It only ever adds `data-theme="dark"`; light needs no attribute. try/catch covers
 * browsers where localStorage throws (privacy modes, blocked storage).
 */
export const THEME_INIT_SCRIPT = `(function(){try{if(localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})==="dark")document.documentElement.setAttribute("data-theme","dark")}catch(e){}})()`;
