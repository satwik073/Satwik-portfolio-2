import { OG_SIZE, ogImage } from '@/lib/og'
import { WORK, getCaseStudy } from '@/content/work'

export const alt = 'Case study by Satwik Kanhere'
export const size = OG_SIZE
export const contentType = 'image/png'

export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const w = getCaseStudy((await params).slug)
  return ogImage({
    eyebrow: w ? `Case study · ${w.org}` : 'Case study',
    title: w?.title ?? 'Case study',
    footer: w ? `${w.metric.value} — ${w.metric.label}` : undefined,
  })
}
