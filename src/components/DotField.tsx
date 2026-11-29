'use client'

import { useEffect, useRef } from 'react'

/**
 * Interactive dot-matrix field behind the hero. Dots swell and light up in the
 * accent colour around the cursor, and a slow wave keeps it alive when idle.
 * Pure canvas, ~2 KB, capped DPR, paused off-screen, static for reduced motion.
 */
export default function DotField() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const c = canvas.current
    if (!c) return
    const ctx = c.getContext('2d')
    if (!ctx) return

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const GAP = 26
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let visible = true
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 }

    const colors = () => {
      const s = getComputedStyle(document.documentElement)
      return { ink: s.getPropertyValue('--ink').trim(), accent: s.getPropertyValue('--accent').trim() }
    }
    let col = colors()

    const resize = () => {
      const r = c.getBoundingClientRect()
      dpr = Math.min(devicePixelRatio || 1, 2)
      w = r.width
      h = r.height
      c.width = w * dpr
      c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (t: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.12
      mouse.y += (mouse.ty - mouse.y) * 0.12
      ctx.clearRect(0, 0, w, h)
      const R = 190
      for (let y = GAP / 2; y < h; y += GAP) {
        for (let x = GAP / 2; x < w; x += GAP) {
          const dx = x - mouse.x
          const dy = y - mouse.y
          const d = Math.sqrt(dx * dx + dy * dy)
          const near = Math.max(0, 1 - d / R)
          const wave = reduce ? 0 : (Math.sin(x * 0.012 + t * 0.0009) + Math.cos(y * 0.015 - t * 0.0007)) * 0.25
          const size = 0.9 + near * 3.2 + wave * 0.5
          // push dots gently away from the cursor
          const push = near * 10
          const px = d ? x + (dx / d) * push : x
          const py = d ? y + (dy / d) * push : y
          ctx.globalAlpha = 0.16 + near * 0.84 + wave * 0.08
          ctx.fillStyle = near > 0.05 ? col.accent : col.ink
          ctx.beginPath()
          ctx.arc(px, py, Math.max(0.4, size), 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.globalAlpha = 1
      if (!reduce && visible) raf = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect()
      mouse.tx = e.clientX - r.left
      mouse.ty = e.clientY - r.top
    }
    const onLeave = () => {
      mouse.tx = -9999
      mouse.ty = -9999
    }

    // Pause when scrolled out of view
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(draw)
    })
    io.observe(c)

    // Re-read colours when the theme toggles
    const mo = new MutationObserver(() => {
      col = colors()
      if (reduce) draw(0)
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    resize()
    draw(0)
    addEventListener('resize', resize)
    addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      mo.disconnect()
      removeEventListener('resize', resize)
      removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className='pointer-events-none absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]'
    />
  )
}
