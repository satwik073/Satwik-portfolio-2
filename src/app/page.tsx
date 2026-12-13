import Link from 'next/link'
import TechIcon from '@/components/TechIcon'
import JsonLd from '@/components/JsonLd'
import Faq from '@/components/Faq'
import { ICONS } from '@/components/icons'
import { PORTRAIT_AVIF_DATA_URI } from '@/content/portrait-inline'
import ProjectCover from '@/components/ProjectCover'
import OrgMark, { WORDMARKS } from '@/components/OrgMark'
import { BIO, CHANNELS, EDUCATION, EXPERIENCE, PROFILE, PUBLICATION, SKILLS, STATS } from '@/content/profile'
import { ROLES } from '@/content/roles'
import { WIZCOMMERCE_POINT_CASES, WORK, type CaseStudy } from '@/content/work'
import { FEATURED_POSTS } from '@/content/writing'
import { faqSchema, graph, pageMetadata, publicationSchema, webPageSchema } from '@/lib/seo'

const TITLE = 'Satwik Kanhere — Software Engineer in Bengaluru, India'

export const metadata = pageMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: BIO.short,
  path: '/',
  type: 'profile',
})

export const dynamic = 'force-static'

const bySlug = (slug: string) => WORK.find((w) => w.slug === slug) as CaseStudy

/** Case studies grouped into themed rows. */
const GROUPS = [
  { icon: 'grid', title: 'Data-heavy interfaces', slugs: ['ag-grid-ssrm-500k-records', 'pim-admin-100k-skus', 'crm-kanban-board'] },
  { icon: 'bolt', title: 'Speed & migrations', slugs: ['page-load-65-percent-faster', 'php-wordpress-to-nextjs-migration', 'multi-cart-nextjs-fastapi'] },
  { icon: 'spark', title: 'Products I build', slugs: ['ai-web-studio', 'arobix-design-studio', 'flux-ai-code-ide'] },
] as const

const fmt = (d: string) => new Date(d).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })

/**
 * Product-site home: a centred headline with inline chips, a showcase window
 * of the work, a quiet logo row, a two-tone statement, then grouped case
 * studies, numbers, experience, writing, skills, education and FAQ.
 */
