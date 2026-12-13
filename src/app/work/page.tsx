import JsonLd from '@/components/JsonLd'
import PageHero from '@/components/PageHero'
import ProjectCover from '@/components/ProjectCover'
import { WORK } from '@/content/work'
import { absoluteUrl } from '@/content/profile'
import { graph, pageMetadata, webPageSchema } from '@/lib/seo'

const TITLE = 'Work & Case Studies'
const DESCRIPTION =
  'Case studies by Satwik Kanhere, software engineer in Bengaluru: Ag-Grid SSRM for 500K+ records, a PIM for 100K+ SKUs, a PHP-to-Next.js migration and more.'

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/work', image: '/work/opengraph-image' })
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
      <main id='main'>
        <PageHero
          eyebrow={`${WORK.length} case studies`}
          title='Work'
          lede='Production systems I’ve built at WizCommerce, plus products of my own. Each case study covers the problem, what I built, and the result.'
        />
        <div className='wrap grid gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3'>
          {WORK.map((w) => (
            <ProjectCover key={w.slug} w={w} headingLevel='h2' />
          ))}
        </div>
      </main>
    </>
  )
}
