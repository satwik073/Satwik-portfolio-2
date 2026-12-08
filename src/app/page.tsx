import Image from 'next/image'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Faq from '@/components/Faq'
import Haze from '@/components/Haze'
import SideNav from '@/components/SideNav'
import ProjectCover from '@/components/ProjectCover'
import ThemePicker from '@/components/ThemePicker'
import A11yMenu from '@/components/A11yMenu'
import { BIO, EDUCATION, EXPERIENCE, LINKS, PROFILE, PUBLICATION, SKILLS, STATS } from '@/content/profile'
import { WIZCOMMERCE_POINT_CASES, WORK } from '@/content/work'
import { FEATURED_POSTS } from '@/content/writing'
import { faqSchema, graph, pageMetadata, publicationSchema, webPageSchema } from '@/lib/seo'

const TITLE = 'Satwik Kanhere — Software Engineer in Bengaluru | Next.js & React'

export const metadata = pageMetadata({
  title: TITLE,
  absoluteTitle: true,
  description: BIO.short,
  path: '/',
  type: 'profile',
})

export const dynamic = 'force-static'

const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'writing', label: 'Writing' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'faq', label: 'FAQ' },
] as const

/**
 * Split-screen home: a fixed profile panel on the left (who, what, how to reach)
 * and the work scrolling on the right. The global footer closes the page.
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

      <div className='w-full lg:grid lg:grid-cols-[minmax(380px,34%)_minmax(0,1fr)] 2xl:grid-cols-[minmax(420px,30%)_minmax(0,1fr)]'>
        {/* ─────────── Left: profile panel ─────────── */}
        <header className='relative isolate overflow-hidden px-5 pb-14 pt-8 sm:px-8 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-between lg:py-12 lg:pl-12 lg:pr-12 2xl:pl-16'>
          <Haze from='bottom' className='inset-x-0 bottom-0 h-[55%]' />
          <div className='flex items-center justify-between'>
            <div className='flex items-center gap-3'>
              <div className='relative h-11 w-11 overflow-hidden rounded-full border border-line'>
                <Image src={PROFILE.photo} alt='Portrait of Satwik Kanhere, software engineer in Bengaluru' fill sizes='44px' loading='eager' className='object-cover' />
              </div>
              <p className='flex items-center gap-2 text-[13px] text-ink-2'>
                <span className='pulse-dot' aria-hidden /> {PROFILE.status}
              </p>
            </div>
            <div className='flex items-center gap-1'>
              <A11yMenu />
              <ThemePicker />
            </div>
          </div>

          <div className='fade-in mt-14 lg:mt-0'>
            <h1 className='font-serif text-[clamp(2.6rem,4.1vw,3.9rem)] leading-[1.02] tracking-[-0.045em]'>
              Satwik Kanhere
              <span className='sr-only'> — Software Engineer in Bengaluru, India</span>
            </h1>
            <p className='mt-4 text-[18px]'>
              {PROFILE.role} at{' '}
              <a href={PROFILE.company.url} target='_blank' rel='noopener' className='link'>
                {PROFILE.company.name}
              </a>
            </p>
            <p className='mt-1 text-[15px] text-ink-2'>
              {PROFILE.location.city}, India · {PROFILE.headline}
            </p>
            <p className='mt-6 max-w-[44ch] text-[15px] leading-[1.7] text-ink-2'>{BIO.intro}</p>

            <div className='mt-8 flex flex-wrap gap-3'>
              <Link href='/hire' className='btn btn-solid'>
                Hire me
              </Link>
              <a href={PROFILE.resumePdf} className='btn' download>
                Download résumé
              </a>
            </div>

            <div className='mt-12 hidden lg:block'>
              <SideNav items={SECTIONS} />
            </div>
          </div>

          <ul className='mt-12 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-ink-2 lg:mt-0'>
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
        </header>

        {/* ─────────── Right: content ─────────── */}
        <main id='main' className='px-5 sm:px-8 lg:border-l lg:border-line lg:px-12 lg:pt-12 2xl:px-16'>
          {/* Key numbers */}
          <dl className='fade-in grid grid-cols-2 overflow-hidden rounded-[6px] border border-line sm:grid-cols-4'>
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col-reverse justify-end border-line p-5 ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t sm:border-t-0' : ''} ${i === 2 ? 'sm:border-l' : ''}`}>
                <dt className='mt-2 text-[13px] leading-snug text-ink-2'>{s.label}</dt>
                <dd className='font-serif text-[2.4rem] leading-none'>{s.value}</dd>
              </div>
            ))}
          </dl>

          <Section id='work' title='Selected work' aside={<Link href='/work' className='link text-[14px] text-ink-2 hover:text-ink'>View all →</Link>}>
            <div className='grid gap-5 xl:grid-cols-2'>
              {WORK.map((w) => (
                <ProjectCover key={w.slug} w={w} />
              ))}
            </div>
          </Section>

          <Section id='writing' title='Writing' aside={<Link href='/writing' className='link text-[14px] text-ink-2 hover:text-ink'>All articles →</Link>}>
            <ul className='divide-y divide-line border-y border-line'>
              {FEATURED_POSTS.map((post) => (
                <li key={post.slug} className='reveal'>
                  <Link href={`/writing/${post.slug}`} className='group block py-5'>
                    <span className='block text-[13px] text-ink-2'>{post.tags.slice(0, 3).join(' · ')}</span>
                    <span className='mt-1 block text-[18px] leading-snug text-ink group-hover:text-accent'>{post.title}</span>
                    <span className='mt-1 block text-[14px] leading-[1.6] text-ink-2'>{post.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>

          <Section id='experience' title='Experience'>
            <ol className='space-y-5'>
              {EXPERIENCE.map((e) => (
                <li key={e.company} className='card reveal p-7 sm:p-8'>
                  <article>
                    <div className='flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1'>
                      <h3 className='h-sub'>{e.company}</h3>
                      <p className='text-[13px] text-ink-2'>{e.dates}</p>
                    </div>
                    <p className='mt-1 text-[15px]'>
                      {e.role} <span className='text-ink-2'>· {e.location}</span>
                    </p>
                    {e.note && <p className='mt-1 text-[13px] text-ink-2'>{e.note}</p>}
                    <ul className='mt-6 space-y-3'>
                      {e.points.map((p, i) => {
                        const slug = e.company === 'WizCommerce' ? WIZCOMMERCE_POINT_CASES[i] : undefined
                        const cs = slug ? WORK.find((w) => w.slug === slug) : undefined
                        return (
                          <li key={p} className='flex gap-3 text-[15px] leading-[1.65] text-ink-2'>
                            <span className='mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-ink-2' aria-hidden />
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
                    <ul className='mt-6 flex flex-wrap gap-1.5' aria-label='Stack'>
                      {e.stack.map((s) => (
                        <li key={s} className='chip'>
                          {s}
                        </li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </Section>

          <Section id='skills' title='Skills'>
            <dl className='divide-y divide-line border-y border-line'>
              {SKILLS.map((g) => (
                <div key={g.group} className='reveal grid gap-2 py-5 sm:grid-cols-[180px_1fr]'>
                  <dt className='text-[15px] text-ink'>{g.group}</dt>
                  <dd className='text-[15px] leading-[1.7] text-ink-2'>{g.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id='education' title='Education & research'>
            <div className='grid gap-5 xl:grid-cols-2'>
              <article className='card reveal p-7 sm:p-8'>
                <p className='text-[13px] text-ink-2'>{EDUCATION.dates}</p>
                <h3 className='h-sub mt-4'>{EDUCATION.degree}</h3>
                <p className='mt-2 text-[15px] text-ink-2'>
                  {EDUCATION.school}, {EDUCATION.location}
                </p>
                <p className='mt-6 text-[15px]'>{EDUCATION.grade}</p>
              </article>
              <a href={PUBLICATION.url} target='_blank' rel='noopener' className='card reveal group block p-7 sm:p-8'>
                <article>
                  <p className='flex justify-between text-[13px] text-ink-2'>
                    <span>
                      Publication · {PUBLICATION.year}
                    </span>
                    <span className='arrow'>↗</span>
                  </p>
                  <h3 className='mt-4 font-serif text-[1.5rem] leading-[1.25]'>{PUBLICATION.title}</h3>
                  <p className='mt-3 text-[15px] text-ink-2'>{PUBLICATION.venue}</p>
                </article>
              </a>
            </div>
          </Section>

          <Section id='faq' title='Frequently asked'>
            <Faq />
          </Section>
        </main>
      </div>
    </>
  )
}

function Section({ id, title, aside, children }: { id: string; title: string; aside?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className='scroll-mt-10 pt-24'>
      <div className='reveal mb-8 flex items-baseline justify-between gap-4 border-b border-line pb-4'>
        <h2 id={`${id}-h`} className='h-section'>
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  )
}
