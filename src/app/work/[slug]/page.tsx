import Link from 'next/link'
import TechIcon from '@/components/TechIcon'
import { notFound } from 'next/navigation'
import JsonLd from '@/components/JsonLd'
import { PROFILE } from '@/content/profile'
import { WORK, getCaseStudy, relatedCaseStudies } from '@/content/work'
import { postForCase } from '@/content/writing'
import { postsForCase } from '@/content/writing-utils'
import ProjectCover from '@/components/ProjectCover'
import CasePreview from '@/components/CasePreview'
import OrgMark from '@/components/OrgMark'
import { breadcrumbSchema, caseStudySchema, graph, pageMetadata } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const w = getCaseStudy((await params).slug)
  if (!w) return {}
  return pageMetadata({ title: w.seoTitle, description: w.description, path: `/work/${w.slug}`, type: 'article', image: `/work/${w.slug}/opengraph-image` })
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const w = getCaseStudy((await params).slug)
  if (!w) notFound()

  const i = WORK.findIndex((x) => x.slug === w.slug)
  const next = WORK[(i + 1) % WORK.length]

  return (
    <>
      <JsonLd
        data={graph(
          caseStudySchema(w),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Work', path: '/work' },
            { name: w.title, path: `/work/${w.slug}` },
          ])
        )}
      />
      <div className='relative isolate overflow-hidden'>
        <div className='no-print'>
        </div>
      <main id='main' className='wrap pt-10'>
        <nav aria-label='Breadcrumb' className='label fade-in'>
          <ol className='flex flex-wrap gap-2'>
            <li>
              <Link href='/' className='link'>
                Home
              </Link>{' '}
              /
            </li>
            <li>
              <Link href='/work' className='link'>
                Work
              </Link>{' '}
              /
            </li>
            <li aria-current='page' className='text-ink'>
              {w.title}
            </li>
          </ol>
        </nav>

        <article>
          <header className='mt-8 overflow-hidden rounded-[32px] bg-paper-2'>
            <div className='grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:p-14'>
              <div>
                <p className='flex items-center gap-3 text-[13.5px] text-ink-2'>
                  <OrgMark org={w.org} slug={w.slug} size={36} />
                  <span>
                    <span className='font-medium text-ink'>{w.org}</span> · {w.kind} · Case study {String(i + 1).padStart(2, '0')}
                  </span>
                </p>
                <h1 className='mt-6 text-balance text-[clamp(2.2rem,4.4vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.045em]'>{w.title}</h1>
                <p className='lede mt-5 max-w-[52ch] text-ink-2'>{w.description}</p>
                {w.similarTo.length > 0 && (
                  <p className='mt-4 text-[14px] text-ink-2'>
                    Similar in concept to <span className='text-ink'>{w.similarTo.join(', ')}</span>
                  </p>
                )}
                <div className='mt-7 flex flex-wrap gap-2.5'>
                  {postForCase(w.slug) && (
                    <Link href={`/writing/${postForCase(w.slug)!.slug}`} className='pill pill-solid group'>
                      Read the in-depth article <span className='arrow'>→</span>
                    </Link>
                  )}
                  <Link href='/hire' className='pill pill-line'>
                    Hire me for work like this
                  </Link>
                </div>
              </div>
              <div className='glow tile relative bg-paper p-4 shadow-[0_30px_60px_-30px_rgb(16_24_40/0.35)] sm:p-6'>
                <CasePreview slug={w.slug} />
              </div>
            </div>

            <dl className='grid grid-cols-2 border-t border-line lg:grid-cols-4'>
              <div className='border-line p-6 sm:p-8 max-lg:border-b max-lg:odd:border-r lg:border-r'>
                <dt className='label'>Result</dt>
                <dd className='mt-3 text-[clamp(1.8rem,2.6vw,2.4rem)] font-semibold leading-none tracking-[-0.04em]'>{w.metric.value}</dd>
                <dd className='mt-2 text-[13px] text-ink-2'>{w.metric.label}</dd>
              </div>
              <div className='border-line p-6 sm:p-8 max-lg:border-b lg:border-r'>
                <dt className='label'>Role</dt>
                <dd className='mt-3 text-[16px] leading-snug'>{w.role}</dd>
              </div>
              <div className='border-line p-6 sm:p-8 max-lg:border-r lg:border-r'>
                <dt className='label'>When</dt>
                <dd className='mt-3 text-[16px]'>{w.year}</dd>
              </div>
              <div className='p-6 sm:p-8'>
                <dt className='label'>Stack</dt>
                <dd className='mt-3 flex flex-wrap gap-1.5'>
                  {w.stack.map((s) => (
                    <span key={s} className='chip bg-paper'>
                      <TechIcon name={s} />
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </header>

          <div className='mt-20 grid gap-12 lg:grid-cols-12 lg:gap-16'>
            <aside className='label lg:col-span-3'>
              <p>Author</p>
              <p className='mt-2 normal-case tracking-normal text-ink'>
                <Link href='/about' className='link text-[15px]'>
                  {PROFILE.name}
                </Link>
              </p>
              <p className='mt-1 normal-case tracking-normal'>
                {PROFILE.role}, {PROFILE.location.city}
              </p>
            </aside>

            <div className='lg:col-span-8'>
              <section className='reveal' aria-labelledby='context'>
                <h2 id='context' className='h-sub'>
                  The problem
                </h2>
                <div className='prose-body mt-6'>
                  <p>{w.context}</p>
                </div>
              </section>

              <section className='reveal mt-16' aria-labelledby='built'>
                <h2 id='built' className='h-sub'>
                  What I built
                </h2>
                <ul className='mt-6 space-y-4'>
                  {w.built.map((b) => (
                    <li key={b} className='flex gap-4 border-t border-line pt-4 text-[17px] leading-[1.6]'>
                      <span className='mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent' aria-hidden />
                      {b}
                    </li>
                  ))}
                </ul>
              </section>

              <section className='reveal mt-16' aria-labelledby='approach'>
                <h2 id='approach' className='h-sub'>
                  How it works
                </h2>
                <div className='mt-6 space-y-10'>
                  {w.approach.map((a) => (
                    <div key={a.heading}>
                      <h3 className='font-semibold tracking-[-0.035em] text-[22px]'>{a.heading}</h3>
                      <div className='prose-body mt-3'>
                        <p>{a.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className='card reveal mt-16 p-8 sm:p-10' aria-labelledby='outcome'>
                <h2 id='outcome' className='label'>
                  Outcome
                </h2>
                <p className='mt-4 font-semibold tracking-[-0.035em] text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.25]'>{w.outcome}</p>
                {w.link && (
                  <a
                    href={w.link.href}
                    target='_blank'
                    rel='noopener'
                    className='pill group mt-8'>
                    {w.link.label} <span className='arrow'>↗</span>
                  </a>
                )}
              </section>
            </div>
          </div>
        </article>

        {postsForCase(w.slug).length > 0 && (
          <section aria-labelledby='articles' className='mt-32 border-t border-line pt-10'>
            <h2 id='articles' className='h-section'>
              Articles about this work
            </h2>
            <ul className='mt-8 divide-y divide-line border-y border-line'>
              {postsForCase(w.slug).map((post) => (
                <li key={post.slug}>
                  <Link href={`/writing/${post.slug}`} className='group block py-5'>
                    <span className='block text-[18px] leading-snug text-ink group-hover:text-accent'>{post.title}</span>
                    <span className='mt-1 block text-[14px] leading-[1.6] text-ink-2'>{post.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby='related' className='mt-20 border-t border-line pt-10'>
          <h2 id='related' className='h-section'>
            Related case studies
          </h2>
          <div className='mt-8 grid gap-5 md:grid-cols-3'>
            {relatedCaseStudies(w.slug).map((r) => (
              <ProjectCover key={r.slug} w={r} />
            ))}
          </div>
        </section>

        <nav aria-label='Next case study' className='mt-20 border-t border-line pt-8'>
          <p className='label'>Next case study</p>
          <Link href={`/work/${next.slug}`} className='group mt-4 block'>
            <span className='h-sub block transition-colors group-hover:text-accent'>
              {next.title} <span className='arrow'>↗</span>
            </span>
          </Link>
        </nav>
      </main>
      </div>
    </>
  )
}
