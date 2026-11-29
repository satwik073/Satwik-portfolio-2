import { OG_SIZE, ogImage } from '@/lib/og'

export const alt = 'Hire a Software Engineer in Bengaluru'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({ eyebrow: 'Contact', title: 'Hire a Software Engineer in Bengaluru', footer: 'Open to new roles' })
}
