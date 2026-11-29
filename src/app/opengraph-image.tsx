import { OG_SIZE, ogImage } from '@/lib/og'
import { PROFILE } from '@/content/profile'

export const alt = `${PROFILE.name} — Software Engineer in Bengaluru`
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({ eyebrow: 'Software Engineer', title: PROFILE.name, footer: PROFILE.headline })
}
