'use client'

import type Lenis from 'lenis'

export default function BackToTop() {
  const top = () => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis
    if (lenis) lenis.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return (
    <button type='button' onClick={top} className='link'>
      Back to top ↑
    </button>
  )
}
