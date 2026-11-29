import Link from 'next/link'
import { notFound } from 'next/navigation'
import JsonLd from '@/components/JsonLd'
import { PROFILE } from '@/content/profile'
import { WORK, getCaseStudy } from '@/content/work'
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
      <main id='main' className='wrap pt-32'>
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
          <header className='mt-10'>
            <p className='label fade-in'>
              {String(i + 1).padStart(2, '0')} — {w.kind} · {w.org}
            </p>
            <h1 className='mt-6 text-[clamp(2.6rem,8.5vw,8rem)] font-medium leading-[0.9] tracking-[-0.055em]'>
              <span className='mask-line'>
                <span>{w.title}</span>
              </span>
            </h1>
            <p className='lede fade-in mt-10 max-w-3xl text-ink-2'>{w.description}</p>
          </header>

          <dl className='fade-in mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4'>
            <div className='bg-paper p-6'>
              <dt className='label'>Result</dt>
              <dd className='mt-4 text-[clamp(1.8rem,3.4vw,3rem)] font-medium leading-none tracking-[-0.05em] text-accent'>
                {w.metric.value}
              </dd>
              <dd className='mt-2 text-[13px] text-ink-2'>{w.metric.label}</dd>
            </div>
            <div className='bg-paper p-6'>
              <dt className='label'>Role</dt>
              <dd className='mt-4 text-[17px]'>{w.role}</dd>
            </div>
            <div className='bg-paper p-6'>
              <dt className='label'>When</dt>
              <dd className='mt-4 text-[17px]'>{w.year}</dd>
            </div>
            <div className='bg-paper p-6'>
              <dt className='label'>Stack</dt>
              <dd className='mt-4 flex flex-wrap gap-1.5'>
                {w.stack.map((s) => (
                  <span key={s} className='chip'>
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </dl>

          <div className='mt-24 grid gap-16 lg:grid-cols-12'>
            <aside className='label lg:col-span-3'>
              <p>Written by</p>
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
                  The <span className='serif-i'>problem</span>
                </h2>
                <div className='prose-body mt-6'>
                  <p>{w.context}</p>
                </div>
              </section>

              <section className='reveal mt-16' aria-labelledby='built'>
                <h2 id='built' className='h-sub'>
                  What I <span className='serif-i'>built</span>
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
                  How it <span className='serif-i'>works</span>
                </h2>
                <div className='mt-6 space-y-10'>
                  {w.approach.map((a) => (
                    <div key={a.heading}>
                      <h3 className='text-[20px] font-medium tracking-[-0.02em]'>{a.heading}</h3>
                      <div className='prose-body mt-3'>
                        <p>{a.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className='reveal mt-16 rounded-2xl bg-accent p-8 text-accent-ink sm:p-10' aria-labelledby='outcome'>
                <h2 id='outcome' className='font-mono text-[11px] uppercase tracking-[0.14em] opacity-70'>
                  Outcome
                </h2>
                <p className='mt-4 text-[clamp(1.4rem,2.8vw,2.3rem)] font-medium leading-[1.1] tracking-[-0.03em]'>{w.outcome}</p>
                {w.link && (
                  <a
                    href={w.link.href}
                    target='_blank'
                    rel='noopener'
                    className='group mt-8 inline-flex items-center gap-2 font-mono text-[14px] underline underline-offset-4'>
                    {w.link.label} <span className='arrow'>↗</span>
                  </a>
                )}
              </section>
            </div>
          </div>
        </article>

        <nav aria-label='Next case study' className='mt-32 border-t border-line pt-8'>
          <p className='label'>Next case study</p>
          <Link href={`/work/${next.slug}`} className='group mt-4 block'>
            <span className='h-section block transition-colors group-hover:text-accent'>
              {next.title} <span className='arrow'>↗</span>
            </span>
          </Link>
        </nav>
      </main>
    </>
  )
}
