'use client'

import { useEffect, useRef, useState } from 'react'
import { DEFAULT_THEME, THEMES, applyTheme, type ThemeId } from '@/content/themes'

/** Header control: a swatch button that opens a small menu of colour themes. */
export default function ThemePicker({ align = 'right', placement = 'down' }: { align?: 'left' | 'right'; placement?: 'up' | 'down' }) {
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState<ThemeId>(DEFAULT_THEME)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sync = () => setCurrent((document.documentElement.dataset.theme as ThemeId) || DEFAULT_THEME)
    sync()
    addEventListener('themechange', sync)
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('pointerdown', onDown)
    addEventListener('keydown', onKey)
    return () => {
      removeEventListener('themechange', sync)
      removeEventListener('pointerdown', onDown)
      removeEventListener('keydown', onKey)
    }
  }, [])

  const active = THEMES.find((t) => t.id === current) ?? THEMES[0]

  return (
    <div ref={root} className='relative'>
      <button
        type='button'
        onClick={() => setOpen((o) => !o)}
        aria-haspopup='menu'
        aria-expanded={open}
        aria-label={`Colour theme: ${active.label}`}
        className='flex h-9 items-center gap-2 rounded-full px-2.5 text-[13px] text-ink-2 transition-colors duration-300 hover:bg-paper-2 hover:text-ink'>
        <Swatch colors={active.swatch} />
        <span className={placement === 'up' ? 'sr-only' : 'hidden md:inline'}>{active.label}</span>
      </button>

      {open && (
        <ul
          role='menu'
          aria-label='Colour themes'
          className={`absolute z-50 ${placement === 'up' ? 'bottom-14' : 'top-11'} w-48 overflow-hidden rounded-[18px] border border-line bg-paper p-1.5 shadow-xl ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}>
          {THEMES.map((t) => (
            <li key={t.id} role='none'>
              <button
                type='button'
                role='menuitemradio'
                aria-checked={t.id === current}
                onClick={() => {
                  applyTheme(t.id)
                  setOpen(false)
                }}
                className={`flex w-full items-center gap-3 rounded-full px-3 py-2.5 text-left text-[14px] transition-colors hover:bg-paper-2 ${
                  t.id === current ? 'text-ink' : 'text-ink-2'
                }`}>
                <Swatch colors={t.swatch} />
                <span className='flex-1'>{t.label}</span>
                {t.id === current && <span aria-hidden>✓</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function Swatch({ colors }: { colors: readonly [string, string] | readonly string[] }) {
  return (
    <span
      aria-hidden
      className='inline-block h-4 w-4 shrink-0 rounded-full ring-1 ring-ink/15'
      style={{ background: `linear-gradient(135deg, ${colors[0]} 50%, ${colors[1]} 50%)` }}
    />
  )
}
