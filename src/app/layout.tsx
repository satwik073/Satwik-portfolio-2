import './globals.css'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Analytics } from '@vercel/analytics/next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import Interactions from '@/components/Interactions'
import HireDock from '@/components/HireDock'
import CommandPalette from '@/components/CommandPalette'
import { BIO, PROFILE, SITE_URL } from '@/content/profile'
import { GOOGLE_SITE_VERIFICATION, graph, personSchema, websiteSchema } from '@/lib/seo'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap', weight: '400' })
const instrument = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
  weight: '400',
  style: 'italic',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#0b0c0b' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0c0b' },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — Software Engineer in Bengaluru`,
    template: `%s · ${PROFILE.name}`,
  },
  description: BIO.short,
  applicationName: PROFILE.name,
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  alternates: { canonical: SITE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: { siteName: PROFILE.name, locale: 'en_IN', type: 'website' },
  twitter: { card: 'summary_large_image', creator: '@satwikkanhere' },
  verification: { google: GOOGLE_SITE_VERIFICATION },
  manifest: '/manifest.json',
  icons: {
    icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/icon-192.png', type: 'image/png', sizes: '192x192' }],
    apple: '/apple-touch-icon.png',
  },
  other: {
    'geo.region': PROFILE.location.regionCode,
    'geo.placename': `${PROFILE.location.city}, ${PROFILE.location.country}`,
    'geo.position': `${PROFILE.location.lat};${PROFILE.location.lng}`,
    ICBM: `${PROFILE.location.lat}, ${PROFILE.location.lng}`,
  },
}

/** Applies the saved theme before first paint — no flash of the wrong colours. */
/** Dark "control room" is the default; a saved light preference is applied before first paint. */
const THEME_BOOT = `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang='en-IN'
      suppressHydrationWarning
      className={`dark ${geist.variable} ${geistMono.variable} ${instrument.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <link rel='alternate' type='text/plain' href='/llms.txt' title='llms.txt' />
      </head>
      <body>
        <JsonLd data={graph(personSchema, websiteSchema)} />
        <a
          href='#main'
          className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper'>
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <HireDock />
        <CommandPalette />
        <Interactions />
        <div aria-hidden className='grain' />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}
