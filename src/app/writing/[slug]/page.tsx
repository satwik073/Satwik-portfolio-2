import Link from 'next/link'
import TechIcon from '@/components/TechIcon'
import CodeBlock from '@/components/CodeBlock'
import { notFound } from 'next/navigation'
import JsonLd from '@/components/JsonLd'
import ProjectCover from '@/components/ProjectCover'
import AuthorBox from '@/components/AuthorBox'
import { hubForTag, readingMinutes, wordCount } from '@/content/writing-utils'
import { PROFILE } from '@/content/profile'
import { POSTS, getPost, relatedPosts, type Block } from '@/content/writing'
import { getCaseStudy } from '@/content/work'
import { blogPostingSchema, breadcrumbSchema, graph, pageMetadata } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug)
  if (!p) return {}
  // Articles compete on technical searches, so the title is pure topic (no name suffix) to fit Google's ~60 chars.
  const meta = pageMetadata({ title: p.seoTitle, absoluteTitle: true, description: p.description, path: `/writing/${p.slug}`, type: 'article', image: `/writing/${p.slug}/opengraph-image` })
  // Drafts are reachable for review but never indexed.
  return p.draft ? { ...meta, robots: { index: false, follow: false } } : meta
}

const fmt = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug)
  if (!p) notFound()
  const related = p.relatedCase ? getCaseStudy(p.relatedCase) : undefined
  const toc = p.body.filter((b): b is Extract<Block, { type: 'h2' }> => b.type === 'h2')

  return (
    <>
      {!p.draft && (
        <JsonLd
          data={graph(
            { ...blogPostingSchema(p), wordCount: wordCount(p), timeRequired: `PT${readingMinutes(p)}M` },
            breadcrumbSchema([
              { name: 'Home', path: '/' },
              { name: 'Writing', path: '/writing' },
              { name: p.title, path: `/writing/${p.slug}` },
            ])
          )}
        />
      )}
      <div className='relative isolate overflow-hidden'>
        <main id='main' className='wrap pt-10'>
          {p.draft && (
            <p role='status' className='mb-8 rounded-[18px] border border-accent/40 bg-accent/10 px-5 py-3 text-[14px] text-ink'>
              Draft — not indexed or listed. Review it, then set <code>draft: false</code> in src/content/writing.ts to publish.
            </p>
          )}
          <nav aria-label='Breadcrumb' className='label mx-auto max-w-[760px]'>
            <ol className='flex flex-wrap gap-2'>
              <li>
                <Link href='/' className='link'>
                  Home
                </Link>{' '}
                /
              </li>
              <li>
                <Link href='/writing' className='link'>
                  Writing
                </Link>{' '}
                /
              </li>
            </ol>
          </nav>

          <article className='mx-auto mt-10 max-w-[760px]'>
            <header>
              <h1 className='text-balance text-[clamp(2.4rem,4.6vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.05em]'>{p.title}</h1>
              <p className='lede mt-6'>{p.description}</p>
              <p className='mt-6 text-[14px] text-ink-2'>
                By{' '}
                <Link href='/about' className='link text-ink' rel='author'>
                  {PROFILE.name}
                </Link>{' '}
                · <time dateTime={p.published}>{fmt(p.published)}</time> · {readingMinutes(p)} min read
                {p.updated !== p.published && (
                  <>
                    {' '}
                    · Updated <time dateTime={p.updated}>{fmt(p.updated)}</time>
                  </>
                )}
              </p>
              <ul className='mt-5 flex flex-wrap gap-1.5' aria-label='Topics'>
                {p.tags.map((t) => {
                  const hub = hubForTag(t)
                  return (
                    <li key={t}>
                      {hub ? (
                        <Link href={`/writing/topic/${hub.slug}`} className='chip hover:border-ink hover:text-ink'>
                          <TechIcon name={t} />
                          {t}
                        </Link>
                      ) : (
                        <span className='chip'>
                          <TechIcon name={t} />
                          {t}
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </header>

            {toc.length > 2 && (
              <nav aria-label='Contents' className='mt-12 rounded-[18px] border border-line p-6'>
                <p className='label'>Contents</p>
                <ol className='mt-3 space-y-1.5 text-[15px]'>
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className='link text-ink-2 hover:text-ink'>
                        {h.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            <div className='mt-12'>{p.body.map((b, i) => renderBlock(b, i))}</div>
          </article>

          <AuthorBox tags={p.tags} />

          {relatedPosts(p.slug).length > 0 && (
            <section aria-labelledby='keep-reading' className='mx-auto mt-20 max-w-[760px] border-t border-line pt-10'>
              <h2 id='keep-reading' className='h-sub'>
                Keep reading
              </h2>
              <ul className='mt-6 divide-y divide-line border-y border-line'>
                {relatedPosts(p.slug).map((r) => (
                  <li key={r.slug}>
                    <Link href={`/writing/${r.slug}`} className='group block py-5'>
                      <span className='block text-[17px] text-ink group-hover:text-accent'>{r.title}</span>
                      <span className='mt-1 block text-[14px] leading-[1.6] text-ink-2'>{r.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {related && (
            <section aria-labelledby='related-case' className='mx-auto mt-20 max-w-[760px] border-t border-line pt-10'>
              <h2 id='related-case' className='h-sub'>
                The case study behind this article
              </h2>
              <div className='mt-6'>
                <ProjectCover w={related} />
              </div>
            </section>
          )}
        </main>
      </div>
    </>
  )
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case 'p':
      return (
        <p key={i} className='mt-5 text-[17px] leading-[1.75] text-ink-2'>
          {b.text}
        </p>
      )
    case 'h2':
      return (
        <h2 key={i} id={b.id} className='mt-16 scroll-mt-28 text-[clamp(1.7rem,2.6vw,2.25rem)] font-semibold leading-[1.1] tracking-[-0.04em]'>
          {b.text}
        </h2>
      )
    case 'h3':
      return (
        <h3 key={i} className='mt-10 text-[clamp(1.25rem,1.8vw,1.5rem)] font-semibold leading-[1.2] tracking-[-0.03em]'>
          {b.text}
        </h3>
      )
    case 'ul':
      return (
        <ul key={i} className='mt-5 list-disc space-y-2 pl-5 text-[17px] leading-[1.7] text-ink-2 marker:text-ink-2'>
          {b.items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      )
    case 'code':
      return (
        <CodeBlock key={i} code={b.code} lang={b.lang} />
      )
    case 'note':
      return (
        <p key={i} className='mt-6 rounded-[18px] border-l-2 border-accent bg-paper-2 px-5 py-4 text-[15px] text-ink'>
          {b.text}
        </p>
      )
  }
}
