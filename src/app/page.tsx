import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Faq from '@/components/Faq'
import { ICONS } from '@/components/icons'
import { PORTRAIT_AVIF_DATA_URI } from '@/content/portrait-inline'
import ProjectCover from '@/components/ProjectCover'
import { BIO, CHANNELS, EDUCATION, EXPERIENCE, PROFILE, PUBLICATION, SKILLS, STATS } from '@/content/profile'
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
        {/* ─────────── Hero: personal intro ─────────── */}
        <section className='shell grid items-center gap-12 pb-20 pt-12 sm:pt-20 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:pb-24 lg:pt-24'>
          <div>
            <div className='fade-in flex flex-wrap items-center gap-4'>
              <picture className='block h-[84px] w-[84px] shrink-0 overflow-hidden rounded-[24px] bg-paper-2 shadow-[0_10px_30px_-12px_rgb(16_24_40/0.35)] ring-1 ring-black/5 sm:h-24 sm:w-24'>
                <source type='image/avif' srcSet={PORTRAIT_AVIF_DATA_URI} />
                <img src={PROFILE.photo} alt='Satwik Kanhere' width={96} height={96} decoding='sync' fetchPriority='high' className='h-full w-full object-cover' />
              </picture>
              <Link
                href='/hire'
                className='group inline-flex items-center gap-2 rounded-full bg-paper-2 px-3.5 py-1.5 text-[13px] font-medium text-ink transition-colors hover:bg-[color-mix(in_srgb,var(--paper-2)_85%,var(--ink))]'>
                <span className='pulse-dot' aria-hidden />
                {PROFILE.status}
                <span className='arrow text-ink-2'>→</span>
              </Link>
            </div>

            <p className='fade-in mt-9 text-[clamp(1.25rem,2vw,1.6rem)] font-medium tracking-[-0.03em] text-ink-2'>Hi, I&apos;m</p>
            <h1 className='hero-title fade-in mt-1'>
              Satwik Kanhere<span className='text-ink-2'>.</span>
              <span className='sr-only'> Software Engineer in Bengaluru, India.</span>
            </h1>

            <p className='fade-in mt-6 max-w-[40ch] text-[clamp(1.15rem,1.6vw,1.35rem)] leading-[1.55] tracking-[-0.015em] text-ink-2'>
              A <span className='text-ink'>software engineer</span> in {PROFILE.location.city} who builds fast, data-heavy web products. Right now I&apos;m at{' '}
              <a href={PROFILE.company.url} target='_blank' rel='noopener' className='link text-ink'>
                {PROFILE.company.name}
              </a>
              , shipping 500K-row grids, 100K-SKU catalogs and pages that load 65% faster.
            </p>

            <div className='fade-in mt-9 flex flex-wrap items-center gap-2.5'>
              <Link href='/hire' className='pill pill-solid'>
                Hire me
              </Link>
              <Link href='/work' className='pill group'>
                See my work <span className='arrow'>→</span>
              </Link>
              <ul className='ml-1 flex items-center gap-1' aria-label='Profiles'>
                {CHANNELS.filter((c) => ['linkedin', 'github', 'x', 'mail'].includes(c.id)).map((c) => (
                  <li key={c.id}>
                    <a
                      href={c.href}
                      aria-label={c.label}
                      title={c.label}
                      {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener me' } : {})}
                      className='grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-paper-2'>
                      <svg width='18' height='18' viewBox='0 0 24 24' fill='currentColor' aria-hidden>
                        <path d={ICONS[c.id]} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Profile card */}
          <aside aria-label='At a glance' className='rounded-[28px] bg-paper-2 p-2'>
            <div className='rounded-[22px] bg-paper p-6 shadow-[0_1px_2px_rgb(16_24_40/0.05),0_24px_48px_-28px_rgb(16_24_40/0.3)] sm:p-7'>
              <p className='flex items-center justify-between text-[13px] text-ink-2'>
                <span>At a glance</span>
                <span className='font-mono text-[11px] uppercase tracking-[0.12em]'>{PROFILE.location.city}, IN</span>
              </p>
              <dl className='mt-5 divide-y divide-line text-[14.5px]'>
                {[
                  { k: 'Role', v: `${PROFILE.role}` },
                  { k: 'Company', v: PROFILE.company.name },
                  { k: 'Experience', v: `${PROFILE.yearsExperience} years` },
                  { k: 'Focus', v: 'Data grids, catalogs, performance' },
                  { k: 'Open to', v: 'On-site · Hybrid · Remote' },
                ].map((r) => (
                  <div key={r.k} className='flex items-baseline justify-between gap-6 py-3'>
                    <dt className='text-ink-2'>{r.k}</dt>
                    <dd className='text-right font-medium text-ink'>{r.v}</dd>
                  </div>
                ))}
              </dl>
              <ul className='mt-5 flex flex-wrap gap-1.5' aria-label='Core stack'>
                {['Next.js', 'React', 'TypeScript', 'FastAPI', 'Ag-Grid'].map((t) => (
                  <li key={t} className='chip'>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>

        {/* logo row */}
        <section aria-label='Experience at a glance' className='shell'>
          <div className='flex flex-col items-start gap-5 border-y border-line py-8 sm:flex-row sm:items-center sm:justify-between'>
            <p className='text-[13px] text-ink-2'>Worked, studied and published with</p>
            <ul className='flex flex-wrap items-center gap-x-10 gap-y-3 text-ink-2'>
              <li className='text-[20px] font-bold tracking-[-0.04em]'>WizCommerce</li>
              <li className='text-[20px] font-semibold italic tracking-[-0.02em]'>Infosys</li>
              <li className='serif-i text-[22px]'>Springer</li>
              <li className='text-[17px] font-medium uppercase tracking-[0.08em]'>Chitkara</li>
            </ul>
          </div>
        </section>

        {/* ─────────── Numbers ─────────── */}
        <section aria-label='Key numbers' className='shell pt-10'>
          <dl className='grid grid-cols-2 gap-3 lg:grid-cols-4'>
            {STATS.map((s) => (
              <div key={s.label} className='flex flex-col-reverse justify-end gap-2 rounded-[24px] bg-paper-2 p-6 sm:p-8'>
                <dt className='text-[14px] leading-snug text-ink-2'>{s.label}</dt>
                <dd className='num text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold leading-none tracking-[-0.05em]'>{s.value}</dd>
              </div>
            ))}
          </dl>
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
                    <span aria-hidden className='inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-ink text-[14px] font-bold text-paper'>
                      {e.company.charAt(0)}
                    </span>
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
                <Link href={`/writing/${post.slug}`} className='card group flex h-full flex-col p-6'>
                  <span className='flex flex-wrap gap-1.5'>
                    {post.tags.slice(0, 2).map((t) => (
                      <span key={t} className='chip'>
                        {t}
                      </span>
                    ))}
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
                      <li key={it} className='rounded-full border border-line px-3 py-1 text-[13px] text-ink'>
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
              <p className='text-[13px] text-ink-2'>{EDUCATION.dates}</p>
              <h3 className='h-sub mt-8'>{EDUCATION.degree}</h3>
              <p className='mt-2 text-[14.5px] text-ink-2'>
                {EDUCATION.school}, {EDUCATION.location}
              </p>
              <p className='mt-6 inline-flex rounded-full bg-paper px-3 py-1 text-[13px] font-medium'>{EDUCATION.grade}</p>
            </article>
            <a href={PUBLICATION.url} target='_blank' rel='noopener' className='group rounded-[24px] bg-paper-2 p-7 transition-colors sm:p-9'>
              <article>
                <p className='flex justify-between text-[13px] text-ink-2'>
                  <span>Publication · {PUBLICATION.year}</span>
                  <span className='arrow text-ink'>↗</span>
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
