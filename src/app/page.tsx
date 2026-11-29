import Image from 'next/image'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import SectionHead from '@/components/SectionHead'
import WorkIndex from '@/components/WorkIndex'
import Faq from '@/components/Faq'
import { BIO, EDUCATION, EXPERIENCE, PROFILE, PUBLICATION, SKILLS, STATS } from '@/content/profile'
import { WORK } from '@/content/work'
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

const marqueeItems = SKILLS.flatMap((g) => g.items).slice(0, 18)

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
        {/* ─────────── Hero ─────────── */}
        <section aria-labelledby='hero-title' className='wrap flex min-h-[100svh] flex-col justify-end pb-10 pt-28'>
          <div className='fade-in flex flex-wrap items-center justify-between gap-4'>
            <p className='label'>
              {PROFILE.role} — {PROFILE.location.city}, {PROFILE.location.country}
            </p>
            <p className='flex items-center gap-2 text-[13px]'>
              <span className='pulse-dot' aria-hidden />
              {PROFILE.status}
            </p>
          </div>

          <h1 id='hero-title' className='display mt-6'>
            <span className='mask-line'>
              <span>Satwik</span>
            </span>
            <span className='mask-line'>
              <span>
                Kanhere<span className='text-accent'>.</span>
              </span>
            </span>
            <span className='sr-only'> — Software Engineer in Bengaluru, India</span>
          </h1>

          <div className='fade-in mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-12'>
            <div className='flex items-start gap-5 lg:col-span-4'>
              <Image
                src={PROFILE.photo}
                alt='Portrait of Satwik Kanhere, software engineer in Bengaluru'
                width={88}
                height={88}
                priority
                className='h-[88px] w-[88px] shrink-0 rounded-full object-cover grayscale transition duration-700 hover:grayscale-0'
              />
              <p className='text-[14px] leading-relaxed text-ink-2'>
                {PROFILE.jobTitle}
                <br />
                at{' '}
                <a href={PROFILE.company.url} target='_blank' rel='noopener' className='link text-ink'>
                  {PROFILE.company.name}
                </a>
                <br />
                <span className='font-mono text-[12px]'>{PROFILE.headline}</span>
              </p>
            </div>
            <p className='lede lg:col-span-6'>{BIO.intro}</p>
            <div className='flex flex-wrap items-start gap-3 lg:col-span-2 lg:flex-col lg:items-end'>
              <Link href='/work' className='btn btn-solid group'>
                See work <span className='arrow'>↗</span>
              </Link>
              <Link href='/contact' className='btn group'>
                Contact <span className='arrow'>↗</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ─────────── Stack marquee ─────────── */}
        <section className='marquee-wrap overflow-hidden border-y border-line py-5' aria-label='Core technologies'>
          <ul className='marquee'>
            {[...marqueeItems, ...marqueeItems].map((s, i) => (
              <li
                key={i}
                aria-hidden={i >= marqueeItems.length}
                className='flex items-center whitespace-nowrap px-6 text-[clamp(1.4rem,3vw,2.5rem)] font-medium tracking-[-0.03em]'>
                {s}
                <span className='ml-12 text-accent' aria-hidden>
                  ✳
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* ─────────── Numbers ─────────── */}
        <section aria-label='Impact in numbers' className='wrap mt-24'>
          <dl className='grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4'>
            {STATS.map((s) => (
              <div key={s.label} className='reveal bg-paper p-6 sm:p-8'>
                <dt className='text-[14px] text-ink-2'>{s.label}</dt>
                <dd className='mt-10 text-[clamp(2.75rem,6vw,5.5rem)] font-medium leading-none tracking-[-0.06em]'>{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ─────────── Selected work ─────────── */}
        <section className='wrap mt-36' aria-labelledby='work'>
          <SectionHead
            index='01'
            label='Selected work'
            id='work'
            title={
              <>
                Enterprise software, <span className='serif-i'>shipped</span>.
              </>
            }
          />
          <div className='mt-14'>
            <WorkIndex items={WORK} />
          </div>
          <Link href='/work' className='btn group mt-10'>
            All case studies <span className='arrow'>↗</span>
          </Link>
        </section>

        {/* ─────────── Experience ─────────── */}
        <section className='wrap mt-36' aria-labelledby='experience'>
          <SectionHead
            index='02'
            label='Experience'
            id='experience'
            title={
              <>
                Where I’ve <span className='serif-i'>worked</span>.
              </>
            }
          />
          <div className='mt-14 border-b border-line'>
            {EXPERIENCE.map((e) => (
              <article key={e.company} className='reveal grid gap-6 border-t border-line py-10 lg:grid-cols-12'>
                <div className='lg:col-span-3'>
                  <p className='font-mono text-[12px] text-ink-2'>{e.dates}</p>
                  <p className='mt-1 font-mono text-[12px] text-ink-2'>{e.location}</p>
                </div>
                <div className='lg:col-span-9'>
                  <h3 className='h-sub'>
                    {e.role} <span className='serif-i text-ink-2'>at</span> {e.company}
                  </h3>
                  {e.note && <p className='mt-2 text-[14px] text-ink-2'>{e.note}</p>}
                  <p className='mt-5 max-w-3xl text-[17px] leading-[1.6] text-ink-2'>{e.summary}</p>
                  <ul className='mt-6 grid max-w-4xl gap-3 sm:grid-cols-2'>
                    {e.points.map((p) => (
                      <li key={p} className='flex gap-3 text-[15px] leading-[1.55]'>
                        <span className='mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent' aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <ul className='mt-6 flex flex-wrap gap-2' aria-label='Stack'>
                    {e.stack.map((s) => (
                      <li key={s} className='chip'>
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ─────────── Skills ─────────── */}
        <section className='wrap mt-36' aria-labelledby='skills'>
          <SectionHead
            index='03'
            label='Skills'
            id='skills'
            title={
              <>
                The <span className='serif-i'>toolkit</span>.
              </>
            }
          />
          <div className='mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3'>
            {SKILLS.map((g) => (
              <div key={g.group} className='reveal bg-paper p-6 sm:p-8'>
                <h3 className='label'>{g.group}</h3>
                <ul className='mt-5 space-y-1'>
                  {g.items.map((s) => (
                    <li key={s} className='text-[clamp(1.15rem,1.8vw,1.5rem)] font-medium tracking-[-0.02em]'>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ─────────── Education & research ─────────── */}
        <section className='wrap mt-36' aria-labelledby='education'>
          <SectionHead
            index='04'
            label='Education & research'
            id='education'
            title={
              <>
                Foundations, <span className='serif-i'>published</span>.
              </>
            }
          />
          <div className='mt-14 grid gap-6 lg:grid-cols-2'>
            <article className='reveal rounded-3xl border border-line p-8'>
              <p className='label'>{EDUCATION.dates}</p>
              <h3 className='h-sub mt-6'>{EDUCATION.degree}</h3>
              <p className='mt-3 text-[16px] text-ink-2'>
                {EDUCATION.school}, {EDUCATION.location}
              </p>
              <p className='mt-10 text-[clamp(2.5rem,5vw,4rem)] font-medium leading-none tracking-[-0.05em]'>
                9.41<span className='text-[0.4em] text-ink-2'> / 10 CGPA</span>
              </p>
            </article>
            <a
              href={PUBLICATION.url}
              target='_blank'
              rel='noopener'
              className='reveal group flex flex-col justify-between rounded-3xl bg-accent p-8 text-accent-ink'>
              <p className='font-mono text-[11px] uppercase tracking-[0.14em]'>
                {PUBLICATION.venue} · {PUBLICATION.year}
              </p>
              <h3 className='mt-6 text-[clamp(1.4rem,2.6vw,2.2rem)] font-medium leading-[1.08] tracking-[-0.03em]'>
                “{PUBLICATION.title}”
              </h3>
              <p className='mt-10 text-[15px] font-medium'>
                Read on Springer <span className='arrow'>↗</span>
              </p>
            </a>
          </div>
        </section>

        {/* ─────────── FAQ ─────────── */}
        <section className='wrap mt-36' aria-labelledby='faq'>
          <SectionHead
            index='05'
            label='FAQ'
            id='faq'
            title={
              <>
                Quick <span className='serif-i'>answers</span>.
              </>
            }
          />
          <div className='mt-14'>
            <Faq />
          </div>
        </section>
      </main>
    </>
  )
}
