/**
 * Colour themes. Each id maps to a `[data-theme='…']` block in globals.css.
 * `dark` themes also get the `.dark` class so `dark:` utilities apply.
 * Change DEFAULT_THEME to change what first-time visitors see.
 */
export const THEMES = [
  { id: 'meadow', label: 'Meadow', dark: false, swatch: ['#ffffff', '#082e44'] },
  { id: 'slate', label: 'Slate', dark: false, swatch: ['#f4f5f7', '#2f54eb'] },
  { id: 'terracotta', label: 'Terracotta', dark: false, swatch: ['#faf6f1', '#b4532a'] },
  { id: 'midnight', label: 'Midnight', dark: true, swatch: ['#0b0f17', '#e3b65b'] },
  { id: 'forest', label: 'Forest', dark: true, swatch: ['#0e1512', '#b9e28c'] },
] as const

export type ThemeId = (typeof THEMES)[number]['id']

export const DEFAULT_THEME: ThemeId = 'meadow'
export const THEME_STORAGE_KEY = 'theme-id'

export const isDarkTheme = (id: string) => THEMES.find((t) => t.id === id)?.dark ?? false

/** Apply a theme to <html> and remember it. */
export function applyTheme(id: ThemeId) {
  const root = document.documentElement
  root.dataset.theme = id
  root.classList.toggle('dark', isDarkTheme(id))
  try {
    localStorage.setItem(THEME_STORAGE_KEY, id)
  } catch {}
  window.dispatchEvent(new CustomEvent('themechange', { detail: id }))
}

/** Inline, render-blocking: applies the saved theme before first paint (no flash). */
export const THEME_BOOT_SCRIPT = `(function(){var d=document.documentElement,D=${JSON.stringify(
  Object.fromEntries(THEMES.map((t) => [t.id, t.dark]))
)};try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t&&t in D){d.dataset.theme=t;d.classList.toggle('dark',D[t]);}}catch(e){}})();`
