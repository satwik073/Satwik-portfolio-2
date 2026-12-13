import Link from 'next/link'
import { LINKS, NAV, PROFILE } from '@/content/profile'
import { ICONS } from './icons'
import ThemePicker from './ThemePicker'
import A11yMenu from './A11yMenu'

const LINKS_NAV = NAV.filter((n) => n.href !== '/contact')

/** Product-site top bar: mark and page links on the left; profiles, settings and "Hire me" on the right. */
export default function Header() {
  return (
    <header className='sticky top-0 z-50 border-b border-transparent bg-paper/85 backdrop-blur-xl'>
      <div className='shell flex h-16 items-center justify-between gap-4'>
        <div className='flex items-center gap-7'>
          <Link href='/' aria-label={`${PROFILE.name} — home`} className='flex items-center gap-2.5'>
            <span aria-hidden className='inline-flex h-8 w-8 items-center justify-center rounded-[9px] bg-ink text-[12px] font-bold tracking-[-0.02em] text-paper'>
              SK
            </span>
            <span className='whitespace-nowrap text-[15.5px] font-semibold tracking-[-0.03em]'>{PROFILE.name}</span>
          </Link>
          <nav aria-label='Primary' className='hidden md:block'>
            <ul className='flex items-center gap-6 text-[14.5px] font-medium'>
              {LINKS_NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className='text-ink/75 transition-colors duration-300 hover:text-ink'>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className='flex items-center gap-1'>
          <a
            href={LINKS.github}
            target='_blank'
            rel='noopener me'
            aria-label='GitHub'
            className='hidden h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-paper-2 lg:grid'>
            <svg width='17' height='17' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
              <path d={ICONS.github} />
            </svg>
          </a>
          <a
            href={LINKS.linkedin}
            target='_blank'
            rel='noopener me'
            aria-label='LinkedIn'
            className='hidden h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-paper-2 lg:grid'>
            <svg width='16' height='16' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
              <path d={ICONS.linkedin} />
            </svg>
          </a>
          <span aria-hidden className='mx-2 hidden h-5 w-px bg-line lg:block' />
          <A11yMenu />
          <ThemePicker />
          <Link href='/hire' className='pill pill-solid ml-1 hidden h-9 px-4 text-[14px] sm:inline-flex'>
            Hire me
          </Link>

          {/* Mobile: native <details> menu — works with zero JavaScript */}
          <details className='group relative md:hidden'>
            <summary className='flex h-9 cursor-pointer list-none items-center rounded-full bg-paper-2 px-4 text-[14px] font-medium [&::-webkit-details-marker]:hidden'>
              <span className='group-open:hidden'>Menu</span>
              <span className='hidden group-open:inline'>Close</span>
            </summary>
            <ul className='absolute right-0 top-12 w-60 overflow-hidden rounded-[18px] border border-line bg-paper p-2 shadow-xl'>
              {[...NAV, { label: 'Hire me', href: '/hire' }].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className='block rounded-[12px] px-4 py-3 text-[16px] hover:bg-paper-2'>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </header>
  )
}
