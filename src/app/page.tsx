import Image from 'next/image'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Faq from '@/components/Faq'
import CasePreview from '@/components/CasePreview'
import ProjectCover from '@/components/ProjectCover'
import { BIO, EDUCATION, EXPERIENCE, LINKS, PROFILE, PUBLICATION, SKILLS, STATS } from '@/content/profile'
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
  const showcase = WORK.slice(0, 3)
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
        {/* ─────────── Hero ─────────── */}
        <section className='shell pb-16 pt-14 text-center sm:pb-20 sm:pt-24'>
          <Link
            href='/hire'
            className='fade-in group inline-flex items-center gap-2 rounded-full bg-paper-2 py-1 pl-1 pr-3.5 text-[13px] font-medium text-ink transition-colors hover:bg-[color-mix(in_srgb,var(--paper-2)_85%,var(--ink))]'>
            <span className='relative h-6 w-6 overflow-hidden rounded-full'>
              <Image src={PROFILE.photo} alt='' fill sizes='24px' loading='eager' className='object-cover' />
            </span>
            <span className='pulse-dot' aria-hidden />
            {PROFILE.status} · {PROFILE.location.city}<span className='max-sm:hidden'> · Remote worldwide</span>
            <span className='arrow text-ink-2'>→</span>
          </Link>

          <h1 className='hero-title fade-in mx-auto mt-8 max-w-[15ch] text-balance'>
            Satwik Kanhere builds fast
            <Chip tone='#16a34a' label='bolt' /> data&#8209;heavy
            <Chip tone='#2f6bff' label='grid' /> web apps
            <Chip tone='#111111' label='next' /> that scale.
            <span className='sr-only'> Software Engineer in Bengaluru, India.</span>
          </h1>

          <p className='lede fade-in mx-auto mt-6 max-w-[54ch]'>
            {PROFILE.role} at{' '}
            <a href={PROFILE.company.url} target='_blank' rel='noopener' className='link text-ink'>
              {PROFILE.company.name}
            </a>
            . I ship 500K-row grids, 100K-SKU catalogs and pages that load 65% faster — with {PROFILE.headline}.
          </p>

          <div className='fade-in mt-9 flex flex-wrap justify-center gap-2.5'>
            <Link href='/hire' className='pill pill-solid'>
              Hire me
            </Link>
            <Link href='/work' className='pill group'>
              See my work <span className='arrow'>→</span>
            </Link>
          </div>
        </section>

        {/* ─────────── Showcase window ─────────── */}
        <section aria-label='Work overview' className='shell'>
          <div className='rounded-[28px] bg-paper-2 p-2.5 sm:rounded-[36px] sm:p-5'>
            <div className='overflow-hidden rounded-[18px] bg-paper shadow-[0_1px_2px_rgb(16_24_40/0.05),0_30px_60px_-30px_rgb(16_24_40/0.25)] sm:rounded-[22px]'>
              {/* app bar */}
              <div className='flex items-center gap-4 border-b border-line px-4 py-3 sm:px-6'>
                <span aria-hidden className='inline-flex h-7 w-7 items-center justify-center rounded-[8px] bg-ink text-[10px] font-bold text-paper'>
                  SK
                </span>
                <div className='hidden items-center gap-4 text-[13px] font-medium sm:flex'>
                  <Link href='/work' className='text-ink'>
                    Work
                  </Link>
                  <Link href='/writing' className='text-ink-2 hover:text-ink'>
                    Writing
                  </Link>
                </div>
                <Link
                  href='/work'
                  className='mx-auto flex h-8 w-full max-w-[340px] items-center gap-2 rounded-full bg-paper-2 px-3 text-[12.5px] text-ink-2 transition-colors hover:text-ink'>
                  <svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.4' aria-hidden>
                    <circle cx='11' cy='11' r='7' />
                    <path d='m20 20-3.5-3.5' />
                  </svg>
                  Search {WORK.length} case studies…
                </Link>
                <span className='relative hidden h-7 w-7 shrink-0 overflow-hidden rounded-full sm:block'>
                  <Image src={PROFILE.photo} alt='' fill sizes='28px' className='object-cover' />
                </span>
              </div>

              {/* categories */}
              <div className='grid grid-cols-2 gap-x-6 gap-y-6 px-4 py-6 text-left sm:px-6 lg:grid-cols-4'>
                {[
                  { t: 'Stack', items: ['Next.js', 'React', 'TypeScript', 'FastAPI', 'Ag-Grid'] },
                  { t: 'Products', items: ['PIM', 'CRM', 'AI Web Studio', 'B2B storefronts', 'Site builder'] },
                  { t: 'Problems', items: ['Data grids', 'Catalogs', 'Migrations', 'Performance', 'Multi-tenancy'] },
                  { t: 'Impact', items: ['500K+ rows', '100K+ SKUs', '65% faster', '80+ clients', '3 products'] },
                ].map((c) => (
                  <div key={c.t}>
                    <p className='text-[12px] text-ink-2'>{c.t}</p>
                    <ul className='mt-2 space-y-1 text-[14px] font-medium leading-snug text-ink'>
                      {c.items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* latest */}
              <div className='flex items-center justify-between px-4 text-[13px] sm:px-6'>
                <p>
                  <span className='font-medium text-ink'>Latest</span>
                  <span className='ml-4 text-ink-2'>Most viewed</span>
                </p>
                <Link href='/work' className='text-ink-2 hover:text-ink'>
                  View all →
                </Link>
              </div>
              <div className='grid gap-4 p-4 sm:grid-cols-3 sm:p-6'>
                {showcase.map((w, i) => (
                  <Link key={w.slug} href={`/work/${w.slug}`} className={`group text-left ${i ? 'max-sm:hidden' : ''}`}>
                    <div className='rounded-[16px] bg-paper-2 px-4 pt-4'>
                      <CasePreview slug={w.slug} className='h-[150px] rounded-b-none' />
                    </div>
                    <div className='mt-3 flex gap-2.5'>
                      <span aria-hidden className='inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-ink text-[11px] font-bold text-paper'>
                        {w.org.charAt(0)}
                      </span>
                      <div className='min-w-0'>
                        <p className='truncate text-[13.5px] font-semibold text-ink'>{w.title}</p>
                        <p className='truncate text-[12.5px] text-ink-2'>{w.metric.value + ' ' + w.metric.label}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* logo row */}
          <p className='mt-14 text-center text-[13px] text-ink-2'>Worked, studied and published with</p>
          <ul className='mx-auto mt-5 flex max-w-3xl flex-wrap items-center justify-center gap-x-12 gap-y-4 text-ink-2'>
            <li className='text-[22px] font-bold tracking-[-0.04em]'>WizCommerce</li>
            <li className='text-[22px] font-semibold italic tracking-[-0.02em]'>Infosys</li>
            <li className='serif-i text-[24px]'>Springer</li>
            <li className='text-[19px] font-medium uppercase tracking-[0.08em]'>Chitkara</li>
          </ul>
          <div className='mt-16 border-t border-line' />
        </section>

        {/* ─────────── Statement ─────────── */}
        <section className='shell pt-24 sm:pt-32'>
          <p className='statement max-w-[24ch]'>Enterprise screens took seconds to load. Now they don&apos;t.</p>
          <p className='statement-mute mt-6 max-w-[34ch]'>
            Operations teams live in grids, catalogs and boards with hundreds of thousands of rows. I build those screens — and make them fast.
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

        {/* ─────────── Numbers ─────────── */}
        <section aria-label='Key numbers' className='shell pt-28 sm:pt-36'>
          <dl className='grid grid-cols-2 gap-3 lg:grid-cols-4'>
            {STATS.map((s) => (
              <div key={s.label} className='flex flex-col-reverse justify-end gap-2 rounded-[24px] bg-paper-2 p-6 sm:p-8'>
                <dt className='text-[14px] leading-snug text-ink-2'>{s.label}</dt>
                <dd className='num text-[clamp(2.25rem,4.5vw,3.5rem)] font-semibold leading-none tracking-[-0.05em]'>{s.value}</dd>
              </div>
            ))}
          </dl>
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

/** Rounded-square icon chip inside the hero headline. */
function Chip({ tone, label }: { tone: string; label: 'grid' | 'bolt' | 'next' }) {
  return (
    <span aria-hidden className='chip-icon mx-[0.18em]' style={{ background: tone }}>
      <svg viewBox='0 0 24 24' className='h-[62%] w-[62%]' fill='none' stroke='#fff' strokeWidth='2.4' strokeLinecap='round' strokeLinejoin='round'>
        {label === 'grid' && (
          <>
            <rect x='3.5' y='3.5' width='17' height='17' rx='2.5' />
            <path d='M3.5 9.5h17M3.5 15h17M9.5 3.5v17' />
          </>
        )}
        {label === 'bolt' && <path d='M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z' fill='#fff' stroke='none' />}
        {label === 'next' && <path d='M7 17V7l10 12M16.5 7v6' />}
      </svg>
    </span>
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
