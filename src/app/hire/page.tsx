import Link from 'next/link'
import JsonLd from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import ContactForm from '@/components/ContactForm'
import CopyEmail from '@/components/CopyEmail'
import { CHANNELS, EDUCATION, LINKS, PROFILE, STATS } from '@/content/profile'
import { WORK } from '@/content/work'
import { graph, pageMetadata, webPageSchema } from '@/lib/seo'

const TITLE = 'Hire Satwik Kanhere — Software Engineer, Bengaluru'
const DESCRIPTION =
  'Hire Satwik Kanhere, a Software Engineer in Bengaluru (Next.js, React, TypeScript, FastAPI). Open to full-time frontend and full-stack roles, on-site or remote.'

export const metadata = pageMetadata({ title: TITLE, absoluteTitle: true, description: DESCRIPTION, path: '/hire', image: '/contact/opengraph-image' })
export const dynamic = 'force-static'

const LOOKING_FOR = [
  {
    label: 'Roles',
    items: ['Software Engineer / SDE', 'Frontend Engineer (React, Next.js)', 'Full-stack Engineer (Next.js + FastAPI / Node.js)'],
  },
  {
    label: 'Where',
    items: [`${PROFILE.location.city}, on-site`, 'Hybrid', 'Remote · IST, flexible overlap'],
  },
  {
    label: 'How',
    items: ['Full-time', 'Contract / freelance for the right project'],
  },
]

const HIGHLIGHTS = [
  'ag-grid-ssrm-500k-records',
  'pim-admin-100k-skus',
  'page-load-65-percent-faster',
  'crm-kanban-board',
].map((slug) => WORK.find((w) => w.slug === slug)!)

export default function HirePage() {
  const detail: Record<string, string> = {
    whatsapp: 'Message me',
    mail: PROFILE.email,
    phone: PROFILE.phone,
    linkedin: 'satwikkanhere0730',
    github: 'satwik073',
    x: '@satwikkanhere',
    instagram: LINKS.instagram ? `@${LINKS.instagram}` : '',
  }
  const channels = CHANNELS.map((c) => ({ label: c.label, value: detail[c.id], href: c.href }))

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: '/hire',
            name: TITLE,
            description: DESCRIPTION,
            type: 'ContactPage',
            crumbs: [
              { name: 'Home', path: '/' },
              { name: 'Hire', path: '/hire' },
            ],
          })
        )}
      />
      <main id='main'>
        <PageHero
          eyebrow={
            <span className='inline-flex items-center gap-2'>
              <span className='pulse-dot' aria-hidden /> {PROFILE.status}
            </span>
          }
          title='Hire Satwik Kanhere'
          lede={`${PROFILE.role} in ${PROFILE.location.city} with ${PROFILE.yearsExperience} years shipping enterprise products in ${PROFILE.headline}. Here’s what I’m looking for and the fastest ways to reach me.`}>
          <a href={`mailto:${PROFILE.email}?subject=Opportunity%20for%20Satwik%20Kanhere`} className='btn btn-solid'>
            Email me
          </a>
          <a href={PROFILE.resumePdf} className='btn' download>
            Download résumé
          </a>
          <a href='/satwik-kanhere.vcf' className='btn' download>
            Save contact
          </a>
        </PageHero>

        <div className='wrap space-y-24'>
          {/* What I'm looking for */}
          <section aria-labelledby='looking-for'>
            <h2 id='looking-for' className='h-section'>
              What I’m looking for
            </h2>
            <div className='mt-8 grid gap-5 md:grid-cols-3'>
              {LOOKING_FOR.map((g) => (
                <div key={g.label} className='card p-7'>
                  <h3 className='label'>{g.label}</h3>
                  <ul className='mt-4 space-y-2 text-[16px] text-ink'>
                    {g.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Why hire me */}
          <section aria-labelledby='why'>
            <h2 id='why' className='h-section'>
              Why hire me
            </h2>
            <dl className='mt-8 grid grid-cols-2 overflow-hidden rounded-[6px] border border-line lg:grid-cols-4'>
              {STATS.map((s, i) => (
                <div key={s.label} className={`flex flex-col-reverse justify-end border-line p-6 ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
                  <dt className='mt-2 text-[13px] text-ink-2'>{s.label}</dt>
                  <dd className='font-serif text-[2.4rem] leading-none'>{s.value}</dd>
                </div>
              ))}
            </dl>
            <ul className='mt-8 grid gap-3 md:grid-cols-2'>
              {HIGHLIGHTS.map((w) => (
                <li key={w.slug}>
                  <Link href={`/work/${w.slug}`} className='card group flex items-center justify-between gap-6 p-6'>
                    <span>
                      <span className='block text-[17px] text-ink'>{w.title}</span>
                      <span className='mt-1 block text-[14px] text-ink-2'>{w.stack.slice(0, 3).join(' · ')}</span>
                    </span>
                    <span className='arrow text-ink-2 group-hover:text-ink'>↗</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className='mt-6 text-[15px] text-ink-2'>
              {EDUCATION.degree}, {EDUCATION.short} ({EDUCATION.grade}) · Springer-published author ·{' '}
              <Link href='/work' className='link text-ink'>
                all case studies
              </Link>{' '}
              ·{' '}
              <Link href='/writing' className='link text-ink'>
                engineering writing
              </Link>
            </p>
          </section>

          {/* Reach me */}
          <section aria-labelledby='reach' className='grid gap-14 lg:grid-cols-12'>
            <div className='lg:col-span-4'>
              <h2 id='reach' className='h-section'>
                Reach me directly
              </h2>
              <p className='mt-4 text-[15px] leading-[1.7] text-ink-2'>Pick whatever is easiest — I usually reply within a day.</p>
              <ul className='mt-8 border-b border-line'>
                {channels.map((c) => (
                  <li key={c.label} className='border-t border-line'>
                    <a
                      href={c.href}
                      {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener me' } : {})}
                      className='group flex items-baseline justify-between gap-4 py-4'>
                      <span className='text-[16px]'>{c.label}</span>
                      <span className='truncate text-[14px] text-ink-2 group-hover:text-ink'>
                        {c.value} <span className='arrow'>↗</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className='mt-6 flex flex-wrap gap-3'>
                <CopyEmail />
                <a href='/satwik-kanhere.vcf' className='btn' download>
                  Save contact (.vcf)
                </a>
              </div>
            </div>
            <div className='lg:col-span-7 lg:col-start-6'>
              <h2 className='h-sub'>Or send the role details</h2>
              <p className='mt-2 text-[15px] text-ink-2'>Company, role and a line about the team is plenty.</p>
              <div className='mt-8'>
                <ContactForm submitLabel='Send opportunity' />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  )
}
