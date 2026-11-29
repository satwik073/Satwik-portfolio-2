'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

/** Gentle smooth scrolling — the site's only motion flourish. Off for reduced motion. */
export default function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -80 }, autoRaf: true })
    ;(window as unknown as { __lenis?: Lenis }).__lenis = lenis
    return () => {
      lenis.destroy()
      delete (window as unknown as { __lenis?: Lenis }).__lenis
    }
  }, [])

  useEffect(() => {
    if (!location.hash) (window as unknown as { __lenis?: Lenis }).__lenis?.scrollTo(0, { immediate: true })
  }, [pathname])

  return null
}
