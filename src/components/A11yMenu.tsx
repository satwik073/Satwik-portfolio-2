'use client'

import { useEffect, useRef, useState } from 'react'
import { A11Y_DEFAULTS, isA11yActive, readA11y, saveA11y, type A11yPrefs } from '@/content/a11y'
import { ICONS } from './icons'

const TEXT_LABELS = ['100%', '112%', '125%', '140%'] as const

const TOGGLES: { key: Exclude<keyof A11yPrefs, 'text'>; label: string; hint: string }[] = [
  { key: 'contrast', label: 'High contrast', hint: 'Darker text and borders' },
  { key: 'links', label: 'Underline links', hint: 'Make every link obvious' },
  { key: 'font', label: 'Readable font', hint: 'A plainer, wider typeface' },
  { key: 'spacing', label: 'Text spacing', hint: 'More space between letters and lines' },
  { key: 'motion', label: 'Stop animations', hint: 'No motion or smooth scrolling' },
  { key: 'grayscale', label: 'Grayscale', hint: 'Remove colour' },
]

/** Accessibility menu: text size, contrast, links, font, spacing, motion and colour. Saved per visitor. */
export default function A11yMenu({ align = 'right', placement = 'down' }: { align?: 'left' | 'right'; placement?: 'up' | 'down' }) {
  const [open, setOpen] = useState(false)
  const [prefs, setPrefs] = useState<A11yPrefs>(A11Y_DEFAULTS)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setPrefs(readA11y())
    const sync = () => setPrefs(readA11y())
    addEventListener('a11ychange', sync)
    const onDown = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
        button.current?.focus()
      }
    }
    addEventListener('pointerdown', onDown)
    addEventListener('keydown', onKey)
    return () => {
      removeEventListener('a11ychange', sync)
      removeEventListener('pointerdown', onDown)
      removeEventListener('keydown', onKey)
    }
  }, [open])

  /** Always builds on the latest saved prefs, so quick successive changes never overwrite each other. */
  const update = (change: (current: A11yPrefs) => A11yPrefs) => {
    const next = change(readA11y())
    setPrefs(next)
    saveA11y(next)
  }
  const active = isA11yActive(prefs)

  return (
    <div ref={root} className='relative'>
      <button
        ref={button}
        type='button'
        onClick={() => setOpen((o) => !o)}
        aria-haspopup='dialog'
        aria-expanded={open}
        aria-label='Accessibility options'
        className='relative grid h-9 w-9 place-items-center rounded-full text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink'>
        <svg width='18' height='18' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
          <path d={ICONS.a11y} />
        </svg>
        {active && <span aria-hidden className='absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent' />}
      </button>

      {open && (
        <div
          role='dialog'
          aria-label='Accessibility options'
          className={`absolute z-50 ${placement === 'up' ? 'bottom-14' : 'top-11'} w-[min(320px,calc(100vw-24px))] rounded-[18px] border border-line bg-paper p-4 shadow-xl ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}>
          <p className='text-[15px] text-ink'>Accessibility</p>
          <p className='mt-0.5 text-[12px] text-ink-2'>Saved on this device.</p>

          <fieldset className='mt-4'>
            <legend className='text-[13px] text-ink'>Text size</legend>
            <div className='mt-2 grid grid-cols-4 gap-1.5'>
              {TEXT_LABELS.map((l, i) => (
                <button
                  key={l}
                  type='button'
                  aria-pressed={prefs.text === i}
                  onClick={() => update((p) => ({ ...p, text: i as A11yPrefs['text'] }))}
                  className={`h-9 rounded-full border text-[13px] transition-colors ${
                    prefs.text === i ? 'border-accent bg-accent text-accent-ink' : 'border-line hover:border-ink'
                  }`}>
                  {l}
                </button>
              ))}
            </div>
          </fieldset>

          <ul className='mt-4 space-y-1.5'>
            {TOGGLES.map((t) => (
              <li key={t.key}>
                <button
                  type='button'
                  role='switch'
                  aria-checked={prefs[t.key]}
                  onClick={() => update((p) => ({ ...p, [t.key]: !p[t.key] }))}
                  className='flex w-full items-center justify-between gap-4 rounded-full px-2 py-2 text-left transition-colors hover:bg-paper-2'>
                  <span>
                    <span className='block text-[14px] text-ink'>{t.label}</span>
                    <span className='block text-[12px] text-ink-2'>{t.hint}</span>
                  </span>
                  <span
                    aria-hidden
                    className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${prefs[t.key] ? 'bg-accent' : 'bg-line'}`}>
                    <span
                      className={`absolute top-0.5 h-4 w-4 rounded-full bg-paper shadow transition-transform ${
                        prefs[t.key] ? 'translate-x-[18px]' : 'translate-x-0.5'
                      }`}
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <button
            type='button'
            disabled={!active}
            onClick={() => update(() => A11Y_DEFAULTS)}
            className='pill mt-4 h-9 w-full text-[13px] disabled:opacity-40'>
            Reset to default
          </button>
        </div>
      )}
    </div>
  )
}
