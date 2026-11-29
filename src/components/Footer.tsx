import Link from 'next/link'
import { NAV, PROFILE, SOCIALS } from '@/content/profile'
import { WORK } from '@/content/work'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className='mt-32 bg-ink text-paper'>
      <div className='wrap pb-10 pt-20 sm:pt-28'>
        <p className='label !text-paper/60'>Have a role or a project in mind?</p>
        <a href={`mailto:${PROFILE.email}`} className='group mt-6 block'>
          <span className='h-section block'>
            Let’s <span className='serif-i'>talk</span>{' '}
            <span className='arrow text-accent'>↗</span>
          </span>
          <span className='mt-4 block text-[clamp(1rem,2.4vw,1.75rem)] tracking-tight text-paper/70 transition-colors group-hover:text-accent'>
            {PROFILE.email}
          </span>
        </a>

        <div className='mt-20 grid gap-10 border-t border-paper/15 pt-10 sm:grid-cols-2 lg:grid-cols-4'>
          <div>
            <p className='label !text-paper/50'>Based in</p>
            <p className='mt-3 text-[15px] leading-relaxed'>
              {PROFILE.location.city} ({PROFILE.location.altCity}),
              <br />
              {PROFILE.location.region}, {PROFILE.location.country}
              <br />
              <span className='text-paper/60'>{PROFILE.status} · on-site, hybrid or remote</span>
            </p>
          </div>

          <nav aria-label='Footer'>
            <p className='label !text-paper/50'>Site</p>
            <ul className='mt-3 space-y-1.5 text-[15px]'>
              <li>
                <Link href='/' className='link'>
                  Home
                </Link>
              </li>
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className='link'>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className='label !text-paper/50'>Case studies</p>
            <ul className='mt-3 space-y-1.5 text-[15px]'>
              {WORK.slice(0, 6).map((w) => (
                <li key={w.slug}>
                  <Link href={`/work/${w.slug}`} className='link'>
                    {w.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className='label !text-paper/50'>Elsewhere</p>
            <ul className='mt-3 space-y-1.5 text-[15px]'>
              {SOCIALS.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target='_blank' rel='noopener me' className='link'>
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={PROFILE.resumePdf} className='link'>
                  Résumé (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className='mt-16 flex flex-col justify-between gap-3 text-[13px] text-paper/50 sm:flex-row'>
          <p>
            © {year} {PROFILE.name}. Software Engineer, Bengaluru.
          </p>
          <p>Designed &amp; built by Satwik with Next.js.</p>
        </div>
      </div>

      {/* Oversized wordmark bleeding off the bottom edge */}
      <div aria-hidden className='overflow-hidden'>
        <p className='display wrap translate-y-[18%] select-none whitespace-nowrap text-paper/[0.07]'>Satwik Kanhere</p>
      </div>
    </footer>
  )
}
