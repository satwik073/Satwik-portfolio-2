import Link from 'next/link'
import TechIcon from '@/components/TechIcon'
import JsonLd from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import ContactForm from '@/components/ContactForm'
import CopyEmail from '@/components/CopyEmail'
import { CHANNELS, EDUCATION, EXPERIENCE, LINKS, PROFILE, STATS } from '@/content/profile'
import { PUBLISHED_POSTS } from '@/content/writing'
import { WORK } from '@/content/work'
import { ROLES } from '@/content/roles'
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
    items: [`${PROFILE.location.city}, on-site`, 'Hybrid', 'Remote, worldwide · IST with overlap for EU and US teams'],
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

/** The 30-second scan a recruiter needs before forwarding a profile. */
const AT_A_GLANCE: { k: string; v: string; href?: string }[] = [
  { k: 'Current role', v: `${PROFILE.jobTitle}, ${PROFILE.company.name}` },
  { k: 'Experience', v: `${PROFILE.yearsExperience} years building production web apps` },
  { k: 'Based in', v: `${PROFILE.location.city}, India · IST` },
  { k: 'Open to', v: 'Full-time · on-site, hybrid or remote' },
  { k: 'Core stack', v: EXPERIENCE[0].stack.join(', ') },
  { k: 'Education', v: `${EDUCATION.degree}, ${EDUCATION.short} (${EDUCATION.grade})` },
  { k: 'Résumé', v: 'Download PDF', href: PROFILE.resumePdf },
  { k: 'Response time', v: 'Usually within a day' },
]

/** For engineering leaders: what I add to a team, each backed by shipped work. */
const STRENGTHS = [
  {
    title: 'Builds from zero to one',
    text: 'Built the PIM admin for 100K+ SKU catalogs and a real-time CRM Kanban board from scratch, across three enterprise products.',
    href: '/work/pim-admin-100k-skus',
  },
  {
    title: 'Handles scale and speed',
    text: 'Ag-Grid server-side workflows over 500K+ records, and a 65% faster page load across 80+ enterprise clients.',
    href: '/work/ag-grid-ssrm-500k-records',
  },
  {
    title: 'Modernises legacy safely',
    text: 'Moved core flows of a legacy PHP/WordPress platform to Next.js one flow at a time, without a big-bang rewrite.',
    href: '/work/php-wordpress-to-nextjs-migration',
  },
  {
    title: 'Works across the stack',
    text: 'Next.js and React front ends on FastAPI and Node.js back ends, with REST APIs, SQL and MongoDB.',
    href: '/resume',
  },
  {
    title: 'Keeps a team moving',
    text: 'Scrum Master for a 9-member Agile team at Infosys across 4 sprint milestones: standups, code reviews and delivery tracking.',
    href: '/about',
  },
  {
    title: 'Explains clearly in writing',
    text: `${PUBLISHED_POSTS.length} in-depth engineering articles and a Springer-published paper — useful for design docs, reviews and onboarding.`,
    href: '/writing',
  },
]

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
          <a href={`mailto:${PROFILE.email}?subject=Opportunity%20for%20Satwik%20Kanhere`} className='pill pill-solid'>
            Email me
          </a>
          <a href={PROFILE.resumePdf} className='pill' download>
            Download résumé
          </a>
          <a href='/satwik-kanhere.vcf' className='pill' download>
            Save contact
          </a>
        </PageHero>

        <div className='wrap space-y-24'>
          {/* At a glance — for recruiters */}
          <section aria-labelledby='glance'>
            <h2 id='glance' className='h-section'>
              At a glance
            </h2>
            <dl className='mt-8 grid overflow-hidden rounded-[18px] border border-line sm:grid-cols-2'>
              {AT_A_GLANCE.map((r, i) => (
                <div key={r.k} className={`flex flex-col gap-1 border-line p-5 ${i > 0 ? 'border-t' : ''} ${i === 1 ? 'sm:border-t-0' : ''} ${i % 2 ? 'sm:border-l' : ''}`}>
                  <dt className='text-[13px] text-ink-2'>{r.k}</dt>
                  <dd className='text-[16px] text-ink'>
                    {r.href ? (
                      <a href={r.href} download className='link'>
                        {r.v}
                      </a>
                    ) : (
                      r.v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* For engineering leaders */}
          <section aria-labelledby='bring'>
            <h2 id='bring' className='h-section'>
              What I bring to a team
            </h2>
            <ul className='mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3'>
              {STRENGTHS.map((st) => (
                <li key={st.title}>
                  <Link href={st.href} className='card group flex h-full flex-col p-7'>
                    <h3 className='text-[18px] text-ink'>{st.title}</h3>
                    <p className='mt-3 text-[15px] leading-[1.65] text-ink-2'>{st.text}</p>
                    <span className='mt-auto pt-5 text-[14px] text-ink-2 group-hover:text-ink'>
                      See the work <span className='arrow'>↗</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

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
                      <li key={it} className='flex items-center gap-2.5'>
                        <TechIcon name={it} size={16} />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <nav aria-label='Roles' className='-mt-14'>
            <p className='text-[15px] leading-[1.8] text-ink-2'>
              Hiring for a specific title?{' '}
              {ROLES.map((r, i) => (
                <span key={r.slug}>
                  <Link href={`/hire/${r.slug}`} className='link text-ink'>
                    {r.title}
                  </Link>
                  {i < ROLES.length - 1 ? ' · ' : ''}
                </span>
              ))}
            </p>
          </nav>

          {/* Why hire me */}
          <section aria-labelledby='why'>
            <h2 id='why' className='h-section'>
              Why hire me
            </h2>
            <dl className='mt-8 grid grid-cols-2 overflow-hidden rounded-[18px] border border-line lg:grid-cols-4'>
              {STATS.map((s, i) => (
                <div key={s.label} className={`flex flex-col-reverse justify-end border-line p-6 ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
                  <dt className='mt-2 text-[13px] text-ink-2'>{s.label}</dt>
                  <dd className='font-semibold tracking-[-0.035em] text-[2.4rem] leading-none'>{s.value}</dd>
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
                <a href='/satwik-kanhere.vcf' className='pill' download>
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
