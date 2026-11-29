import { OG_SIZE, ogImage } from '@/lib/og'

export const alt = 'Satwik Kanhere — Résumé'
export const size = OG_SIZE
export const contentType = 'image/png'

export default function Image() {
  return ogImage({ eyebrow: 'Résumé', title: 'Satwik Kanhere — Résumé', footer: 'Next.js · React · TypeScript · FastAPI' })
}
