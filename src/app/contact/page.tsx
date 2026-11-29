import JsonLd from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import ContactForm from '@/components/ContactForm'
import { PROFILE, SOCIALS } from '@/content/profile'
import { graph, pageMetadata, webPageSchema } from '@/lib/seo'

const TITLE = 'Contact Satwik Kanhere — Software Engineer, Bengaluru'
const DESCRIPTION =
  'Contact Satwik Kanhere, software engineer in Bengaluru, for full-time, contract or collaboration work in Next.js, React, TypeScript and FastAPI.'

export const metadata = pageMetadata({ title: TITLE, absoluteTitle: true, description: DESCRIPTION, path: '/contact', image: '/contact/opengraph-image' })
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
      <main id='main'>
        <PageHero
          eyebrow={
            <span className='inline-flex items-center gap-2'>
              <span className='pulse-dot' aria-hidden /> {PROFILE.status}
            </span>
          }
          title='Contact'
          lede='I’m a software engineer in Bengaluru, currently SDE 1 at WizCommerce, and open to full-time Software Engineer, frontend and full-stack roles — on-site in Bengaluru, hybrid or remote. I also take on contract work in Next.js, React, TypeScript and FastAPI. Send a note about the role, team or project and I’ll get back to you.'
        />

        <div className='wrap grid gap-16 lg:grid-cols-12'>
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
                    <span className='truncate text-[13px] text-ink-2 transition-colors group-hover:text-accent'>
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
