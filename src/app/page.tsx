import Image from 'next/image'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Faq from '@/components/Faq'
import Haze from '@/components/Haze'
import ProjectCover from '@/components/ProjectCover'
import { BIO, EDUCATION, EXPERIENCE, LINKS, PROFILE, PUBLICATION, SKILLS, STATS } from '@/content/profile'
import { WIZCOMMERCE_POINT_CASES, WORK } from '@/content/work'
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

/**
 * Editorial home: an oversized name, a one-line statement, the numbers, then
 * numbered sections (work, writing, experience, skills, education, FAQ).
 * The global header and footer frame the page.
 */
export default function Home() {
  const [featured, ...rest] = WORK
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
          publicationSchema,
        )}
      />

      <main id='main'>
        {/* ─────────── Hero ─────────── */}
        <section className='relative isolate overflow-hidden pb-14 pt-32 sm:pt-40'>
          <Haze from='top' className='inset-0' />
          <div className='wrap'>
            <div className='fade-in flex flex-wrap items-center justify-between gap-4'>
              <div className='flex items-center gap-3'>
                <div className='relative h-11 w-11 overflow-hidden rounded-full border border-line'>
                  <Image
                    src={PROFILE.photo}
                    alt='Portrait of Satwik Kanhere, software engineer in Bengaluru'
                    fill
                    sizes='44px'
                    loading='eager'
                    className='object-cover'
                  />
                </div>
                <p className='label flex items-center gap-2.5 text-ink'>
                  <span className='pulse-dot' aria-hidden /> {PROFILE.status}
                </p>
              </div>
              <p className='label hidden sm:block'>{PROFILE.location.city}, India · Remote worldwide</p>
            </div>

            <h1 className='display-xl fade-in mt-10 sm:mt-14'>
              Satwik <span className='text-ink-2 max-sm:block'>Kanhere</span>
              <span className='sr-only'> — Software Engineer in Bengaluru, India</span>
            </h1>

            <div className='fade-in rule mt-12 grid gap-10 pt-8 lg:grid-cols-12'>
              <p className='statement lg:col-span-7'>
                Software engineer building <span className='serif-i'>fast, data-heavy</span> web products — currently at{' '}
                <a href={PROFILE.company.url} target='_blank' rel='noopener' className='link'>
                  {PROFILE.company.name}
                </a>
                .
              </p>
              <div className='lg:col-span-4 lg:col-start-9'>
                <p className='text-[15.5px] leading-[1.7] text-ink-2'>{BIO.intro}</p>
                <div className='mt-7 flex flex-wrap gap-3'>
                  <Link href='/hire' className='pill pill-solid group'>
                    Hire me <span className='arrow'>↗</span>
                  </Link>
                  <a href={PROFILE.resumePdf} className='pill' download>
                    Download résumé
                  </a>
                </div>
                <ul className='mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-ink-2'>
                  <li>
                    <a href={LINKS.linkedin} target='_blank' rel='noopener me' className='link hover:text-ink'>
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href={LINKS.github} target='_blank' rel='noopener me' className='link hover:text-ink'>
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${PROFILE.email}`} className='link hover:text-ink'>
                      {PROFILE.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────── Numbers ─────────── */}
        <section aria-label='Key numbers' className='wrap'>
          <dl className='grid grid-cols-2 border-y border-line lg:grid-cols-4'>
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col-reverse justify-end gap-3 py-8 sm:py-10 ${i % 2 ? 'border-l border-line pl-5 sm:pl-8' : ''} ${i === 2 ? 'lg:border-l lg:border-line lg:pl-8' : ''} ${i > 1 ? 'max-lg:border-t max-lg:border-line' : ''}`}>
                <dt className='max-w-[18ch] text-[14px] leading-snug text-ink-2'>{s.label}</dt>
                <dd className='num text-[clamp(2.75rem,6vw,5.25rem)] font-semibold leading-none tracking-[-0.06em]'>{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ─────────── Work ─────────── */}
        <Section
          n={1}
          id='work'
          title={
            <>
              Selected <span className='serif-i'>work</span>
            </>
          }
          aside={
            <Link href='/work' className='pill hidden sm:inline-flex'>
              All case studies →
            </Link>
          }>
          <div className='grid gap-5 md:grid-cols-2 xl:grid-cols-3'>
            <div className='md:col-span-2 xl:col-span-3'>
              <ProjectCover w={featured} index={0} featured />
            </div>
            {rest.map((w, i) => (
              <ProjectCover key={w.slug} w={w} index={i + 1} />
            ))}
          </div>
        </Section>

        {/* ─────────── Writing ─────────── */}
        <Section
          n={2}
          id='writing'
          title={
            <>
              Engineering <span className='serif-i'>notes</span>
            </>
          }
          aside={
            <Link href='/writing' className='pill hidden sm:inline-flex'>
              All articles →
            </Link>
          }>
          <ul className='grid gap-5 md:grid-cols-2 xl:grid-cols-3'>
            {FEATURED_POSTS.map((post) => (
              <li key={post.slug} className='reveal'>
                <Link href={`/writing/${post.slug}`} className='card group flex h-full flex-col p-7 sm:p-8'>
                  <span className='flex items-start justify-between gap-4'>
                    <span className='label'>{post.tags.slice(0, 2).join(' · ')}</span>
                    <span className='arrow-badge' aria-hidden>
                      ↗
                    </span>
                  </span>
                  <span className='mt-10 block text-[clamp(1.3rem,1.7vw,1.55rem)] font-semibold leading-[1.2] tracking-[-0.03em] text-ink'>{post.title}</span>
                  <span className='mt-3 block text-[14.5px] leading-[1.65] text-ink-2'>{post.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        {/* ─────────── Experience ─────────── */}
        <Section n={3} id='experience' title='Experience'>
          <ol className='border-b border-line'>
            {EXPERIENCE.map((e, i) => (
              <li key={e.company} className={`reveal py-10 sm:py-12 ${i ? 'border-t border-line' : 'pt-0 sm:pt-0'}`}>
                <article className='grid gap-8 lg:grid-cols-12'>
                  <div className='lg:col-span-4'>
                    <p className='label'>{e.dates}</p>
                    <h3 className='h-sub mt-4'>{e.company}</h3>
                    <p className='mt-2 text-[15px]'>{e.role}</p>
                    <p className='mt-1 text-[14px] text-ink-2'>{e.location}</p>
                    {e.note && <p className='mt-1 text-[13px] text-ink-2'>{e.note}</p>}
                  </div>
                  <div className='lg:col-span-8'>
                    <ul className='space-y-4'>
                      {e.points.map((p, i) => {
                        const slug = e.company === 'WizCommerce' ? WIZCOMMERCE_POINT_CASES[i] : undefined
                        const cs = slug ? WORK.find((w) => w.slug === slug) : undefined
                        return (
                          <li key={p} className='flex gap-4 text-[16px] leading-[1.7] text-ink-2'>
                            <span className='mt-[0.75em] h-px w-4 shrink-0 bg-ink' aria-hidden />
                            <span>
                              {p}
                              {cs && (
                                <>
                                  {' '}
                                  <Link href={`/work/${cs.slug}`} className='link text-ink'>
                                    {cs.title} case study →
                                  </Link>
                                </>
                              )}
                            </span>
                          </li>
                        )
                      })}
                    </ul>
                    <ul className='mt-7 flex flex-wrap gap-1.5' aria-label='Stack'>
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

        {/* ─────────── Skills ─────────── */}
        <Section n={4} id='skills' title='Skills'>
          <dl className='grid gap-5 md:grid-cols-2 xl:grid-cols-3'>
            {SKILLS.map((g) => (
              <div key={g.group} className='card reveal p-7 sm:p-8'>
                <dt className='label text-ink'>{g.group}</dt>
                <dd className='mt-5'>
                  <ul className='flex flex-wrap gap-1.5'>
                    {g.items.map((it) => (
                      <li key={it} className='chip'>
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
        <Section
          n={5}
          id='education'
          title={
            <>
              Education <span className='serif-i'>&amp;</span> research
            </>
          }>
          <div className='grid gap-5 lg:grid-cols-2'>
            <article className='card reveal flex flex-col p-8 sm:p-10'>
              <p className='label'>{EDUCATION.dates}</p>
              <h3 className='h-sub mt-10'>{EDUCATION.degree}</h3>
              <p className='mt-2 text-[15px] text-ink-2'>
                {EDUCATION.school}, {EDUCATION.location}
              </p>
              <p className='mt-8 border-t border-line pt-5 text-[15px]'>{EDUCATION.grade}</p>
            </article>
            <a href={PUBLICATION.url} target='_blank' rel='noopener' className='card reveal group flex flex-col p-8 sm:p-10'>
              <article className='flex h-full flex-col'>
                <p className='flex items-start justify-between gap-4'>
                  <span className='label'>Publication · {PUBLICATION.year}</span>
                  <span className='arrow-badge' aria-hidden>
                    ↗
                  </span>
                </p>
                <h3 className='mb-8 mt-10 text-[clamp(1.4rem,2vw,1.8rem)] font-semibold leading-[1.2] tracking-[-0.035em]'>{PUBLICATION.title}</h3>
                <p className='mt-auto border-t border-line pt-5 text-[15px] text-ink-2'>{PUBLICATION.venue}</p>
              </article>
            </a>
          </div>
        </Section>

        {/* ─────────── FAQ ─────────── */}
        <Section
          n={6}
          id='faq'
          title={
            <>
              Frequently <span className='serif-i'>asked</span>
            </>
          }>
          <Faq />
        </Section>
      </main>
    </>
  )
}

function Section({ n, id, title, aside, children }: { n: number; id: string; title: React.ReactNode; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className='wrap scroll-mt-28 pt-28 sm:pt-36'>
      <div className='reveal rule mb-12 grid gap-4 pt-6 lg:grid-cols-12'>
        <p className='label lg:col-span-3'>
          <span className='text-ink'>{String(n).padStart(2, '0')}</span> / {id}
        </p>
        <div className='flex items-end justify-between gap-6 lg:col-span-9'>
          <h2 id={`${id}-h`} className='h-section'>
            {title}
          </h2>
          {aside}
        </div>
      </div>
      {children}
    </section>
  )
}
