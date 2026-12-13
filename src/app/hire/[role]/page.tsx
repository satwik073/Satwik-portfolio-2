import Link from 'next/link'
import { notFound } from 'next/navigation'
import JsonLd from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import { PROFILE, absoluteUrl } from '@/content/profile'
import { ROLES, getRole } from '@/content/roles'
import { WORK } from '@/content/work'
import { postsForTag, readingMinutes } from '@/content/writing-utils'
import { graph, pageMetadata, webPageSchema } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return ROLES.map((r) => ({ role: r.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ role: string }> }) {
  const role = getRole((await params).role)
  if (!role) return {}
  return pageMetadata({
    title: role.seoTitle,
    absoluteTitle: true,
    description: role.description,
    path: `/hire/${role.slug}`,
    image: '/contact/opengraph-image',
  })
}

/** A role page: why Satwik fits this job title, with the work and writing that prove it. */
export default async function RolePage({ params }: { params: Promise<{ role: string }> }) {
  const role = getRole((await params).role)
  if (!role) notFound()

  const cases = role.cases.map((slug) => WORK.find((w) => w.slug === slug)).filter((w) => w !== undefined)
  const seen = new Set<string>()
  const posts = role.tags
    .flatMap((t) => postsForTag(t))
    .filter((p) => (seen.has(p.slug) ? false : (seen.add(p.slug), true)))
    .slice(0, 6)
  const path = `/hire/${role.slug}`
  const subject = encodeURIComponent(`${role.title} opportunity for Satwik Kanhere`)

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path,
            name: role.seoTitle,
            description: role.description,
            type: 'ProfilePage',
            crumbs: [
              { name: 'Home', path: '/' },
              { name: 'Hire', path: '/hire' },
              { name: role.title, path },
            ],
          }),
          {
            '@type': 'ItemList',
            name: `${role.title} work by ${PROFILE.name}`,
            itemListElement: cases.map((w, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: absoluteUrl(`/work/${w.slug}`),
              name: w.title,
            })),
          }
        )}
      />
      <main id='main'>
        <PageHero
          eyebrow={
            <span className='inline-flex items-center gap-2'>
              <span className='pulse-dot' aria-hidden /> {PROFILE.status} · {role.title}
            </span>
          }
          title={`Hire a ${role.title} in ${PROFILE.location.city}`}
          lede={`${PROFILE.name} — ${role.title} (${role.aliases.slice(0, 2).join(', ')}) with ${PROFILE.yearsExperience} years of production experience. Based in ${PROFILE.location.city} (IST), open to on-site, hybrid or remote roles worldwide.`}>
          <a href={`mailto:${PROFILE.email}?subject=${subject}`} className='pill pill-solid'>
            Email me about a role
          </a>
          <a href={PROFILE.resumePdf} className='pill' download>
            Download résumé
          </a>
          <Link href='/contact' className='pill'>
            Send role details
          </Link>
        </PageHero>

        <div className='wrap max-w-[1080px] space-y-20'>
          <section aria-labelledby='fit'>
            <h2 id='fit' className='h-section'>
              Why I fit a {role.title} role
            </h2>
            <div className='mt-6 max-w-[70ch] space-y-4 text-[17px] leading-[1.75] text-ink-2'>
              {role.pitch.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className='mt-8 flex flex-wrap gap-2' aria-label='Relevant skills'>
              {role.skills.map((s) => (
                <li key={s} className='rounded-full border border-line px-3 py-1.5 text-[14px] text-ink'>
                  {s}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby='work'>
            <h2 id='work' className='h-section'>
              Relevant work
            </h2>
            <ul className='mt-8 grid gap-4 md:grid-cols-2'>
              {cases.map((w) => (
                <li key={w.slug}>
                  <Link href={`/work/${w.slug}`} className='card group flex h-full flex-col p-7'>
                    <span className='text-[13px] text-ink-2'>
                      {w.org} · {w.kind}
                    </span>
                    <span className='mt-2 text-[18px] text-ink'>{w.title}</span>
                    <span className='mt-3 font-semibold tracking-[-0.035em] text-[1.8rem] leading-none'>{w.metric.value}</span>
                    <span className='mt-1 text-[14px] text-ink-2'>{w.metric.label}</span>
                    <span className='mt-auto pt-5 text-[14px] text-ink-2 group-hover:text-ink'>
                      {w.stack.slice(0, 4).join(' · ')} <span className='arrow'>↗</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {posts.length > 0 && (
            <section aria-labelledby='writing'>
              <h2 id='writing' className='h-section'>
                I write about this
              </h2>
              <ol className='mt-6 border-b border-line'>
                {posts.map((p) => (
                  <li key={p.slug} className='border-t border-line'>
                    <Link href={`/writing/${p.slug}`} className='group flex items-baseline justify-between gap-6 py-4'>
                      <span className='text-[16px] text-ink group-hover:text-accent'>{p.title}</span>
                      <span className='shrink-0 text-[13px] text-ink-2'>{readingMinutes(p)} min</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section aria-labelledby='other' className='border-t border-line pt-10'>
            <h2 id='other' className='label'>
              Also open to
            </h2>
            <p className='mt-4 text-[16px] leading-[1.8]'>
              {ROLES.filter((r) => r.slug !== role.slug).map((r, i, arr) => (
                <span key={r.slug}>
                  <Link href={`/hire/${r.slug}`} className='link text-ink'>
                    {r.title}
                  </Link>
                  {i < arr.length - 1 ? ' · ' : ''}
                </span>
              ))}{' '}
              ·{' '}
              <Link href='/hire' className='link text-accent'>
                Everything a recruiter needs →
              </Link>
            </p>
          </section>
        </div>
      </main>
    </>
  )
}
