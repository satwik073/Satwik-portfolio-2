import { ImageResponse } from 'next/og'
import { PROFILE } from '@/content/profile'

export const OG_SIZE = { width: 1200, height: 630 }

/**
 * Share image generated at build time — what LinkedIn, WhatsApp, X and Slack
 * show when someone pastes a link. One per page, so every case study gets its own card.
 */
export function ogImage({ eyebrow, title, footer }: { eyebrow: string; title: string; footer?: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#ffffff',
          color: '#0b0b0b',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
        }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 24, letterSpacing: 3, textTransform: 'uppercase', color: '#5d5b55' }}>
          <span>{eyebrow}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ width: 14, height: 14, borderRadius: 999, background: '#ff4f0f' }} />
            {PROFILE.location.city}, India
          </span>
        </div>
        <div style={{ display: 'flex', fontSize: title.length > 34 ? 84 : 120, fontWeight: 600, lineHeight: 0.95, letterSpacing: -5, maxWidth: 1050 }}>
          {title}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderTop: '2px solid rgba(17,17,16,0.15)', paddingTop: 28, fontSize: 30 }}>
          <span style={{ fontWeight: 600 }}>{PROFILE.name}</span>
          <span style={{ color: '#5d5b55' }}>{footer ?? 'satwik-kanhere.in'}</span>
        </div>
      </div>
    ),
    OG_SIZE
  )
}
