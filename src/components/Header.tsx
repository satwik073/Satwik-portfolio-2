import Link from 'next/link'
import { NAV, PROFILE } from '@/content/profile'
import ThemeToggle from './ThemeToggle'
import LocalTime from './LocalTime'

export default function Header() {
  return (
    <header className='fixed inset-x-0 top-0 z-50 px-3 pt-3'>
      <div className='mx-auto flex h-12 max-w-[1440px] items-center justify-between gap-4 rounded-xl border border-line bg-paper/70 pl-4 pr-1.5 backdrop-blur-xl'>
        <Link href='/' className='flex items-center gap-2.5 font-mono text-[13px]' aria-label={`${PROFILE.name} — home`}>
          <span className='grid h-6 w-6 place-items-center rounded-md bg-accent text-[11px] font-bold text-accent-ink'>SK</span>
          <span className='font-sans text-[15px] font-medium tracking-tight'>{PROFILE.name}</span>
          <span className='hidden text-ink-2 md:inline'>/ os</span>
        </Link>

        <p className='hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-2 lg:flex'>
          <span className='led scale-75' aria-hidden />
          {PROFILE.location.city} · <LocalTime />
        </p>

        <nav aria-label='Primary' className='flex items-center gap-1'>
          <ul className='hidden items-center sm:flex'>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className='rounded-lg px-3 py-1.5 font-mono text-[12px] uppercase tracking-[0.1em] text-ink-2 transition-colors hover:bg-ink hover:text-paper'>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile: native <details> menu — works with zero JavaScript */}
          <details className='group relative sm:hidden'>
            <summary className='flex h-9 cursor-pointer list-none items-center rounded-lg border border-line px-3 font-mono text-[12px] uppercase [&::-webkit-details-marker]:hidden'>
              <span className='group-open:hidden'>Menu</span>
              <span className='hidden group-open:inline'>Close</span>
            </summary>
            <ul className='absolute right-0 top-11 w-52 overflow-hidden rounded-xl border border-line bg-paper p-1 shadow-2xl'>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className='block rounded-lg px-4 py-3 font-mono text-[14px] uppercase hover:bg-paper-2'>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>

          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
