'use client'

import { usePathname } from 'next/navigation'

/**
 * The home page is a split-screen layout with its own fixed side panel, so the
 * global header and footer only render on inner pages.
 */
export default function ChromeGate({ children }: { children: React.ReactNode }) {
  return usePathname() === '/' ? null : <>{children}</>
}
