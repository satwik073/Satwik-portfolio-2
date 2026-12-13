import Link from 'next/link'
import TechIcon from '@/components/TechIcon'
import JsonLd from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import { PUBLISHED_POSTS as ALL_POSTS } from '@/content/writing'
import { absoluteUrl } from '@/content/profile'
import { graph, pageMetadata, webPageSchema } from '@/lib/seo'
import { TOPIC_HUBS } from '@/content/writing-utils'

// Newest first, so fresh articles lead the index.
const PUBLISHED_POSTS = [...ALL_POSTS].sort((a, b) => b.published.localeCompare(a.published))

const TITLE = 'Writing — Engineering Notes'
const DESCRIPTION = 'In-depth engineering articles by Satwik Kanhere on Next.js, React, Ag-Grid, FastAPI and web performance, drawn from production work.'

const base = pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/writing' })
// Until the first article is published, keep the empty index out of search results.
export const metadata = PUBLISHED_POSTS.length ? base : { ...base, robots: { index: false, follow: true } }
export const dynamic = 'force-static'

const fmt = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export default function WritingPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: '/writing',
            name: `${TITLE} — Satwik Kanhere`,
            description: DESCRIPTION,
            type: 'CollectionPage',
            crumbs: [
              { name: 'Home', path: '/' },
              { name: 'Writing', path: '/writing' },
            ],
          }),
          {
            '@type': 'ItemList',
            itemListElement: PUBLISHED_POSTS.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: absoluteUrl(`/writing/${p.slug}`),
              name: p.title,
            })),
          },
        )}
      />
      <main id='main'>
        <PageHero
          eyebrow='Writing'
          title='Engineering notes'
          lede='Long-form write-ups of problems I’ve solved in production — what worked, what didn’t, and the code.'
        />
        <div className='wrap max-w-[960px]'>
          {TOPIC_HUBS.length > 0 && (
            <nav aria-label='Topics' className='mb-10 flex flex-wrap items-center gap-2'>
              <span className='label mr-2'>Topics</span>
              {TOPIC_HUBS.map((h) => (
                <Link key={h.slug} href={`/writing/topic/${h.slug}`} className='chip hover:border-ink hover:text-ink'>
                  {h.tag}
                </Link>
              ))}
            </nav>
          )}
          {PUBLISHED_POSTS.length === 0 ? (
            <p className='rounded-[18px] border border-line p-8 text-center text-[16px] text-ink-2'>The first articles are on their way.</p>
          ) : (
            <ol className='border-b border-line'>
              {PUBLISHED_POSTS.map((p) => (
                <li key={p.slug} className='border-t border-line'>
                  <Link href={`/writing/${p.slug}`} className='row-fill group -mx-4 block px-4 py-8'>
                    <article>
                      <p className='text-[13px] text-ink-2'>
                        <time dateTime={p.published}>{fmt(p.published)}</time> ·{' '}
                        <span className='ml-1 inline-flex translate-y-[2px] items-center gap-1.5'>
                          {p.tags.slice(0, 3).map((t) => (
                            <TechIcon key={t} name={t} />
                          ))}
                        </span>{' '}
                        {p.tags.slice(0, 3).join(' · ')}
                      </p>
                      <h2 className='mt-3 font-semibold tracking-[-0.035em] text-[clamp(1.5rem,2.4vw,2rem)] leading-tight group-hover:text-accent'>
                        {p.title}
                      </h2>
                      <p className='mt-3 max-w-[70ch] text-[16px] leading-[1.65] text-ink-2'>{p.description}</p>
                    </article>
                  </Link>
                </li>
              ))}
            </ol>
          )}
        </div>
      </main>
    </>
  )
}
