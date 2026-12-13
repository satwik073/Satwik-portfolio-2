import Link from 'next/link'
import TechIcon from '@/components/TechIcon'
import { notFound } from 'next/navigation'
import JsonLd from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import { absoluteUrl } from '@/content/profile'
import { TOPIC_HUBS, getHub, postsForTag, readingMinutes } from '@/content/writing-utils'
import { graph, pageMetadata, webPageSchema } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return TOPIC_HUBS.map((h) => ({ slug: h.slug }))
}

const hubTitle = (tag: string) => `${tag} Tutorials and Articles`
const hubDescription = (tag: string, count: number) =>
  `${count} in-depth ${tag} tutorials and articles with working code, by Satwik Kanhere, a software engineer in Bengaluru.`

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const hub = getHub((await params).slug)
  if (!hub) return {}
  return pageMetadata({
    title: hubTitle(hub.tag),
    absoluteTitle: true,
    description: hubDescription(hub.tag, postsForTag(hub.tag).length),
    path: `/writing/topic/${hub.slug}`,
  })
}

/** Topic hub: a written intro plus every article on the topic — a cluster page for broader searches. */
export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const hub = getHub((await params).slug)
  if (!hub) notFound()
  const posts = postsForTag(hub.tag)

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: `/writing/topic/${hub.slug}`,
            name: hubTitle(hub.tag),
            description: hubDescription(hub.tag, posts.length),
            type: 'CollectionPage',
            crumbs: [
              { name: 'Home', path: '/' },
              { name: 'Writing', path: '/writing' },
              { name: hub.tag, path: `/writing/topic/${hub.slug}` },
            ],
          }),
          {
            '@type': 'ItemList',
            name: hub.title,
            numberOfItems: posts.length,
            itemListElement: posts.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: absoluteUrl(`/writing/${p.slug}`),
              name: p.title,
            })),
          },
        )}
      />
      <main id='main'>
        <PageHero eyebrow={`${posts.length} articles`} title={hub.title} lede={hub.intro} />
        <div className='wrap max-w-[960px]'>
          <nav aria-label='Breadcrumb' className='label mb-8'>
            <Link href='/writing' className='link'>
              All writing
            </Link>{' '}
            / {hub.tag}
          </nav>
          <ol className='border-b border-line'>
            {posts.map((p) => (
              <li key={p.slug} className='border-t border-line'>
                <Link href={`/writing/${p.slug}`} className='row-fill group -mx-4 block px-4 py-7'>
                  <article>
                    <p className='text-[13px] text-ink-2'>
                      {readingMinutes(p)} min read ·{' '}
                      <span className='ml-1 inline-flex translate-y-[2px] items-center gap-1.5'>
                        {p.tags.slice(0, 3).map((t) => (
                          <TechIcon key={t} name={t} />
                        ))}
                      </span>{' '}
                      {p.tags.slice(0, 3).join(' · ')}
                    </p>
                    <h2 className='mt-2 font-semibold tracking-[-0.035em] text-[clamp(1.4rem,2.2vw,1.85rem)] leading-tight group-hover:text-accent'>
                      {p.title}
                    </h2>
                    <p className='mt-2 max-w-[70ch] text-[16px] leading-[1.65] text-ink-2'>{p.description}</p>
                  </article>
                </Link>
              </li>
            ))}
          </ol>
          <p className='mt-10 text-[15px] text-ink-2'>
            Other topics:{' '}
            {TOPIC_HUBS.filter((h) => h.slug !== hub.slug).map((h, i, arr) => (
              <span key={h.slug}>
                <Link href={`/writing/topic/${h.slug}`} className='link text-ink'>
                  {h.tag}
                </Link>
                {i < arr.length - 1 ? ' · ' : ''}
              </span>
            ))}
          </p>
        </div>
      </main>
    </>
  )
}
