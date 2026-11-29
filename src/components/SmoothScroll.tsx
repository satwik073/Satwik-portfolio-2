'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

/** Gentle smooth scrolling — the site's only motion flourish. Off for reduced motion. */
export default function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    let lenis: Lenis | null = null
    const w = window as unknown as { __lenis?: Lenis }
    const sync = () => {
      const off =
        matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y-motion')
      if (off && lenis) {
        lenis.destroy()
        lenis = null
        delete w.__lenis
      } else if (!off && !lenis) {
        lenis = new Lenis({ duration: 1.1, anchors: { offset: -80 }, autoRaf: true })
        w.__lenis = lenis
      }
    }
    sync()
    // The Accessibility menu's "Stop animations" switches smooth scrolling off live.
    addEventListener('a11ychange', sync)
    return () => {
      removeEventListener('a11ychange', sync)
      lenis?.destroy()
      delete w.__lenis
    }
  }, [])

  useEffect(() => {
    if (!location.hash) (window as unknown as { __lenis?: Lenis }).__lenis?.scrollTo(0, { immediate: true })
  }, [pathname])

  return null
}
