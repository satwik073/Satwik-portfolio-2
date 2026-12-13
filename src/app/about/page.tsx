import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import { PORTRAIT_AVIF_DATA_URI } from '@/content/portrait-inline'
import { BIO, EDUCATION, EXPERIENCE, PROFILE, SOCIALS } from '@/content/profile'
import { experienceSchema, graph, pageMetadata, webPageSchema } from '@/lib/seo'

const TITLE = 'About Satwik Kanhere — Software Engineer, Bengaluru'
const DESCRIPTION =
  'About Satwik Kanhere (Satvik Kanhere): software engineer in Bengaluru, SDE 1 at WizCommerce, B.Tech CSE from Chitkara University (9.41 CGPA), Springer author.'

export const metadata = pageMetadata({ title: TITLE, absoluteTitle: true, description: DESCRIPTION, path: '/about', type: 'profile', image: '/about/opengraph-image' })
export const dynamic = 'force-static'

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: '/about',
            name: TITLE,
            description: DESCRIPTION,
            type: 'AboutPage',
            crumbs: [
              { name: 'Home', path: '/' },
              { name: 'About', path: '/about' },
            ],
          }),
          ...experienceSchema
        )}
      />
      <main id='main'>
        <PageHero
          eyebrow='About'
          title='About Satwik'
          lede={`${PROFILE.role} in ${PROFILE.location.city}. ${PROFILE.jobTitle} at ${PROFILE.company.name}, building production web applications with ${PROFILE.headline}.`}
        />
        <div className='wrap grid gap-12 lg:grid-cols-12'>
          <div className='lg:col-span-4'>
            {/* Portrait inlined as a tiny AVIF so it paints with the HTML (it is the LCP element); JPEG fallback. */}
            <picture>
              <source type='image/avif' srcSet={PORTRAIT_AVIF_DATA_URI} />
              <img
                src={PROFILE.photo}
                alt='Satwik Kanhere, software engineer based in Bengaluru, India'
                width={256}
                height={256}
                decoding='sync'
                fetchPriority='high'
                className='aspect-square w-full max-w-[320px] rounded-[18px] object-cover'
              />
            </picture>
            <dl className='mt-8 space-y-5 text-[15px]'>
              <div>
                <dt className='label'>Now</dt>
                <dd className='mt-1'>
                  {PROFILE.jobTitle}, {PROFILE.company.name}
                </dd>
              </div>
              <div>
                <dt className='label'>Based in</dt>
                <dd className='mt-1'>
                  {PROFILE.location.city} ({PROFILE.location.altCity}), {PROFILE.location.region}, {PROFILE.location.country}
                </dd>
              </div>
              <div>
                <dt className='label'>Studied</dt>
                <dd className='mt-1'>
                  {EDUCATION.degree}, {EDUCATION.short} — {EDUCATION.grade}
                </dd>
              </div>
              <div>
                <dt className='label'>Find me</dt>
                <dd className='mt-1 flex flex-wrap gap-x-4 gap-y-1'>
                  {SOCIALS.map((s) => (
                    <a key={s.label} href={s.href} target='_blank' rel='noopener me' className='link'>
                      {s.label}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div className='lg:col-span-7 lg:col-start-6'>
            <p className='lede'>{BIO.intro}</p>
            <div className='prose-body mt-10'>
              {BIO.long.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <h2 className='h-sub mt-20'>
              Career so far
            </h2>
            <ol className='mt-8 border-b border-line'>
              {EXPERIENCE.map((e) => (
                <li key={e.company} className='grid gap-2 border-t border-line py-6 sm:grid-cols-[1fr_auto]'>
                  <div>
                    <p className='font-semibold tracking-[-0.035em] text-[21px]'>
                      {e.role} · {e.company}
                    </p>
                    <p className='text-[14px] text-ink-2'>{e.location}</p>
                  </div>
                  <p className='text-[13px] text-ink-2'>{e.dates}</p>
                </li>
              ))}
              <li className='grid gap-2 border-t border-line py-6 sm:grid-cols-[1fr_auto]'>
                <div>
                  <p className='font-semibold tracking-[-0.035em] text-[21px]'>
                    {EDUCATION.degree} · {EDUCATION.short}
                  </p>
                  <p className='text-[14px] text-ink-2'>{EDUCATION.location}</p>
                </div>
                <p className='text-[13px] text-ink-2'>{EDUCATION.dates}</p>
              </li>
            </ol>

            <div className='mt-12 flex flex-wrap gap-3'>
              <Link href='/work' className='pill pill-solid group'>
                Read the case studies <span className='arrow'>↗</span>
              </Link>
              <Link href='/resume' className='pill group'>
                Résumé <span className='arrow'>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
