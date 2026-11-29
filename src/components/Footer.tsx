import Image from 'next/image'
import Link from 'next/link'
import { EDUCATION, EXPERIENCE, LINKS, PROFILE } from '@/content/profile'
import { WORK } from '@/content/work'
import BackToTop from './BackToTop'

const ICONS = {
  linkedin:
    'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zm7 0h3.8v1.5h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.91h-4z',
  github:
    'M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z',
  x: 'M17.5 3h3.2l-7 8 8.3 10h-6.5l-5.1-6.2L4.6 21H1.4l7.5-8.6L1 3h6.6l4.6 5.7zm-1.1 16.2h1.8L6.8 4.7H4.9z',
  mail: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.3 7H19.7zM4 8.6V17h16V8.6l-8 5.4z',
} as const

const SOCIAL = [
  { label: 'LinkedIn', href: LINKS.linkedin, icon: ICONS.linkedin },
  { label: 'GitHub', href: LINKS.github, icon: ICONS.github },
  { label: 'X', href: LINKS.x, icon: ICONS.x },
  { label: 'Email', href: `mailto:${PROFILE.email}`, icon: ICONS.mail },
]

const COLUMNS = [
  {
    title: 'Case studies',
    links: WORK.slice(0, 6).map((w) => ({ label: w.title, href: `/work/${w.slug}` })),
  },
  {
    title: 'Experience',
    links: [
      ...EXPERIENCE.map((e) => ({ label: e.company, href: '/about' })),
      { label: EDUCATION.short, href: '/about' },
      { label: 'Springer publication', href: '/#education' },
    ],
  },
  {
    title: 'Navigate',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Work', href: '/work' },
      { label: 'About', href: '/about' },
      { label: 'Résumé', href: '/resume' },
      { label: 'Contact', href: '/contact' },
    ],
  },
]

/**
 * Footer in an editorial, product-site style: a centred hiring call-to-action,
 * a profile block, quiet link columns, socials, and a misty landscape with an
 * oversized wordmark rising out of it.
 */
export default function Footer() {
  return (
    <footer className='relative mt-32 overflow-hidden border-t border-line bg-paper'>
      {/* Call to action */}
      <div className='wrap flex flex-col items-center py-24 text-center'>
        <h2 className='font-serif text-[clamp(2.2rem,4vw,3.25rem)] leading-[1.15]'>
          Open to Software Engineer roles
        </h2>
        <p className='mt-4 max-w-xl text-[18px] leading-[26px] text-ink-2'>
          Based in {PROFILE.location.city}. Available for on-site, hybrid or remote positions building production web
          applications.
        </p>
        <div className='mt-9 flex flex-wrap justify-center gap-3'>
          <Link href='/contact' className='btn btn-solid'>
            Contact me
          </Link>
          <a href={PROFILE.resumePdf} className='btn' download>
            Download résumé
          </a>
        </div>
      </div>

      <div className='relative isolate border-t border-line'>
        {/* Landscape photo rising out of the cream page (Unsplash, free licence) */}
        <div aria-hidden className='pointer-events-none absolute inset-x-0 bottom-0 top-[30%] -z-10'>
          <Image
            src='/images/footer-landscape.jpg'
            alt='Green grassland and hills under a hazy sky'
            fill
            sizes='100vw'
            className='object-cover object-[center_68%] [filter:var(--photo-filter)] dark:opacity-35'
          />
          <div className='absolute inset-0 bg-[linear-gradient(to_bottom,var(--paper)_0%,color-mix(in_srgb,var(--paper)_75%,transparent)_30%,color-mix(in_srgb,var(--paper)_20%,transparent)_62%,transparent_85%)]' />
        </div>

      {/* Columns */}
      <div className='wrap relative z-10 grid gap-14 pb-16 pt-16 lg:grid-cols-12'>
        <div className='lg:col-span-4'>
          <p className='font-serif text-[26px] leading-none'>{PROFILE.name}</p>
          <p className='mt-4 max-w-[34ch] text-[14px] leading-[22px] text-ink-2'>
            Satwik Kanhere (also spelled Satvik) — software engineer building fast, data-heavy web products with{' '}
            {PROFILE.headline}.
          </p>

          <p className='mt-10 text-[18px]'>Talk with Satwik</p>
          <div className='mt-4 flex items-center gap-3'>
            <div className='relative h-10 w-10 overflow-hidden rounded-full'>
              <Image src={PROFILE.photo} alt='Satwik Kanhere, software engineer' fill sizes='40px' className='object-cover' />
            </div>
            <div className='leading-tight'>
              <a href={`mailto:${PROFILE.email}`} className='link text-[15px]'>
                {PROFILE.name}
              </a>
              <p className='mt-1 text-[12px] text-ink-2'>
                {PROFILE.jobTitle} · {PROFILE.company.name}
              </p>
            </div>
          </div>

          <p className='mt-10 text-[14px] text-ink-2'>
            <a href={`mailto:${PROFILE.email}`} className='link hover:text-ink'>
              {PROFILE.email}
            </a>
            <span className='mx-2 opacity-50'>|</span>
            <a href={PROFILE.phoneHref} className='link hover:text-ink'>
              {PROFILE.phone}
            </a>
          </p>
        </div>

        <nav aria-label='Footer' className='grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8'>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className='text-[15px] text-ink'>{col.title}</h2>
              <ul className='mt-5 space-y-3.5'>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className='text-[14px] tracking-[0.01em] text-ink-2 transition-colors duration-300 hover:text-ink'>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <ul className='col-span-full mt-2 flex items-center gap-5' aria-label='Social profiles'>
            {SOCIAL.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener me' } : {})}
                  className='block text-ink transition-opacity duration-300 hover:opacity-60'>
                  <svg width='20' height='20' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
                    <path d={s.icon} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

        {/* Legal row sits on the haze, before the grass, so it stays readable */}
        <div className='wrap relative z-10 flex items-center justify-between border-t border-ink/10 py-6 text-[13px] text-ink-2'>
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location.city}, India
          </p>
          <BackToTop />
        </div>

        {/* Oversized wordmark: fitted edge-to-edge, fading into the meadow and bleeding off the bottom */}
        <div aria-hidden className='relative h-[22vw] max-h-[300px] min-h-[120px] overflow-hidden'>
          <svg viewBox='0 0 1000 150' preserveAspectRatio='xMidYMin meet' className='absolute inset-x-0 top-[6%] mx-auto w-[96%] select-none'>
            <defs>
              <linearGradient id='wordmark-fade' x1='0' y1='0' x2='0' y2='1'>
                <stop offset='0' stopColor='#ffffff' stopOpacity='0.82' />
                <stop offset='1' stopColor='#ffffff' stopOpacity='0.12' />
              </linearGradient>
            </defs>
            <text
              x='500'
              y='128'
              textAnchor='middle'
              textLength='980'
              lengthAdjust='spacing'
              fill='url(#wordmark-fade)'
              style={{ fontFamily: 'var(--font-geist), system-ui, sans-serif', fontSize: 150, fontWeight: 600 }}>
              Satwik Kanhere
            </text>
          </svg>
        </div>
      </div>
    </footer>
  )
}
