import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import Haze from '@/components/Haze'
import { BIO, EDUCATION, EXPERIENCE, LINKS, PROFILE, PUBLICATION, SKILLS } from '@/content/profile'
import { WIZCOMMERCE_POINT_CASES, WORK } from '@/content/work'
import { graph, pageMetadata, webPageSchema } from '@/lib/seo'

const TITLE = 'Satwik Kanhere Résumé — Software Engineer (Next.js, React)'
const DESCRIPTION =
  'Résumé of Satwik Kanhere, software engineer in Bengaluru: SDE 1 at WizCommerce, Next.js, React, TypeScript and FastAPI, B.Tech CSE from Chitkara University.'

export const metadata = pageMetadata({ title: TITLE, absoluteTitle: true, description: DESCRIPTION, path: '/resume', image: '/resume/opengraph-image' })
export const dynamic = 'force-static'

/** An HTML résumé ranks for "Satwik Kanhere resume" in a way a PDF alone can't, and prints cleanly. */
export default function ResumePage() {
  const sideProjects = WORK.filter((w) => w.kind === 'Side project')

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: '/resume',
            name: TITLE,
            description: DESCRIPTION,
            type: 'ProfilePage',
            crumbs: [
              { name: 'Home', path: '/' },
              { name: 'Résumé', path: '/resume' },
            ],
          })
        )}
      />
      <div className='relative isolate overflow-hidden'>
        <div className='no-print'>
          <Haze from='top' className='inset-x-0 top-0 h-[560px]' />
        </div>
      <main id='main' className='wrap max-w-[1000px] pt-36 print:pt-0'>
        <div className='no-print flex flex-wrap items-center justify-between gap-4'>
          <p className='label'>Résumé</p>
          <a href={PROFILE.resumePdf} className='pill group' download>
            Download PDF <span className='arrow'>↓</span>
          </a>
        </div>

        <header className='mt-10 border-b border-line pb-10'>
          <h1 className='text-[clamp(2.8rem,8vw,6rem)] font-semibold tracking-[-0.035em] leading-[0.95] tracking-[-0.03em]'>{PROFILE.name}</h1>
          <p className='mt-4 text-[20px]'>
            {PROFILE.role} · <span className='text-ink-2'>{PROFILE.headline}</span>
          </p>
          <p className='mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[14px] text-ink-2'>
            <span>
              {PROFILE.location.city}, {PROFILE.location.country}
            </span>
            <a href={`mailto:${PROFILE.email}`} className='link'>
              {PROFILE.email}
            </a>
            <a href={PROFILE.phoneHref} className='link'>
              {PROFILE.phone}
            </a>
            <a href={LINKS.linkedin} className='link' rel='noopener me' target='_blank'>
              linkedin.com/in/satwikkanhere0730
            </a>
            <a href={LINKS.github} className='link' rel='noopener me' target='_blank'>
              github.com/satwik073
            </a>
          </p>
        </header>

        <section className='border-b border-line py-10' aria-labelledby='r-summary'>
          <h2 id='r-summary' className='label'>
            Summary
          </h2>
          <p className='mt-4 text-[17px] leading-[1.65]'>{BIO.long[0]}</p>
        </section>

        <section className='border-b border-line py-10' aria-labelledby='r-exp'>
          <h2 id='r-exp' className='label'>
            Experience
          </h2>
          {EXPERIENCE.map((e) => (
            <article key={e.company} className='mt-8'>
              <div className='flex flex-wrap items-baseline justify-between gap-2'>
                <h3 className='font-semibold tracking-[-0.035em] text-[22px] leading-snug'>
                  {e.role} — {e.legal === e.company ? e.company : `${e.legal} (${e.company})`}
                </h3>
                <p className='text-[13px] text-ink-2'>
                  {e.dates} · {e.location}
                </p>
              </div>
              {e.note && <p className='mt-1 text-[14px] text-ink-2'>{e.note}</p>}
              <ul className='mt-4 list-disc space-y-2 pl-5 text-[16px] leading-[1.6] marker:text-accent'>
                {e.points.map((p, i) => {
                  const slug = e.company === 'WizCommerce' ? WIZCOMMERCE_POINT_CASES[i] : undefined
                  return (
                    <li key={p}>
                      {p}
                      {slug && (
                        <>
                          {' '}
                          <Link href={`/work/${slug}`} className='no-print link text-[14px] text-ink-2'>
                            Case study →
                          </Link>
                        </>
                      )}
                    </li>
                  )
                })}
              </ul>
            </article>
          ))}
        </section>

        <section className='border-b border-line py-10' aria-labelledby='r-proj'>
          <h2 id='r-proj' className='label'>
            Projects
          </h2>
          {sideProjects.map((p) => (
            <article key={p.slug} className='mt-8'>
              <h3 className='font-semibold tracking-[-0.035em] text-[22px] leading-snug'>
                <Link href={`/work/${p.slug}`} className='link'>
                  {p.title}
                </Link>
              </h3>
              <p className='mt-1 text-[13px] text-ink-2'>{p.stack.join(' · ')}</p>
              <ul className='mt-3 list-disc space-y-2 pl-5 text-[16px] leading-[1.6] marker:text-accent'>
                {p.built.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className='border-b border-line py-10' aria-labelledby='r-skills'>
          <h2 id='r-skills' className='label'>
            Skills
          </h2>
          <dl className='mt-6 space-y-3 text-[16px]'>
            {SKILLS.map((g) => (
              <div key={g.group} className='grid gap-1 sm:grid-cols-[200px_1fr]'>
                <dt className='text-ink'>{g.group}</dt>
                <dd className='text-ink-2'>{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className='py-10' aria-labelledby='r-edu'>
          <h2 id='r-edu' className='label'>
            Education & publication
          </h2>
          <div className='mt-6 flex flex-wrap items-baseline justify-between gap-2'>
            <h3 className='font-semibold tracking-[-0.035em] text-[22px] leading-snug'>
              {EDUCATION.degree} — {EDUCATION.school}
            </h3>
            <p className='text-[13px] text-ink-2'>
              {EDUCATION.dates} · {EDUCATION.grade}
            </p>
          </div>
          <p className='mt-6 text-[16px] leading-[1.6]'>
            <a href={PUBLICATION.url} target='_blank' rel='noopener' className='link'>
              “{PUBLICATION.title}”
            </a>{' '}
            <span className='text-ink-2'>
              — {PUBLICATION.venue}, {PUBLICATION.year}
            </span>
          </p>
        </section>
      </main>
      </div>
    </>
  )
}
