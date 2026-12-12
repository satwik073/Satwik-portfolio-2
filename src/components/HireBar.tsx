'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { CHANNELS, PROFILE } from '@/content/profile'
import { ICONS } from './icons'

const HIDE_KEY = 'hirebar-hidden'

/**
 * Hire bar pinned to the bottom of every page (desktop and phone): status,
 * every contact channel as one-tap icons, résumé and "Hire me".
 * Visitors can tuck it away for the session; it's skipped on /hire and /contact.
 */
export default function HireBar() {
  const path = usePathname()
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    try {
      setHidden(sessionStorage.getItem(HIDE_KEY) === '1')
    } catch {}
  }, [])

  if (path.startsWith('/hire') || path === '/contact' || hidden) return null

  const hide = () => {
    setHidden(true)
    try {
      sessionStorage.setItem(HIDE_KEY, '1')
    } catch {}
  }

  return (
    <>
      {/* spacer so the bar never covers the end of the page */}
      <div aria-hidden className='h-20' />
      <aside
        aria-label='Hire Satwik'
        className='no-print fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-paper/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl'>
        <div className='wrap flex h-16 items-center gap-3'>
          <p className='mr-auto flex min-w-0 items-center gap-2 text-[13px] text-ink-2'>
            <span className='pulse-dot shrink-0' aria-hidden />
            <span className='truncate'>
              {PROFILE.status}
              <span className='hidden md:inline'>
                {' '}
                · {PROFILE.role}, {PROFILE.location.city}
              </span>
            </span>
          </p>

          <ul className='hidden items-center gap-0.5 sm:flex' aria-label='Contact channels'>
            {CHANNELS.map((c) => (
              <li key={c.id}>
                <a
                  href={c.href}
                  aria-label={c.label}
                  title={c.label}
                  {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener me' } : {})}
                  className='grid h-10 w-10 place-items-center rounded-[4px] text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink'>
                  <svg width='18' height='18' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
                    <path d={ICONS[c.id]} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>

          {/* phones: the two fastest channels */}
          <a
            href={PROFILE.whatsapp}
            target='_blank'
            rel='noopener'
            aria-label='WhatsApp'
            className='grid h-10 w-10 place-items-center rounded-[4px] border border-line text-ink sm:hidden'>
            <svg width='18' height='18' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
              <path d={ICONS.whatsapp} />
            </svg>
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            aria-label='Email'
            className='grid h-10 w-10 place-items-center rounded-[4px] border border-line text-ink sm:hidden'>
            <svg width='18' height='18' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
              <path d={ICONS.mail} />
            </svg>
          </a>

          <a href={PROFILE.resumePdf} download className='btn hidden h-10 px-4 text-[14px] md:inline-flex'>
            Résumé
          </a>
          <Link href='/hire' className='btn btn-solid h-10 px-4 text-[14px]'>
            Hire me
          </Link>
          <button
            type='button'
            onClick={hide}
            aria-label='Hide this bar'
            className='hidden h-10 w-8 place-items-center rounded-[4px] text-ink-2 hover:text-ink sm:grid'>
            <span aria-hidden className='text-[18px] leading-none'>
              ×
            </span>
          </button>
        </div>
      </aside>
    </>
  )
}
