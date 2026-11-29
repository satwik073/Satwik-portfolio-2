'use client'

import Link from 'next/link'
import { useState } from 'react'
import { PROFILE } from '@/content/profile'

export const openPalette = () => window.dispatchEvent(new Event('open-palette'))

/**
 * Always-visible "hire me" dock: a recruiter is never more than one click
 * from the email, the résumé or the contact form, on any page.
 */
export default function HireDock() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      location.href = `mailto:${PROFILE.email}`
    }
  }

  const item = 'rounded-full px-3 py-2 transition-colors hover:bg-paper/10 sm:px-4'

  return (
    <div className='no-print fixed inset-x-0 bottom-4 z-[70] flex justify-center px-3'>
      <nav
        aria-label='Hire Satwik'
        className='fade-in flex items-center gap-0.5 rounded-full bg-ink p-1.5 text-[13px] text-paper shadow-[0_18px_50px_-12px_rgba(0,0,0,0.45)] ring-1 ring-paper/10 sm:text-[14px]'>
        <span className='hidden items-center gap-2 pl-3 pr-2 sm:flex'>
          <span className='pulse-dot' aria-hidden />
          <span className='text-paper/80'>{PROFILE.status}</span>
        </span>
        <button type='button' onClick={copy} className={item} aria-live='polite'>
          {copied ? 'Copied ✓' : 'Copy email'}
        </button>
        <a href={PROFILE.resumePdf} className={item} download>
          Résumé
        </a>
        <Link href='/contact' data-magnetic className='rounded-full bg-accent px-4 py-2 font-medium text-accent-ink transition-colors hover:bg-paper hover:text-ink sm:px-5'>
          Hire me
        </Link>
        <button
          type='button'
          onClick={openPalette}
          className={`${item} hidden font-mono text-[12px] text-paper/70 md:block`}
          aria-label='Open quick actions'>
          ⌘K
        </button>
      </nav>
    </div>
  )
}
