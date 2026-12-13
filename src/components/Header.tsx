import Link from 'next/link'
import { NAV, PROFILE } from '@/content/profile'
import ThemePicker from './ThemePicker'
import A11yMenu from './A11yMenu'

const LINKS = NAV.filter((n) => n.href !== '/contact')

/** Floating, rounded navigation bar shared by every page. */
export default function Header() {
  return (
    <header className='fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4'>
      <div className='wrap'>
        <div className='flex h-[60px] items-center justify-between gap-4 rounded-full border border-line bg-paper/80 pl-4 pr-1.5 sm:pl-5 sm:pr-2 shadow-[0_12px_40px_-24px_rgb(16_24_40/0.35)] backdrop-blur-xl sm:pl-6'>
          <Link
            href='/'
            className='flex items-center gap-2.5 whitespace-nowrap text-[15.5px] sm:text-[17px] font-semibold leading-none tracking-[-0.035em] lg:text-[18px]'
            aria-label={`${PROFILE.name} — home`}>
            <span
              aria-hidden
              className='hidden h-7 w-7 items-center sm:inline-flex justify-center rounded-full bg-accent text-[11px] font-semibold tracking-normal text-accent-ink'>
              SK
            </span>
            {PROFILE.name}
          </Link>

          <nav aria-label='Primary' className='hidden md:block'>
            <ul className='flex items-center gap-1 text-[14.5px] font-normal'>
              {LINKS.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className='rounded-full px-4 py-2 text-ink/80 transition-colors duration-300 hover:bg-paper-2 hover:text-ink'>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className='flex items-center gap-1.5'>
            <A11yMenu />
            <ThemePicker />
            <Link href='/hire' className='pill pill-solid hidden h-11 whitespace-nowrap px-5 text-[14px] sm:inline-flex'>
              Hire me
            </Link>

            {/* Mobile: native <details> menu — works with zero JavaScript */}
            <details className='group relative md:hidden'>
              <summary className='flex h-11 cursor-pointer list-none items-center rounded-full border border-line px-3.5 text-[14px] [&::-webkit-details-marker]:hidden'>
                <span className='group-open:hidden'>Menu</span>
                <span className='hidden group-open:inline'>Close</span>
              </summary>
              <ul className='absolute right-0 top-14 w-60 overflow-hidden rounded-[20px] border border-line bg-paper p-2 shadow-xl'>
                {NAV.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className='block rounded-full px-4 py-3 text-[16px] hover:bg-paper-2'>
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </div>
    </header>
  )
}
