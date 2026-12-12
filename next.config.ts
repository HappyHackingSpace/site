import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  // GitHub data: refreshed hourly (or every minute for live activity), and the
  // last good answer is kept for a month so an outage or rate limit never empties a page.
  cacheLife: {
    github: { stale: 300, revalidate: 3600, expire: 30 * 24 * 3600 },
    githubLive: { stale: 30, revalidate: 60, expire: 30 * 24 * 3600 }
  },
  partialPrefetching: true,
  experimental: { globalNotFound: true },
  // Lets the headless browser in Docker load dev assets for screenshots.
  allowedDevOrigins: ['host.docker.internal'],
  // Old addresses from the previous site and the satellite sites, so links in
  // the wild keep working.
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
          // Scripts are left to Next's defaults; these cover framing, plugins and form hijacking.
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'" }
        ]
      },
      {
        // SpaceAPI directories and dashboards read these from the browser.
        source: '/:file(spaceapi.json|events.ics|feed.xml|llms.txt)',
        headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }]
      }
    ]
  },
  async redirects() {
    return [
      ['/donate', '/philanthropy'],
      ['/jobs', '/support#volunteer'],
      ['/legal', '/about#legal'],
      ['/acknowledged', '/team'],
      ['/people', '/team'],
      // The old site's English copies of two posts; the Medium versions are the ones kept.
      ['/blog/bone-fractures-detection', '/blog/goruntu-isleme-ile-kemik-kiriklarinin-hizli-ve-dogru-tanisi'],
      ['/blog/deep-learning-and-feature-extraction', '/blog/derin-ogrenme-ve-ozellik-cikarimi'],
      ['/branding', '/brand'],
      ['/banner', '/brand'],
      ['/ama', '/amas'],
      ['/coc', '/conduct'],
      ['/code_of_conduct', '/conduct'],
      ['/community', '/visit'],
      ['/newsletters', '/blog'],
      ['/past', '/events'],
      ['/manifesto', '/philosophy']
    ].map(([source, destination]) => ({ source, destination, permanent: true }))
  },
  images: {
    // 70 for the dithered photos, which are re-drawn in two colours anyway.
    qualities: [70, 75],
    remotePatterns: [
      { protocol: 'https', hostname: 'github.com' },
      { protocol: 'https', hostname: '*.githubusercontent.com' },
      { protocol: 'https', hostname: 'i.ytimg.com', pathname: '/vi/**' }
    ]
  },
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' }
    }
  }
}

export default nextConfig
