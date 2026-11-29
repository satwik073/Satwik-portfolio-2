'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

// The palette's code is only downloaded the first time someone asks for it.
const CommandPalette = dynamic(() => import('./CommandPalette'), { ssr: false })

/** Listens for ⌘K / Ctrl+K (or an "open-palette" event), then loads and opens the palette. */
export default function CommandPaletteLoader() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    if (loaded) return
    const load = () => {
      // The palette opens itself as soon as its code has loaded and mounted.
      ;(window as unknown as { __openPaletteOnMount?: boolean }).__openPaletteOnMount = true
      setLoaded(true)
    }
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        load()
      }
    }
    addEventListener('keydown', onKey)
    addEventListener('request-palette', load)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('request-palette', load)
    }
  }, [loaded])

  return loaded ? <CommandPalette /> : null
}
