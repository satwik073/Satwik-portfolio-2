import Image from 'next/image'
import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import { BIO, EDUCATION, EXPERIENCE, PROFILE, SOCIALS } from '@/content/profile'
import { experienceSchema, graph, pageMetadata, webPageSchema } from '@/lib/seo'

const TITLE = 'About Satwik Kanhere — Software Engineer, Bengaluru'
const DESCRIPTION =
  'About Satwik Kanhere (Satvik Kanhere): software engineer in Bengaluru, SDE 1 at WizCommerce, B.Tech CSE from Chitkara University (9.41 CGPA), Springer author.'

export const metadata = pageMetadata({ title: TITLE, absoluteTitle: true, description: DESCRIPTION, path: '/about', type: 'profile' })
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
      <main id='main' className='wrap pt-36'>
        <p className='label fade-in'>About</p>
        <h1 className='mt-6 text-[clamp(2.8rem,9vw,8.5rem)] font-medium leading-[0.9] tracking-[-0.055em]'>
          <span className='mask-line'>
            <span>I build software</span>
          </span>
          <span className='mask-line'>
            <span>
              that <span className='serif-i'>holds up</span>.
            </span>
          </span>
        </h1>

        <div className='mt-20 grid gap-12 lg:grid-cols-12'>
          <div className='lg:col-span-4'>
            <Image
              src={PROFILE.photo}
              alt='Satwik Kanhere, software engineer based in Bengaluru, India'
              width={256}
              height={256}
              className='aspect-square w-full max-w-[320px] rounded-3xl object-cover grayscale'
              priority
            />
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
              Career <span className='serif-i'>so far</span>
            </h2>
            <ol className='mt-8 border-b border-line'>
              {EXPERIENCE.map((e) => (
                <li key={e.company} className='grid gap-2 border-t border-line py-6 sm:grid-cols-[1fr_auto]'>
                  <div>
                    <p className='text-[18px] font-medium'>
                      {e.role} · {e.company}
                    </p>
                    <p className='text-[14px] text-ink-2'>{e.location}</p>
                  </div>
                  <p className='font-mono text-[12px] text-ink-2'>{e.dates}</p>
                </li>
              ))}
              <li className='grid gap-2 border-t border-line py-6 sm:grid-cols-[1fr_auto]'>
                <div>
                  <p className='text-[18px] font-medium'>
                    {EDUCATION.degree} · {EDUCATION.short}
                  </p>
                  <p className='text-[14px] text-ink-2'>{EDUCATION.location}</p>
                </div>
                <p className='font-mono text-[12px] text-ink-2'>{EDUCATION.dates}</p>
              </li>
            </ol>

            <div className='mt-12 flex flex-wrap gap-3'>
              <Link href='/work' className='btn btn-solid group'>
                Read the case studies <span className='arrow'>↗</span>
              </Link>
              <Link href='/resume' className='btn group'>
                Résumé <span className='arrow'>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
