import Link from 'next/link'
import { NAV, PROFILE, SOCIALS } from '@/content/profile'
import { WORK } from '@/content/work'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className='mt-32 border-t border-line bg-paper-2 text-ink'>
      <div className='wrap pb-28 pt-20 sm:pt-28'>
        <p className='font-mono text-[13px] text-ink-2'>
          <span className='text-accent'>~/</span>contact <span>$</span> hire satwik --role=&quot;your-team&quot;
        </p>
        <a href={`mailto:${PROFILE.email}`} className='group mt-6 inline-block' data-magnetic>
          <span className='h-section block'>
            Let’s <span className='serif-i'>build</span>{' '}
            <span className='arrow text-accent'>↗</span>
          </span>
          <span className='mt-4 block text-[clamp(1rem,2.4vw,1.75rem)] tracking-tight text-ink-2 transition-colors group-hover:text-accent'>
            {PROFILE.email}
          </span>
        </a>

        <div className='mt-20 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4'>
          <div>
            <p className='label !text-ink-2'>Based in</p>
            <p className='mt-3 text-[15px] leading-relaxed'>
              {PROFILE.location.city} ({PROFILE.location.altCity}),
              <br />
              {PROFILE.location.region}, {PROFILE.location.country}
              <br />
              <span className='text-ink-2'>{PROFILE.status} · on-site, hybrid or remote</span>
            </p>
          </div>

          <nav aria-label='Footer'>
            <p className='label !text-ink-2'>Site</p>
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
            <p className='label !text-ink-2'>Case studies</p>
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
            <p className='label !text-ink-2'>Elsewhere</p>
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

        <div className='mt-16 flex flex-col justify-between gap-3 text-[13px] text-ink-2 sm:flex-row'>
          <p>
            © {year} {PROFILE.name}. Software Engineer, Bengaluru.
          </p>
          <p>Designed &amp; built by Satwik with Next.js.</p>
        </div>
      </div>

      {/* Oversized wordmark bleeding off the bottom edge */}
      <div aria-hidden className='overflow-hidden'>
        <p className='display wrap translate-y-[18%] select-none whitespace-nowrap text-ink-2[0.07]'>Satwik Kanhere</p>
      </div>
    </footer>
  )
}
