import JsonLd from '@/components/JsonLd'
import ContactForm from '@/components/ContactForm'
import { PROFILE, SOCIALS } from '@/content/profile'
import { graph, pageMetadata, webPageSchema } from '@/lib/seo'

const TITLE = 'Contact Satwik Kanhere — Hire a Software Engineer in Bengaluru'
const DESCRIPTION =
  'Contact Satwik Kanhere, software engineer in Bengaluru, for full-time, contract or collaboration work in Next.js, React, TypeScript and FastAPI.'

export const metadata = pageMetadata({ title: TITLE, absoluteTitle: true, description: DESCRIPTION, path: '/contact' })
export const dynamic = 'force-static'

export default function ContactPage() {
  const channels = [
    { label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}` },
    { label: 'Phone', value: PROFILE.phone, href: PROFILE.phoneHref },
    ...SOCIALS.map((s) => ({ label: s.label, value: s.handle, href: s.href })),
  ]

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: '/contact',
            name: TITLE,
            description: DESCRIPTION,
            type: 'ContactPage',
            crumbs: [
              { name: 'Home', path: '/' },
              { name: 'Contact', path: '/contact' },
            ],
          })
        )}
      />
      <main id='main' className='wrap pt-36'>
        <p className='label fade-in flex items-center gap-2'>
          <span className='pulse-dot' aria-hidden /> {PROFILE.status} · {PROFILE.location.city}, IST
        </p>
        <h1 className='display mt-6 !text-[clamp(3.2rem,12vw,11rem)]'>
          <span className='mask-line'>
            <span>Say</span>
          </span>
          <span className='mask-line'>
            <span className='serif-i'>hello.</span>
          </span>
        </h1>

        <p className='lede fade-in mt-10 max-w-3xl text-ink-2'>
          I’m a software engineer in Bengaluru, currently SDE 1 at WizCommerce, and open to full-time Software Engineer,
          frontend and full-stack roles — on-site in Bengaluru, hybrid or remote. I also take on contract work in Next.js,
          React, TypeScript and FastAPI. Send a note about the role, team or project and I’ll get back to you.
        </p>

        <div className='mt-20 grid gap-16 lg:grid-cols-12'>
          <div className='lg:col-span-7'>
            <ContactForm />
          </div>
          <aside className='lg:col-span-4 lg:col-start-9'>
            <h2 className='label'>Or reach me directly</h2>
            <ul className='mt-4 border-b border-line'>
              {channels.map((c) => (
                <li key={c.label} className='border-t border-line'>
                  <a
                    href={c.href}
                    target={c.href.startsWith('http') ? '_blank' : undefined}
                    rel={c.href.startsWith('http') ? 'noopener me' : undefined}
                    className='group flex items-baseline justify-between gap-4 py-4'>
                    <span className='text-[16px]'>{c.label}</span>
                    <span className='truncate font-mono text-[12px] text-ink-2 transition-colors group-hover:text-accent'>
                      {c.value} <span className='arrow'>↗</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </main>
    </>
  )
}
