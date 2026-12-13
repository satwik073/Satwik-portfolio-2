/** @type {import('next').NextConfig} */

const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,

  images: {
    formats: ['image/avif', 'image/webp'],
  },

  experimental: {
    // Inline the small global stylesheet into the HTML — no render-blocking CSS request.
    inlineCss: true,
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error'] } : false,
  },

  /*
   * Pages are fully static, so Vercel's edge caches them and purges on every
   * deploy. No custom HTML Cache-Control: a long browser max-age would keep
   * visitors on an old version after a redeploy.
   */
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          // HTTPS only, for this domain and its subdomains, for two years.
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
          // Isolate this window from cross-origin popups/openers.
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
        ],
      },
      {
        source: '/sw.js',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }],
      },
    ]
  },

  async redirects() {
    return [
      { source: '/signin', destination: '/', permanent: true },
      { source: '/signup', destination: '/', permanent: true },
      { source: '/forgot-password', destination: '/', permanent: true },
      { source: '/api/auth/:path*', destination: '/', permanent: true },
      { source: '/documentation', destination: '/', permanent: true },
      { source: '/privacy-policy', destination: '/', permanent: true },
      { source: '/terms-and-conditions', destination: '/', permanent: true },
      { source: '/humans.txt', destination: '/llms.txt', permanent: true },
      { source: '/projects/:slug', destination: '/work/:slug', permanent: true },
      { source: '/blog', destination: '/writing', permanent: true },
      { source: '/blog/:slug', destination: '/writing/:slug', permanent: true },
      { source: '/articles', destination: '/writing', permanent: true },
    ]
  },
}

export default nextConfig
