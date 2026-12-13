'use client'

import { usePathname } from 'next/navigation'
import { useEffect } from 'react'

const FIRST = 'cn-first'
const SESSION = 'cn-session'

/** Hiring-intent links worth an email; anything with data-notify also counts. */
function labelFor(a: HTMLAnchorElement): string | null {
  if (a.dataset.notify) return a.dataset.notify
  const href = a.getAttribute('href') || ''
  if (/^\/hire(\/|$|\?|#)/.test(href)) return `Hire me (${href})`
  if (/\.pdf($|\?)/i.test(href)) return 'Résumé download'
  if (href.startsWith('mailto:')) return 'Email'
  if (href.startsWith('tel:')) return 'Phone call'
  if (/wa\.me|whatsapp/i.test(href)) return 'WhatsApp'
  if (/linkedin\.com/i.test(href)) return 'LinkedIn'
  if (/github\.com/i.test(href)) return 'GitHub'
  if (/(^|\/\/)(www\.)?(x|twitter)\.com/i.test(href)) return 'X / Twitter'
  if (href === '/resume' || href === '/contact') return href === '/resume' ? 'Résumé page' : 'Contact page'
  return null
}

const utmOf = (search: string) => {
  const p = new URLSearchParams(search)
  return ['utm_source', 'utm_medium', 'utm_campaign'].map((k) => p.get(k)).filter(Boolean).join(' / ')
}
const external = (ref: string) => (ref && !ref.startsWith(location.origin) ? ref : '')

/**
 * Click alerts — browser side.
 *
 * 1. On every page view it stores, in this visitor's own browser:
 *    - localStorage "cn-first":   first-ever referrer / UTM, landing page, visit count
 *    - sessionStorage "cn-session": this visit's referrer / UTM, page trail, links already sent
 * 2. When a hiring link is clicked (see labelFor), it sends ONE small beacon to
 *    /api/notify, which emails the owner. Same link twice in a session = no second email.
 *
 * Nothing is sent on plain visits. Add data-notify='Label' to any <a> to track it too.
 * Server side + env setup: src/app/api/notify/route.ts
 */
export default function ClickNotify() {
  const pathname = usePathname()

  // Record first-touch source once, and this visit's source + page trail.
  useEffect(() => {
    try {
      const existing = sessionStorage.getItem(SESSION)
      const ss = JSON.parse(existing || 'null') || {
        ref: external(document.referrer),
        utm: utmOf(location.search),
        trail: [] as string[],
      }
      if (ss.trail.at(-1) !== pathname) ss.trail = [...ss.trail, pathname].slice(-12)
      sessionStorage.setItem(SESSION, JSON.stringify(ss))

      const first = JSON.parse(localStorage.getItem(FIRST) || 'null')
      if (!first) {
        localStorage.setItem(FIRST, JSON.stringify({ ref: ss.ref, utm: ss.utm, landing: location.pathname, visits: 1 }))
      } else if (!existing) {
        first.visits = (first.visits || 1) + 1
        localStorage.setItem(FIRST, JSON.stringify(first))
      }
    } catch {}
  }, [pathname])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a')
      if (!a) return
      const label = labelFor(a as HTMLAnchorElement)
      if (!label) return
      try {
        const ss = JSON.parse(sessionStorage.getItem(SESSION) || '{}')
        const href = a.getAttribute('href') || ''
        // Same link again within a minute = ignore (double clicks); after that it alerts again.
        const sent: Record<string, number> = ss.sentAt || {}
        if (Date.now() - (sent[href] || 0) < 60_000) return
        ss.sentAt = { ...sent, [href]: Date.now() }
        sessionStorage.setItem(SESSION, JSON.stringify(ss))
        const first = JSON.parse(localStorage.getItem(FIRST) || '{}')
        const body = JSON.stringify({
          label,
          href,
          page: location.pathname,
          ref: ss.ref,
          utm: ss.utm,
          trail: (ss.trail || []).join(' → '),
          firstRef: first.ref,
          firstUtm: first.utm,
          firstLanding: first.landing,
          visits: first.visits,
          lang: navigator.language,
          tz: Intl.DateTimeFormat().resolvedOptions().timeZone,
          screen: `${screen.width}×${screen.height}`,
        })
        // keepalive fetch survives the page navigating away and is blocked less often than sendBeacon.
        fetch('/api/notify', { method: 'POST', body, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(() =>
          navigator.sendBeacon?.('/api/notify', new Blob([body], { type: 'application/json' }))
        )
      } catch {}
    }
    document.addEventListener('click', onClick, { capture: true, passive: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

  return null
}
