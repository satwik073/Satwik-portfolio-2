import { OG_SIZE, ogImage } from '@/lib/og'

export const alt = 'About Satwik Kanhere'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({ eyebrow: 'About', title: 'About Satwik Kanhere', footer: 'Software Engineer · Bengaluru' })
}
