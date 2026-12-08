import Link from 'next/link'
import { NAV, PROFILE } from '@/content/profile'
import ThemePicker from './ThemePicker'
import A11yMenu from './A11yMenu'

const LINKS = NAV.filter((n) => n.href !== '/contact')

export default function Header() {
  return (
    <header className='fixed inset-x-0 top-0 z-50 bg-paper/85 backdrop-blur-xl'>
      <div className='wrap grid h-[72px] grid-cols-[1fr_auto] items-center gap-6 sm:grid-cols-[1fr_auto_1fr]'>
        <Link href='/' className='justify-self-start whitespace-nowrap font-serif text-[20px] leading-none lg:text-[22px]' aria-label={`${PROFILE.name} — home`}>
          {PROFILE.name}
        </Link>

        <nav aria-label='Primary' className='hidden sm:block'>
          <ul className='flex items-center gap-4 text-[14px] font-normal lg:gap-8 lg:text-[15px]'>
            {LINKS.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className='text-ink/80 transition-colors duration-300 hover:text-ink'>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className='flex items-center justify-self-end gap-2'>
          <A11yMenu />
          <ThemePicker />
          <Link href='/hire' className='btn btn-solid hidden h-10 whitespace-nowrap px-4 text-[14px] sm:inline-flex lg:px-5'>
            Hire me
          </Link>

          {/* Mobile: native <details> menu — works with zero JavaScript */}
          <details className='group relative sm:hidden'>
            <summary className='flex h-9 cursor-pointer list-none items-center rounded-[4px] border border-line px-4 text-[14px] [&::-webkit-details-marker]:hidden'>
              <span className='group-open:hidden'>Menu</span>
              <span className='hidden group-open:inline'>Close</span>
            </summary>
            <ul className='absolute right-0 top-12 w-56 overflow-hidden rounded-[6px] border border-line bg-paper p-2 shadow-xl'>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className='block rounded-[4px] px-4 py-3 text-[16px] hover:bg-paper-2'>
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
