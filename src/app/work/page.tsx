import JsonLd from '@/components/JsonLd'
import WorkIndex from '@/components/WorkIndex'
import { WORK } from '@/content/work'
import { absoluteUrl } from '@/content/profile'
import { graph, pageMetadata, webPageSchema } from '@/lib/seo'

const TITLE = 'Work & Case Studies'
const DESCRIPTION =
  'Case studies by Satwik Kanhere, software engineer in Bengaluru: Ag-Grid SSRM for 500K+ records, a PIM for 100K+ SKUs, a PHP-to-Next.js migration and more.'

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/work' })
export const dynamic = 'force-static'

export default function WorkPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({
            path: '/work',
            name: `${TITLE} — Satwik Kanhere`,
            description: DESCRIPTION,
            type: 'CollectionPage',
            crumbs: [
              { name: 'Home', path: '/' },
              { name: 'Work', path: '/work' },
            ],
          }),
          {
            '@type': 'ItemList',
            name: 'Case studies by Satwik Kanhere',
            itemListElement: WORK.map((w, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: absoluteUrl(`/work/${w.slug}`),
              name: w.title,
            })),
          }
        )}
      />
      <main id='main' className='wrap pt-36'>
        <p className='label fade-in'>Index — {WORK.length} case studies</p>
        <h1 className='display mt-6 !text-[clamp(3.2rem,12vw,11rem)]'>
          <span className='mask-line'>
            <span>Selected</span>
          </span>
          <span className='mask-line'>
            <span className='serif-i'>work.</span>
          </span>
        </h1>
        <p className='lede fade-in mt-10 max-w-3xl text-ink-2'>
          Production systems I’ve built at WizCommerce, plus products of my own. Each case study covers the problem, what I
          built, and the result.
        </p>
        <div className='mt-20'>
          <WorkIndex items={WORK} headingLevel='h2' />
        </div>
      </main>
    </>
  )
}
