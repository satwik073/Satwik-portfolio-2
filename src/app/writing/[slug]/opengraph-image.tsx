import { OG_SIZE, ogImage } from '@/lib/og'
import { POSTS, getPost } from '@/content/writing'

export const alt = 'Article by Satwik Kanhere'
export const size = OG_SIZE
export const contentType = 'image/png'

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = getPost((await params).slug)
  return ogImage({ eyebrow: 'Engineering notes', title: p?.title ?? 'Article', footer: p?.tags.slice(0, 3).join(' · ') })
}
