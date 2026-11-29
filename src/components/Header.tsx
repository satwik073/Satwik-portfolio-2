import Link from 'next/link'
import { NAV, PROFILE } from '@/content/profile'
import ThemeToggle from './ThemeToggle'
import LocalTime from './LocalTime'

export default function Header() {
  return (
    <header className='fixed inset-x-0 top-0 z-50 mix-blend-normal'>
      <div className='border-b border-line bg-paper/80 backdrop-blur-md supports-[backdrop-filter]:bg-paper/65'>
        <div className='wrap flex h-14 items-center justify-between gap-4'>
          <Link href='/' className='group flex items-baseline gap-2 text-[15px] font-medium tracking-tight' aria-label={`${PROFILE.name} — home`}>
            <span>{PROFILE.name}</span>
            <span className='label hidden md:inline'>/ {PROFILE.role}</span>
          </Link>

          <div className='hidden items-center gap-2 lg:flex'>
            <span className='label'>
              {PROFILE.location.city}, IN · <LocalTime />
            </span>
          </div>

          <nav aria-label='Primary' className='flex items-center gap-1 sm:gap-2'>
            <ul className='hidden items-center gap-1 sm:flex'>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className='rounded-full px-3 py-1.5 text-[14px] transition-colors hover:bg-ink hover:text-paper'>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile: native <details> menu — works with zero JavaScript */}
            <details className='group relative sm:hidden'>
              <summary className='flex h-9 cursor-pointer list-none items-center rounded-full border border-line px-4 text-[14px] [&::-webkit-details-marker]:hidden'>
                <span className='group-open:hidden'>Menu</span>
                <span className='hidden group-open:inline'>Close</span>
              </summary>
              <ul className='absolute right-0 top-11 w-48 overflow-hidden rounded-2xl border border-line bg-paper p-1 shadow-xl'>
                {NAV.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className='block rounded-xl px-4 py-3 text-[16px] hover:bg-paper-2'>
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>

            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  )
}
