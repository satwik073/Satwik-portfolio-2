'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const KEY = 'hire-popup-dismissed'
const SNOOZE_DAYS = 7
const DELAY_MS = 12000
const SCROLL_RATIO = 0.4

/**
 * A small, non-blocking hiring card that slides in after a short delay or
 * once the visitor has read part of the page. Dismissal is remembered for a
 * week. Fixed-position, so it never shifts layout; skipped on hire/contact.
 */
export default function HirePopup({ photo, status, resume, email }: { photo: string; status: string; resume: string; email: string }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const hidden = pathname.startsWith('/hire') || pathname.startsWith('/contact')

  useEffect(() => {
    if (hidden) return
    try {
      const until = Number(localStorage.getItem(KEY) || 0)
      if (until > Date.now()) return
    } catch {}
    let done = false
    const show = () => {
      if (done) return
      done = true
      setOpen(true)
      window.removeEventListener('scroll', onScroll)
      clearTimeout(t)
    }
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      if (max > 0 && scrollY / max >= SCROLL_RATIO) show()
    }
    const t = setTimeout(show, DELAY_MS)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(t)
      window.removeEventListener('scroll', onScroll)
    }
  }, [hidden])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && dismiss()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function dismiss() {
    setOpen(false)
    try {
      localStorage.setItem(KEY, String(Date.now() + SNOOZE_DAYS * 864e5))
    } catch {}
  }

  if (hidden || !open) return null

  return (
    <div
      role='dialog'
      aria-modal='false'
      aria-labelledby='hire-popup-title'
      className='hire-pop fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[380px]'>
      <div className='glow relative overflow-hidden rounded-[24px] border border-line bg-paper p-5 shadow-[0_30px_70px_-25px_rgb(16_24_40/0.45)]'>
        <div aria-hidden className='absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgb(168_85_247/0.25),transparent_70%)]' />
        <div aria-hidden className='absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgb(47_107_255/0.2),transparent_70%)]' />

        <button
          ref={closeRef}
          type='button'
          onClick={dismiss}
          aria-label='Close'
          className='absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink'>
          <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.4' strokeLinecap='round' aria-hidden>
            <path d='M6 6l12 12M18 6 6 18' />
          </svg>
        </button>

        <div className='relative flex items-center gap-3'>
          <span className='relative'>
            <Image src={photo} alt='' width={48} height={48} className='h-12 w-12 rounded-[14px] object-cover ring-2 ring-paper' />
            <span className='absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-[#16a34a] ring-2 ring-paper' aria-hidden />
          </span>
          <div>
            <p className='text-[12px] font-medium text-[#0a7a43]'>{status}</p>
            <p id='hire-popup-title' className='text-[17px] font-semibold leading-tight tracking-[-0.025em] text-ink'>
              Hiring a software engineer?
            </p>
          </div>
        </div>

        <p className='relative mt-3 text-[14px] leading-[1.55] text-ink-2'>
          I build fast, data-heavy web apps with Next.js, React and FastAPI — 500K-row grids, 100K-SKU catalogs, 65% faster pages. Let&apos;s talk.
        </p>

        <div className='relative mt-4 grid grid-cols-2 gap-2'>
          <Link href='/hire' onClick={dismiss} className='pill pill-solid h-10 text-[14px]'>
            Hire me →
          </Link>
          <a href={resume} download onClick={dismiss} className='pill pill-line h-10 text-[14px]'>
            Résumé (PDF)
          </a>
        </div>
        <a href={`mailto:${email}`} onClick={dismiss} className='link relative mt-3 inline-block text-[13px] text-ink-2 hover:text-ink'>
          or email {email}
        </a>
      </div>
    </div>
  )
}
