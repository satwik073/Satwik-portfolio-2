import { OG_SIZE, ogImage } from '@/lib/og'

export const alt = 'Work & case studies'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({ eyebrow: 'Case studies', title: 'Work & case studies', footer: '9 production case studies' })
}
