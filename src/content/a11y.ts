/**
 * Accessibility preferences — chosen in the Accessibility menu, saved in
 * localStorage, and applied to <html> as classes before first paint.
 * The CSS for each class lives at the end of globals.css.
 */

export type A11yPrefs = {
  text: 0 | 1 | 2 | 3 // 100% · 112% · 125% · 140%
  contrast: boolean
  links: boolean
  font: boolean
  spacing: boolean
  motion: boolean // true = stop animations & smooth scroll
  grayscale: boolean
}

export const A11Y_KEY = 'a11y-prefs'

export const A11Y_DEFAULTS: A11yPrefs = {
  text: 0,
  contrast: false,
  links: false,
  font: false,
  spacing: false,
  motion: false,
  grayscale: false,
}

export function readA11y(): A11yPrefs {
  try {
    return { ...A11Y_DEFAULTS, ...JSON.parse(localStorage.getItem(A11Y_KEY) || '{}') }
  } catch {
    return A11Y_DEFAULTS
  }
}

export const isA11yActive = (p: A11yPrefs) =>
  (Object.keys(A11Y_DEFAULTS) as (keyof A11yPrefs)[]).some((k) => p[k] !== A11Y_DEFAULTS[k])

/** Apply to <html>. Kept self-contained: the same logic is inlined in the boot script. */
export function applyA11y(p: A11yPrefs) {
  const c = document.documentElement.classList
  c.remove('a11y-text-1', 'a11y-text-2', 'a11y-text-3')
  if (p.text) c.add(`a11y-text-${p.text}`)
  c.toggle('a11y-contrast', p.contrast)
  c.toggle('a11y-links', p.links)
  c.toggle('a11y-font', p.font)
  c.toggle('a11y-spacing', p.spacing)
  c.toggle('a11y-motion', p.motion)
  c.toggle('a11y-grayscale', p.grayscale)
}

export function saveA11y(p: A11yPrefs) {
  try {
    localStorage.setItem(A11Y_KEY, JSON.stringify(p))
  } catch {}
  applyA11y(p)
  window.dispatchEvent(new CustomEvent('a11ychange', { detail: p }))
}

/** Inline, render-blocking: re-applies saved preferences before first paint. */
export const A11Y_BOOT_SCRIPT = `(function(){try{var p=JSON.parse(localStorage.getItem('${A11Y_KEY}')||'{}'),c=document.documentElement.classList;if(p.text)c.add('a11y-text-'+p.text);['contrast','links','font','spacing','motion','grayscale'].forEach(function(k){if(p[k])c.add('a11y-'+k)})}catch(e){}})();`
