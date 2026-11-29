'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

type Preview = { title: string; metric: string; meta: string } | null

const GLYPHS = '!<>-_\\/[]{}—=+*^?#01'

/**
 * Site-wide interaction layer, progressively enhanced on top of static HTML:
 *  - Lenis smooth scrolling
 *  - custom cursor with a project preview card on [data-cursor="view"]
 *  - magnetic pull on [data-magnetic]
 *  - text scramble on [data-scramble] as it enters the viewport
 * Everything is skipped for touch devices and prefers-reduced-motion.
 */
export default function Interactions() {
  const pathname = usePathname()
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const follow = useRef<HTMLDivElement>(null)
  const [preview, setPreview] = useState<Preview>(null)
  const [mode, setMode] = useState<'idle' | 'link' | 'view' | 'hidden'>('hidden')

  // ── Smooth scroll + cursor + magnetic (once) ──
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = matchMedia('(pointer: fine)').matches
    if (reduce) return

    const lenis = new Lenis({ duration: 1.15, anchors: { offset: -72 }, autoRaf: true })
    ;(window as unknown as { __lenis?: Lenis }).__lenis = lenis

    if (!fine) return () => lenis.destroy()

    document.documentElement.classList.add('has-cursor')
    const pos = { x: innerWidth / 2, y: innerHeight / 2 }
    const ringPos = { ...pos }
    let magnet: HTMLElement | null = null
    let lastView: HTMLElement | null = null
    let raf = 0

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
      const t = e.target as HTMLElement

      const view = t.closest<HTMLElement>('[data-cursor="view"]')
      if (view) {
        setMode('view')
        if (view !== lastView) {
          setPreview({
            title: view.dataset.cursorTitle ?? '',
            metric: view.dataset.cursorMetric ?? '',
            meta: view.dataset.cursorMeta ?? '',
          })
        }
      } else if (t.closest('input, textarea, select')) {
        setMode('hidden')
      } else {
        if (lastView) setPreview(null)
        setMode(t.closest('a, button, summary, [role="button"]') ? 'link' : 'idle')
      }

      lastView = view

      const m = t.closest<HTMLElement>('[data-magnetic]')
      if (magnet && magnet !== m) magnet.style.transform = ''
      magnet = m
      if (m) {
        const r = m.getBoundingClientRect()
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height / 2)
        m.style.transform = `translate(${dx * 0.28}px, ${dy * 0.35}px)`
      }
    }
    const onLeave = () => setMode('hidden')

    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16
      ringPos.y += (pos.y - ringPos.y) * 0.16
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`
      const t = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`
      if (ring.current) ring.current.style.transform = t
      if (follow.current) follow.current.style.transform = t
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      document.documentElement.classList.remove('has-cursor')
      lenis.destroy()
    }
  }, [])

  // ── Per page: reset scroll, scramble labels as they appear ──
  useEffect(() => {
    if (!location.hash) (window as unknown as { __lenis?: Lenis }).__lenis?.scrollTo(0, { immediate: true })
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          io.unobserve(e.target)
          scramble(e.target as HTMLElement)
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    )
    document.querySelectorAll<HTMLElement>('[data-scramble]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])

  const ease = 'ease-[cubic-bezier(0.16,1,0.3,1)]'

  return (
    <>
      {/* Dot + ring invert against whatever is underneath (mix-blend: difference) */}
      <div aria-hidden className='pointer-events-none fixed inset-0 z-[90] hidden mix-blend-difference [.has-cursor_&]:block'>
        <div ref={dot} className='absolute left-0 top-0'>
          <div
            className={`-translate-x-1/2 -translate-y-1/2 rounded-full bg-white transition-[width,height,opacity] duration-300 ${
              mode === 'hidden' || mode === 'view' || mode === 'link' ? 'h-0 w-0 opacity-0' : 'h-1.5 w-1.5'
            }`}
          />
        </div>
        <div ref={ring} className='absolute left-0 top-0'>
          <div
            className={`-translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,opacity,background-color] duration-500 ${ease} ${
              mode === 'hidden' || mode === 'view'
                ? 'h-0 w-0 opacity-0'
                : mode === 'link'
                  ? 'h-16 w-16 bg-white'
                  : 'h-9 w-9 border border-white/80'
            }`}
          />
        </div>
      </div>

      {/* "View" bubble + case-study preview card (normal blending, brand colours) */}
      <div aria-hidden className='pointer-events-none fixed inset-0 z-[91] hidden [.has-cursor_&]:block'>
        <div ref={follow} className='absolute left-0 top-0'>
          <div
            className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink text-paper transition-[width,height,opacity] duration-500 ${ease} ${
              mode === 'view' ? 'h-24 w-24 opacity-100' : 'h-0 w-0 opacity-0'
            }`}>
            {mode === 'view' && <span className='font-mono text-[11px] uppercase tracking-[0.14em]'>View ↗</span>}
          </div>
          <div
            className={`absolute left-14 top-6 w-72 origin-top-left rounded-2xl border border-line bg-paper-2 p-5 text-ink shadow-2xl transition-[opacity,transform] duration-500 ${ease} ${
              mode === 'view' && preview ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
            }`}>
            <p className='font-mono text-[10px] uppercase tracking-[0.14em] text-ink-2'>{preview?.meta}</p>
            <p className='mt-6 text-[44px] font-medium leading-none tracking-[-0.05em] text-accent'>{preview?.metric}</p>
            <p className='mt-3 text-[15px] leading-snug'>{preview?.title}</p>
          </div>
        </div>
      </div>
    </>
  )
}

/** Resolve text from random glyphs left-to-right; the real text is in the HTML all along. */
function scramble(el: HTMLElement) {
  const final = el.textContent ?? ''
  if (!final.trim()) return
  const start = performance.now()
  const dur = Math.min(900, 280 + final.length * 28)
  const step = (now: number) => {
    const p = Math.min(1, (now - start) / dur)
    const revealed = Math.floor(p * final.length)
    let out = final.slice(0, revealed)
    for (let i = revealed; i < final.length; i++) {
      out += final[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0]
    }
    el.textContent = out
    if (p < 1) requestAnimationFrame(step)
    else el.textContent = final
  }
  requestAnimationFrame(step)
}