const MARQUEE = ['Next.js', 'React', 'TypeScript', 'FastAPI', 'Ag-Grid', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Prisma', 'MongoDB', 'Docker', 'GCP', 'Cloudflare', 'Python', 'Sentry', 'Zod'] as const

export default function Home() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: '/',
            name: TITLE,
            description: BIO.short,
            type: 'ProfilePage',
            crumbs: [{ name: 'Home', path: '/' }],
          }),
          faqSchema,
          publicationSchema
        )}
      />

      <main id='main'>
        {/* ─────────── Hero banner ─────────── */}
        <section className='shell pt-4 sm:pt-6'>
          <div className='relative isolate overflow-hidden rounded-[28px] border border-line bg-paper-2 sm:rounded-[36px]'>
            {/* backdrop: drifting aurora + dot grid fading out from the centre */}
            <div aria-hidden className='aurora'>
              <span />
              <span />
              <span />
            </div>
            <div
              aria-hidden
              className='absolute inset-0 -z-10 bg-[radial-gradient(circle,color-mix(in_srgb,var(--ink)_16%,transparent)_1px,transparent_1.4px)] [background-size:22px_22px] [mask-image:radial-gradient(70%_70%_at_60%_40%,#000_30%,transparent_80%)]'
            />

            <div className='grid items-center gap-12 px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[1.2fr_1fr] lg:gap-10 lg:px-16 lg:py-20'>
              <div>
                <div className='fade-in flex flex-wrap items-center gap-4'>
                  <picture className='block h-[76px] w-[76px] shrink-0 overflow-hidden rounded-[22px] bg-paper shadow-[0_12px_30px_-12px_rgb(16_24_40/0.45)] ring-4 ring-paper sm:h-[88px] sm:w-[88px]'>
                    <source type='image/avif' srcSet={PORTRAIT_AVIF_DATA_URI} />
                    <img src={PROFILE.photo} alt='Satwik Kanhere' width={88} height={88} decoding='sync' fetchPriority='high' className='h-full w-full object-cover' />
                  </picture>
                  <Link
                    href='/hire'
                    className='group inline-flex items-center gap-3 rounded-full border border-[#16a34a]/25 bg-[#ecfdf3] py-1.5 pl-2 pr-4 text-[13.5px] font-medium text-[#065f46] shadow-[0_6px_20px_-10px_rgb(22_163_74/0.6)] transition-colors hover:border-[#16a34a]/50'>
                    <span className='inline-flex items-center gap-1.5 rounded-full bg-[#16a34a] px-2.5 py-0.5 text-[12px] font-semibold text-white'>
                      <span className='relative flex h-1.5 w-1.5'>
                        <span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75' />
                        <span className='relative inline-flex h-1.5 w-1.5 rounded-full bg-white' />
                      </span>
                      Available
                    </span>
                    <span className='whitespace-nowrap'>
                      {PROFILE.status}
                      <span className='max-sm:hidden'> · Full-time</span>
                    </span>
                    <span className='arrow'>→</span>
                  </Link>
                </div>

                <p className='fade-in mt-9 text-[clamp(1.2rem,1.9vw,1.5rem)] font-medium tracking-[-0.03em] text-ink-2'>Hi, I&apos;m</p>
                <h1 className='hero-title fade-in mt-1'>
                  <span className='shimmer'>Satwik Kanhere</span>
                  <span className='text-accent'>.</span>
                  <span className='sr-only'> Software Engineer in Bengaluru, India.</span>
                </h1>
                <p className='fade-in mt-3 text-[clamp(1.35rem,2.4vw,2rem)] font-semibold leading-[1.2] tracking-[-0.035em]'>
                  I build <span className='serif-i text-[1.12em] font-normal'>fast,</span> data-heavy web products.
                </p>

                <p className='fade-in mt-5 max-w-[48ch] text-[clamp(1.02rem,1.3vw,1.15rem)] leading-[1.6] text-ink-2'>
                  {PROFILE.role} in {PROFILE.location.city} with {PROFILE.yearsExperience} years in production at{' '}
                  <a href={PROFILE.company.url} target='_blank' rel='noopener' className='link text-ink'>
                    {PROFILE.company.name}
                  </a>{' '}
                  — 500K-row grids, 100K-SKU catalogs, pages 65% faster. <span className='font-medium text-ink'>Looking for my next team.</span>
                </p>

                <div className='fade-in mt-8 flex flex-wrap items-center gap-2.5'>
                  <Link
                    href='/hire'
                    className='group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-[15.5px] font-semibold text-paper shadow-[0_10px_30px_-10px_rgb(16_24_40/0.6)] ring-1 ring-ink transition-transform hover:-translate-y-0.5'>
                    Hire me
                    <span className='arrow'>→</span>
                  </Link>
                  <a href={PROFILE.resumePdf} download className='pill pill-line h-12 px-5'>
                    <svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' aria-hidden>
                      <path d='M12 3v12M7 10l5 5 5-5M5 21h14' />
                    </svg>
                    Résumé (PDF)
                  </a>
                  <a href={`mailto:${PROFILE.email}`} className='pill h-12 px-5 max-sm:hidden'>
                    Email me
                  </a>
                </div>

                <div className='fade-in mt-7'>
                  <p className='text-[12.5px] font-medium text-ink-2'>Hiring for one of these roles?</p>
                  <ul className='mt-2.5 flex flex-wrap gap-1.5'>
                    {ROLES.map((r) => (
                      <li key={r.slug}>
                        <Link
                          href={`/hire/${r.slug}`}
                          className='inline-flex items-center gap-1 rounded-full border border-line bg-paper/80 px-3 py-1.5 text-[13px] text-ink transition-colors hover:border-ink'>
                          {r.title}
                          <span aria-hidden className='text-ink-2'>↗</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='fade-in mt-6 flex items-center gap-2'>
                  <ul className='ml-1 flex items-center gap-0.5' aria-label='Profiles'>
                    {CHANNELS.filter((c) => ['linkedin', 'github', 'x', 'mail'].includes(c.id)).map((c) => (
                      <li key={c.id}>
                        <a
                          href={c.href}
                          aria-label={c.label}
                          title={c.label}
                          {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener me' } : {})}
                          className='grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-paper'>
                          <svg width='18' height='18' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
                            <path d={ICONS[c.id]} />
                          </svg>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Composition: profile card with floating proof points */}
              <div className='relative lg:py-10'>
                {/* floating: PageSpeed */}
                <div aria-hidden className='absolute -right-2 -top-6 z-10 hidden rotate-[4deg] items-center gap-3 rounded-[16px] border border-line bg-paper px-3.5 py-2.5 shadow-[0_16px_32px_-18px_rgb(16_24_40/0.45)] lg:flex'>
                  <span className='relative grid h-10 w-10 place-items-center rounded-full bg-[conic-gradient(#0c9d58_100%,transparent_0)] p-[3px]'>
                    <span className='grid h-full w-full place-items-center rounded-full bg-paper text-[12px] font-bold text-[#0a7a43]'>100</span>
                  </span>
                  <span className='text-[12px] leading-tight'>
                    <span className='block font-semibold text-ink'>PageSpeed</span>
                    <span className='text-ink-2'>this very site</span>
                  </span>
                </div>

                <aside aria-label='At a glance' className='relative rounded-[26px] border border-line bg-paper/70 p-2 backdrop-blur'>
                  <div className='rounded-[20px] bg-paper p-6 shadow-[0_1px_2px_rgb(16_24_40/0.05),0_24px_48px_-28px_rgb(16_24_40/0.3)] sm:p-7'>
                    <p className='flex items-center justify-between text-[13px] text-ink-2'>
                      <span className='font-medium text-ink'>Hiring? The short version</span>
                      <span className='font-mono text-[11px] uppercase tracking-[0.12em]'>{PROFILE.location.city}, IN</span>
                    </p>
                    <dl className='mt-4 divide-y divide-line text-[14.5px]'>
                      {[
                        { k: 'Looking for', v: 'Software / Full-stack / Frontend' },
                        { k: 'Company', v: PROFILE.company.name },
                        { k: 'Experience', v: `${PROFILE.yearsExperience} years` },
                        { k: 'Focus', v: 'Grids, catalogs, performance' },
                        { k: 'Open to', v: 'On-site · Hybrid · Remote' },
                      ].map((r) => (
                        <div key={r.k} className='flex items-baseline justify-between gap-6 py-3'>
                          <dt className='text-ink-2'>{r.k}</dt>
                          <dd className='text-right font-medium text-ink'>{r.v}</dd>
                        </div>
                      ))}
                    </dl>
                    <ul className='mt-4 flex flex-wrap gap-1.5' aria-label='Core stack'>
                      {['Next.js', 'React', 'TypeScript', 'FastAPI', 'Ag-Grid'].map((t) => (
                        <li key={t} className='chip'>
                          <TechIcon name={t} />
                          {t}
                        </li>
                      ))}
                    </ul>
                    <div className='mt-5 grid grid-cols-2 gap-2'>
                      <Link href='/hire' className='pill pill-solid h-10 text-[14px]'>
                        Hire me
                      </Link>
                      <Link href='/resume' className='pill h-10 text-[14px]'>
                        View résumé
                      </Link>
                    </div>
                  </div>
                </aside>

                {/* floating: code */}
                <div aria-hidden className='absolute -bottom-16 -left-10 z-10 hidden -rotate-[3deg] overflow-hidden rounded-[14px] border border-[#30363d] bg-[#0d1117] font-mono text-[11px] leading-[1.7] shadow-[0_20px_40px_-20px_rgb(1_4_9/0.7)] lg:block'>
                  <div className='flex items-center gap-1.5 border-b border-[#21262d] bg-[#161b22] px-3 py-1.5'>
                    <span className='h-2 w-2 rounded-full bg-[#ff5f57]' />
                    <span className='h-2 w-2 rounded-full bg-[#febc2e]' />
                    <span className='h-2 w-2 rounded-full bg-[#28c840]' />
                    <span className='ml-2 text-[10px] text-[#9ea7b3]'>grid.tsx</span>
                  </div>
                  <div className='px-3.5 py-2.5'>
                    <p>
                      <span className='text-[#ff7b72]'>const</span> <span className='text-[#e6edf3]'>grid = </span>
                      <span className='text-[#d2a8ff]'>useServerSide</span>
                      <span className='text-[#e6edf3]'>({'{'}</span>
                    </p>
                    <p className='pl-4'>
                      <span className='text-[#79c0ff]'>rows</span>
                      <span className='text-[#e6edf3]'>: </span>
                      <span className='text-[#79c0ff]'>500_000</span>
                      <span className='text-[#e6edf3]'>,</span>
                    </p>
                    <p className='pl-4'>
                      <span className='text-[#79c0ff]'>blockSize</span>
                      <span className='text-[#e6edf3]'>: </span>
                      <span className='text-[#79c0ff]'>100</span>
                      <span className='text-[#e6edf3]'>,</span>
                    </p>
                    <p className='text-[#e6edf3]'>{'})'}</p>
                  </div>
                </div>

                {/* floating: metric */}
                <div aria-hidden className='absolute -bottom-10 right-6 z-10 hidden rounded-[16px] border border-line bg-paper px-4 py-3 shadow-[0_16px_32px_-18px_rgb(16_24_40/0.45)] lg:block'>
                  <p className='text-[11px] text-ink-2'>Page load</p>
                  <p className='mt-0.5 flex items-end gap-2'>
                    <span className='text-[22px] font-semibold leading-none tracking-[-0.04em] text-ink'>−65%</span>
                    <span className='flex h-6 items-end gap-[3px]'>
                      {[100, 92, 80, 58, 40, 34].map((h, i) => (
                        <span key={i} className={`w-[5px] rounded-t-[2px] ${i < 3 ? 'bg-ink/20' : 'bg-[#16a34a]'}`} style={{ height: `${h}%` }} />
                      ))}
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* logo row */}
        <section aria-label='Experience at a glance' className='shell'>
          <div className='flex flex-col items-start gap-5 border-b border-line py-8 sm:flex-row sm:items-center sm:justify-between'>
            <p className='text-[13px] text-ink-2'>Worked, studied and published with</p>
            <ul className='flex flex-wrap items-center gap-x-10 gap-y-5'>
              {WORDMARKS.map((l) => (
                <li key={l.name}>
                  <img
                    src={l.src}
                    alt={l.name}
                    width={Math.round((l.w / l.h) * l.height)}
                    height={l.height}
                    loading='lazy'
                    decoding='async'
                    style={{ height: l.height }}
                    className='-my-3 w-auto opacity-80 grayscale transition-[filter,opacity] duration-300 hover:opacity-100 hover:grayscale-0'
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ─────────── Tech marquee ─────────── */}
        <section aria-label='Tech I work with' className='pt-10'>
          <div className='marquee overflow-hidden py-2'>
            <ul className='marquee-track gap-3'>
              {[...MARQUEE, ...MARQUEE].map((t, i) => (
                <li
                  key={i}
                  aria-hidden={i >= MARQUEE.length || undefined}
                  className='flex items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-paper px-4 py-2.5 text-[14.5px] font-medium text-ink shadow-[0_1px_2px_rgb(16_24_40/0.04)]'>
                  <TechIcon name={t} size={20} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ─────────── Numbers: dark bento ─────────── */}
        <section aria-label='Key numbers' className='shell pt-16'>
          <div className='bento-dark relative overflow-hidden rounded-[32px] p-3 sm:p-4'>
            <div aria-hidden className='bento-grid absolute inset-0 [mask-image:radial-gradient(80%_80%_at_50%_40%,#000,transparent)]' />
            <dl className='relative grid grid-cols-2 gap-3 lg:grid-cols-4 lg:grid-rows-2'>
              {STATS.map((s, i) => (
                <div
                  key={s.label}
                  className={`glow flex flex-col-reverse justify-end gap-3 rounded-[22px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-7 ${
                    i === 0 ? 'col-span-2 lg:row-span-2 lg:justify-between lg:p-10' : ''
                  } ${i === 3 ? 'col-span-2 lg:col-span-1' : ''}`}>
                  <dt className='text-[14px] leading-snug text-white/70'>{s.label}</dt>
                  <dd
                    className={`num font-semibold leading-none tracking-[-0.05em] ${
                      i === 0 ? 'text-[clamp(4rem,10vw,8rem)]' : 'text-[clamp(2.25rem,4.5vw,3.5rem)]'
                    } bg-gradient-to-br from-white to-white/60 bg-clip-text text-transparent`}>
                    {s.value}
                  </dd>
                </div>
              ))}
              <div className='glow col-span-2 flex items-center justify-between gap-4 rounded-[22px] border border-white/10 bg-white/[0.04] p-6 sm:p-7 lg:col-span-1'>
                <p className='text-[14px] leading-snug text-white/70'>
                  <span className='mb-2 flex items-center gap-2 font-medium text-white'>
                    <span className='pulse-dot' aria-hidden /> Shipping now
                  </span>
                  PIM · CRM · AI Web Studio
                </p>
                <OrgMark org='WizCommerce' size={44} />
              </div>
            </dl>
          </div>
        </section>

        {/* ─────────── Statement ─────────── */}
        <section className='shell pt-28 sm:pt-36'>
          <p className='statement max-w-[26ch]'>I like the hard part of the frontend.</p>
          <p className='statement-mute mt-6 max-w-[36ch]'>
            Grids with half a million rows, catalogs with a hundred thousand products, pages that have to load in a blink. Here&apos;s some of what I&apos;ve built.
          </p>
        </section>

        {/* ─────────── Grouped work ─────────── */}
        <section id='work' aria-label='Selected work' className='shell scroll-mt-20'>
          {GROUPS.map((g) => (
            <div key={g.title} className='pt-20 sm:pt-24'>
              <div className='mb-7 flex items-end justify-between gap-4'>
                <h2 className='flex items-center gap-3 text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-[-0.04em]'>
                  <GroupIcon name={g.icon} />
                  {g.title}
                </h2>
                <Link href='/work' className='hidden text-[14px] font-medium text-ink-2 hover:text-ink sm:block'>
                  All work →
                </Link>
              </div>
              <div className='grid gap-x-5 gap-y-10 md:grid-cols-2 lg:grid-cols-3'>
                {g.slugs.map((s) => (
                  <ProjectCover key={s} w={bySlug(s)} />
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* ─────────── Experience ─────────── */}
        <Section id='experience' title='Experience' lede='Where I’ve shipped production software.'>
          <ol className='divide-y divide-line border-y border-line'>
            {EXPERIENCE.map((e) => (
              <li key={e.company} className='py-8 sm:py-10'>
                <article className='grid gap-6 md:grid-cols-[220px_1fr]'>
                  <div className='flex gap-3 md:block'>
                    <OrgMark org={e.company} size={48} />
                    <div className='md:mt-4'>
                      <h3 className='text-[17px] font-semibold tracking-[-0.02em]'>{e.company}</h3>
                      <p className='mt-0.5 text-[13.5px] text-ink-2'>{e.dates}</p>
                    </div>
                  </div>
                  <div>
                    <p className='text-[15.5px] font-medium'>
                      {e.role} <span className='font-normal text-ink-2'>· {e.location}</span>
                    </p>
                    {e.note && <p className='mt-1 text-[13px] text-ink-2'>{e.note}</p>}
                    <ul className='mt-5 space-y-3'>
                      {e.points.map((p, i) => {
                        const slug = e.company === 'WizCommerce' ? WIZCOMMERCE_POINT_CASES[i] : undefined
                        const cs = slug ? WORK.find((w) => w.slug === slug) : undefined
                        return (
                          <li key={p} className='flex gap-3 text-[15px] leading-[1.65] text-ink-2'>
                            <span className='mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/25' aria-hidden />
                            <span>
                              {p}
                              {cs && (
                                <>
                                  {' '}
                                  <Link href={`/work/${cs.slug}`} className='link font-medium text-ink'>
                                    {cs.title} case study →
                                  </Link>
                                </>
                              )}
                            </span>
                          </li>
                        )
                      })}
                    </ul>
                    <ul className='mt-5 flex flex-wrap gap-1.5' aria-label='Stack'>
                      {e.stack.map((s) => (
                        <li key={s} className='chip'>
                          <TechIcon name={s} />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </Section>

        {/* ─────────── Writing ─────────── */}
        <Section
          id='writing'
          title='Engineering notes'
          lede='Long-form write-ups of problems I’ve solved in production.'
          aside={
            <Link href='/writing' className='pill pill-line hidden sm:inline-flex'>
              All articles →
            </Link>
          }>
          <ul className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {FEATURED_POSTS.map((post) => (
              <li key={post.slug}>
                <Link href={`/writing/${post.slug}`} className='card glow group flex h-full flex-col p-6'>
                  <span className='flex items-start justify-between gap-3'>
                    <span className='flex flex-wrap gap-1.5'>
                      {post.tags.slice(0, 2).map((t) => (
                        <span key={t} className='chip'>
                          <TechIcon name={t} />
                          {t}
                        </span>
                      ))}
                    </span>
                    <span className='grid h-11 w-11 shrink-0 place-items-center rounded-[12px] bg-paper-2 ring-1 ring-line'>
                      <TechIcon name={post.tags[0]} size={22} />
                    </span>
                  </span>
                  <span className='mt-5 block text-[17px] font-semibold leading-[1.3] tracking-[-0.025em] text-ink'>{post.title}</span>
                  <span className='mt-2 line-clamp-3 block text-[14px] leading-[1.6] text-ink-2'>{post.description}</span>
                  <span className='mt-auto flex items-center justify-between pt-6 text-[13px] text-ink-2'>
                    <time dateTime={post.published}>{fmt(post.published)}</time>
                    <span className='arrow text-ink'>→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        {/* ─────────── Skills ─────────── */}
        <Section id='skills' title='Skills' lede='The tools I reach for, day to day.'>
          <dl className='divide-y divide-line border-y border-line'>
            {SKILLS.map((g) => (
              <div key={g.group} className='grid gap-3 py-5 sm:grid-cols-[220px_1fr] sm:items-center'>
                <dt className='text-[15px] font-medium'>{g.group}</dt>
                <dd>
                  <ul className='flex flex-wrap gap-1.5'>
                    {g.items.map((it) => (
                      <li key={it} className='inline-flex items-center gap-2 rounded-full border border-line bg-paper py-1.5 pl-2.5 pr-3.5 text-[13.5px] text-ink'>
                        <TechIcon name={it} size={16} />
                        {it}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* ─────────── Education ─────────── */}
        <Section id='education' title='Education & research'>
          <div className='grid gap-4 lg:grid-cols-2'>
            <article className='rounded-[24px] bg-paper-2 p-7 sm:p-9'>
              <p className='flex items-center justify-between text-[13px] text-ink-2'>
                <span>{EDUCATION.dates}</span>
                <OrgMark org='Chitkara' size={40} />
              </p>
              <h3 className='h-sub mt-8'>{EDUCATION.degree}</h3>
              <p className='mt-2 text-[14.5px] text-ink-2'>
                {EDUCATION.school}, {EDUCATION.location}
              </p>
              <p className='mt-6 inline-flex rounded-full bg-paper px-3 py-1 text-[13px] font-medium'>{EDUCATION.grade}</p>
            </article>
            <a href={PUBLICATION.url} target='_blank' rel='noopener' className='group rounded-[24px] bg-paper-2 p-7 transition-colors sm:p-9'>
              <article>
                <p className='flex items-center justify-between text-[13px] text-ink-2'>
                  <span>Publication · {PUBLICATION.year}</span>
                  <span className='flex items-center gap-3'>
                    <span className='inline-flex h-10 items-center rounded-[12px] bg-white px-3 ring-1 ring-black/[0.07]'>
                      <img src='/logos/springer.svg' alt='Springer' width={83} height={22} loading='lazy' decoding='async' className='h-[22px] w-auto' />
                    </span>
                    <span className='arrow text-ink'>↗</span>
                  </span>
                </p>
                <h3 className='h-sub mt-8'>{PUBLICATION.title}</h3>
                <p className='mt-2 text-[14.5px] text-ink-2'>{PUBLICATION.venue}</p>
              </article>
            </a>
          </div>
        </Section>

        {/* ─────────── FAQ ─────────── */}
        <Section id='faq' title='Frequently asked'>
          <Faq />
        </Section>
      </main>
    </>
  )
}

function Section({ id, title, lede, aside, children }: { id: string; title: string; lede?: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className='shell scroll-mt-20 pt-28 sm:pt-36'>
      <div className='mb-10 flex items-end justify-between gap-6'>
        <div>
          <h2 id={`${id}-h`} className='h-section'>
            {title}
          </h2>
          {lede && <p className='mt-3 text-[16px] text-ink-2'>{lede}</p>}
        </div>
        {aside}
      </div>
      {children}
    </section>
  )
}

function GroupIcon({ name }: { name: 'grid' | 'bolt' | 'spark' }) {
  return (
    <svg aria-hidden width='26' height='26' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
      {name === 'grid' && (
        <>
          <rect x='3.5' y='3.5' width='17' height='17' rx='3' />
          <path d='M3.5 9.5h17M9.5 3.5v17' />
        </>
      )}
      {name === 'bolt' && <path d='M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z' />}
      {name === 'spark' && <path d='M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18' />}
    </svg>
  )
}
