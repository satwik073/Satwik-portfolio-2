'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { LINKS, NAV, PROFILE } from '@/content/profile'
import { WORK } from '@/content/work'
import { THEMES, applyTheme } from '@/content/themes'

type Action = { group: string; label: string; hint?: string; run: () => void }

/** ⌘K / Ctrl+K quick actions — the fastest way for a recruiter to reach out. */
export default function CommandPalette() {
  const router = useRouter()
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const [toast, setToast] = useState('')

  const actions = useMemo<Action[]>(() => {
    const go = (href: string) => () => router.push(href)
    const ext = (href: string) => () => window.open(href, '_blank', 'noopener')
    return [
      {
        group: 'Hire',
        label: 'Copy email address',
        hint: PROFILE.email,
        run: () => navigator.clipboard?.writeText(PROFILE.email).then(() => setToast('Email copied')),
      },
      { group: 'Hire', label: 'Send an email', hint: 'mailto', run: () => (location.href = `mailto:${PROFILE.email}`) },
      { group: 'Hire', label: 'Message on WhatsApp', hint: PROFILE.phone, run: ext(PROFILE.whatsapp) },
      { group: 'Hire', label: 'Connect on LinkedIn', hint: 'satwikkanhere0730', run: ext(LINKS.linkedin) },
      { group: 'Hire', label: 'Download résumé (PDF)', hint: 'cv', run: () => (location.href = PROFILE.resumePdf) },
      { group: 'Hire', label: 'Hire Satwik — roles, availability, contact', run: go('/hire') },
      { group: 'Hire', label: 'Save contact card (.vcf)', hint: 'vCard', run: () => {
          const a = document.createElement('a')
          a.href = '/satwik-kanhere.vcf'
          a.download = 'satwik-kanhere.vcf'
          a.click()
        },
      },
      { group: 'Hire', label: 'Open the contact form', run: go('/contact') },
      ...NAV.map((n) => ({ group: 'Pages', label: n.label, run: go(n.href) })),
      { group: 'Pages', label: 'Home', run: go('/') },
      ...WORK.map((w) => ({ group: 'Case studies', label: w.title, hint: w.metric.value, run: go(`/work/${w.slug}`) })),
      { group: 'Elsewhere', label: 'GitHub', hint: 'satwik073', run: ext(LINKS.github) },
      ...THEMES.map((t) => ({ group: 'Theme', label: `Theme: ${t.label}`, hint: t.dark ? 'dark' : 'light', run: () => applyTheme(t.id) })),
    ]
  }, [router])

  const results = useMemo(() => {
    const norm = (t: string) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
    const term = norm(q.trim())
    return term ? actions.filter((a) => norm(`${a.label} ${a.hint ?? ''} ${a.group}`).includes(term)) : actions
  }, [q, actions])

  useEffect(() => {
    const open = () => {
      setQ('')
      setActive(0)
      dialog.current?.showModal()
      requestAnimationFrame(() => input.current?.focus())
    }
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (dialog.current?.open) dialog.current.close()
        else open()
      }
    }
    addEventListener('keydown', onKey)
    addEventListener('open-palette', open)
    // Loaded on demand by CommandPaletteLoader: open straight away for the ⌘K that triggered the load.
    const w = window as unknown as { __openPaletteOnMount?: boolean }
    if (w.__openPaletteOnMount) {
      w.__openPaletteOnMount = false
      open()
    }
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('open-palette', open)
    }
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 1800)
    return () => clearTimeout(t)
  }, [toast])

  const run = (a?: Action) => {
    if (!a) return
    dialog.current?.close()
    a.run()
  }

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      run(results[active])
    }
  }

  let lastGroup = ''

  return (
    <>
      <dialog
        ref={dialog}
        aria-label='Quick actions'
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className='m-auto mt-[12vh] w-[min(640px,calc(100vw-24px))] overflow-hidden rounded-3xl border border-line bg-paper p-0 text-ink shadow-2xl backdrop:bg-ink/40 backdrop:backdrop-blur-sm'>
        <div className='flex items-center gap-3 border-b border-line px-5'>
          <span className='font-mono text-[12px] text-accent'>⌘K</span>
          <input
            ref={input}
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setActive(0)
            }}
            onKeyDown={onInputKey}
            placeholder='Type a command — “email”, “resume”, “ag-grid”…'
            aria-label='Search actions'
            className='h-16 w-full bg-transparent text-[17px] outline-none placeholder:text-ink-2/70'
          />
        </div>
        <ul role='listbox' className='max-h-[55vh] overflow-y-auto p-2' data-lenis-prevent>
          {results.length === 0 && <li className='px-4 py-6 text-[15px] text-ink-2'>Nothing found.</li>}
          {results.map((a, i) => {
            const header = a.group !== lastGroup ? a.group : ''
            lastGroup = a.group
            return (
              <li key={`${a.group}-${a.label}`} role='option' aria-selected={i === active}>
                {header && <p className='label px-4 pb-1 pt-3'>{header}</p>}
                <button
                  type='button'
                  onMouseEnter={() => setActive(i)}
                  onClick={() => run(a)}
                  className={`flex w-full items-center justify-between gap-4 rounded-[18px] px-4 py-3 text-left text-[15px] ${
                    i === active ? 'bg-ink text-paper' : ''
                  }`}>
                  <span>{a.label}</span>
                  {a.hint && <span className={`truncate font-mono text-[11px] ${i === active ? 'text-paper/60' : 'text-ink-2'}`}>{a.hint}</span>}
                </button>
              </li>
            )
          })}
        </ul>
        <p className='flex justify-between border-t border-line px-5 py-3 font-mono text-[11px] text-ink-2'>
          <span>↑↓ to move · ↵ to run · esc to close</span>
          <span>{PROFILE.status}</span>
        </p>
      </dialog>

      <div
        role='status'
        className={`no-print fixed left-1/2 top-20 z-[95] -translate-x-1/2 rounded-full bg-accent px-5 py-2 text-[14px] font-medium text-accent-ink transition-all duration-500 ${
          toast ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'
        }`}>
        {toast}
      </div>
    </>
  )
}
