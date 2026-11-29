'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { PROFILE } from '@/content/profile'

/**
 * Phones only: a slim bar pinned to the bottom so "Hire me" is always one tap
 * away while scrolling. Hidden on the hire and contact pages themselves.
 */
export default function MobileHireBar() {
  const path = usePathname()
  if (path === '/hire' || path === '/contact') return null
  return (
    <>
      {/* spacer so the bar never covers the end of the page */}
      <div aria-hidden className='h-20 lg:hidden' />
      <div className='no-print fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-paper/90 px-4 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3 backdrop-blur-xl lg:hidden'>
        <div className='flex items-center gap-2'>
          <p className='mr-auto flex items-center gap-2 text-[13px] text-ink-2'>
            <span className='pulse-dot' aria-hidden /> {PROFILE.status}
          </p>
          <a href={`mailto:${PROFILE.email}`} className='btn h-10 px-4 text-[14px]'>
            Email
          </a>
          <Link href='/hire' className='btn btn-solid h-10 px-4 text-[14px]'>
            Hire me
          </Link>
        </div>
      </div>
    </>
  )
}
