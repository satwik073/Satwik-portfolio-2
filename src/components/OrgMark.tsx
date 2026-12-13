import TechIcon from './TechIcon'

/** Official marks, fetched from each organisation's own site (Infosys via Simple Icons, CC0). */
const MARKS: Record<string, { src: string; pad?: boolean }> = {
  WizCommerce: { src: '/logos/wizcommerce-icon.png' },
  Infosys: { src: '/logos/infosys.svg', pad: true },
  Chitkara: { src: '/logos/chitkara-icon.png' },
  'Chitkara University': { src: '/logos/chitkara-icon.png' },
  Springer: { src: '/logos/springer.svg', pad: true },
}

export const WORDMARKS = [
  { name: 'WizCommerce', src: '/logos/wizcommerce.svg', w: 191, h: 24, height: 22 },
  { name: 'Infosys', src: '/logos/infosys.svg', w: 24, h: 24, height: 64 },
  { name: 'Springer', src: '/logos/springer.svg', w: 75, h: 20, height: 26 },
  { name: 'Chitkara University', src: '/logos/chitkara.svg', w: 180, h: 61, height: 34 },
] as const

/**
 * Square logo tile for an organisation. Falls back to the "SK" monogram for
 * independent / side projects.
 */
export default function OrgMark({ org, slug = '', size = 36, className = '' }: { org: string; slug?: string; size?: number; className?: string }) {
  const project = slug.includes('arobix') ? 'Arobix' : slug.includes('flux') ? 'Flux' : ''
  if (project)
    return (
      <span
        aria-hidden
        style={{ width: size, height: size, borderRadius: Math.round(size * 0.28) }}
        className={`inline-flex shrink-0 items-center justify-center bg-white ring-1 ring-black/[0.07] ${className}`}>
        <TechIcon name={project} size={Math.round(size * 0.58)} />
      </span>
    )
  const m = MARKS[org]
  const radius = Math.round(size * 0.28)
  if (!m)
    return (
      <span
        aria-hidden
        style={{ width: size, height: size, borderRadius: radius, fontSize: Math.round(size * 0.34) }}
        className={`inline-flex shrink-0 items-center justify-center bg-ink font-bold tracking-[-0.02em] text-paper ${className}`}>
        SK
      </span>
    )
  return (
    <span
      aria-hidden
      style={{ width: size, height: size, borderRadius: radius, padding: m.pad ? Math.round(size * 0.14) : 0 }}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden bg-white ring-1 ring-black/[0.07] ${className}`}>
      <img src={m.src} alt='' width={size} height={size} loading='lazy' decoding='async' className='h-full w-full object-contain' />
    </span>
  )
}
