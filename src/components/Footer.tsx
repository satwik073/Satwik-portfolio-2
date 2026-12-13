import Image from 'next/image'
import Link from 'next/link'
import { CHANNELS, EDUCATION, EXPERIENCE, NAV, PROFILE } from '@/content/profile'
import { ICONS } from './icons'
import { WORK } from '@/content/work'
import BackToTop from './BackToTop'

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
    links: [{ label: 'Home', href: '/' }, ...NAV],
  },
]

/**
 * Footer in an editorial, product-site style: a centred hiring call-to-action,
 * a profile block, quiet link columns, socials, and a misty landscape with an
 * oversized wordmark rising out of it.
 */
export default function Footer() {
  return (
    <footer className='relative overflow-hidden bg-paper'>
      {/* Call to action */}
      <div className='shell py-24 sm:py-32'>
        <div className='rounded-[32px] bg-paper-2 px-6 py-16 text-center sm:px-12 sm:py-20'>
          <p className='inline-flex items-center gap-2 rounded-full bg-paper px-3.5 py-1 text-[13px] font-medium'>
            <span className='pulse-dot' aria-hidden /> {PROFILE.status}
          </p>
          <h2 className='mx-auto mt-6 max-w-[18ch] text-balance text-[clamp(2.1rem,4.4vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.045em]'>
            Hiring a software engineer? Let&apos;s talk.
          </h2>
          <p className='mx-auto mt-5 max-w-xl text-[17px] leading-[1.6] text-ink-2'>
            Based in {PROFILE.location.city}. Open to on-site, hybrid or remote roles building production web applications.
          </p>
          <div className='mt-9 flex flex-wrap justify-center gap-2.5'>
            <Link href='/hire' className='pill pill-solid'>
              Hire me
            </Link>
            <a href={PROFILE.resumePdf} className='pill bg-paper' download>
              Download résumé
            </a>
          </div>
        </div>
      </div>

      <div className='relative isolate border-t border-line'>

      {/* Columns */}
      <div className='shell relative z-10 grid gap-14 pb-16 pt-16 lg:grid-cols-12'>
        <div className='lg:col-span-4'>
          <p className='flex items-center gap-2.5 text-[18px] font-semibold tracking-[-0.03em]'>
            <span aria-hidden className='inline-flex h-8 w-8 items-center justify-center rounded-[9px] bg-ink text-[12px] font-bold text-paper'>SK</span>
            {PROFILE.name}
          </p>
          <p className='mt-4 max-w-[34ch] text-[14px] leading-[22px] text-ink-2'>
            Satwik Kanhere (also spelled Satvik) — software engineer building fast, data-heavy web products with{' '}
            {PROFILE.headline}.
          </p>

          <p className='mt-10 text-[15px] font-semibold'>Talk with Satwik</p>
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
              <h2 className='text-[14px] font-semibold text-ink'>{col.title}</h2>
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
            {CHANNELS.map((s) => (
              <li key={s.id}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener me' } : {})}
                  className='block text-ink transition-opacity duration-300 hover:opacity-60'>
                  <svg width='20' height='20' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
                    <path d={ICONS[s.id]} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

        {/* Legal row sits on the haze, before the grass, so it stays readable */}
        <div className='shell relative z-10 flex items-center justify-between border-t border-ink/10 py-6 text-[13px] text-ink-2'>
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location.city}, India
            <span className='max-sm:hidden'>
              {' · '}Photo:{' '}
              <a href='https://unsplash.com/photos/view-of-mountain-PdGBci-4jR8' target='_blank' rel='noopener' className='link hover:text-ink'>
                Alessio Soggetti / Unsplash
              </a>
            </span>
          </p>
          <BackToTop />
        </div>

        {/* Oversized wordmark: fitted edge-to-edge, fading into the meadow and bleeding off the bottom */}
        <div aria-hidden className='relative h-[30vw] max-h-[400px] min-h-[170px] overflow-hidden'>
          {/* Mountain ridges photo (Alessio Soggetti, Unsplash License), fading up into the page */}
          <Image
            src='/images/footer-mountains.jpg'
            alt=''
            fill
            sizes='100vw'
            className='object-cover object-[center_62%] [filter:var(--photo-filter)] dark:opacity-60'
          />
          <div className='absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(to_bottom,var(--paper),transparent)]' />
          <svg viewBox='0 0 1000 150' preserveAspectRatio='xMidYMin meet' className='absolute inset-x-0 bottom-[-3%] mx-auto w-[96%] select-none'>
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
