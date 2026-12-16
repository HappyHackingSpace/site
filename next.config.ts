import mediumPosts from './content/medium-posts.json'
import type { NextConfig } from 'next'

// The old events, hackathons and assets sites now live here. Their domains
// point at this project, and their old links land on the matching page.
const SITE = 'https://happyhacking.space'
const onHost = (host: string, routes: [string, string][]) =>
  routes.map(([source, destination]) => ({
    source,
    destination: SITE + destination,
    has: [{ type: 'host' as const, value: `${host}.happyhacking.space` }],
    permanent: true
  }))
// The blog used to be on Medium at happyhackingspace.blog. Medium post URLs end in
// a post id, which maps to the same post here; anything else lands on the blog.
const blogHosts = ['happyhackingspace.blog', 'www.happyhackingspace.blog']
const fromMedium = blogHosts.flatMap(host => [
  ...Object.entries(mediumPosts).map(([id, slug]) => ({
    source: `/:post(.*-${id})`,
    destination: `${SITE}/blog/${slug}`,
    has: [{ type: 'host' as const, value: host }],
    permanent: true
  })),
  { source: '/:path*', destination: `${SITE}/blog`, has: [{ type: 'host' as const, value: host }], permanent: true }
])

const oldSubdomains = [
  ...onHost('events', [
    ['/api/events.ics', '/events.ics'],
    ['/:page(past|data|ama-success|events)', '/events'],
    ['/api/:path*', '/events'],
    ['/:slug', '/events/:slug'],
    ['/', '/events']
  ]),
  ...onHost('hackathons', [['/:path*', '/hackathons']]),
  ...onHost('assets', [['/:path*', '/brand']])
]

const nextConfig: NextConfig = {
  cacheComponents: true,
  // GitHub data: refreshed hourly (or every ten minutes for live activity, since each refresh rebuilds every page showing it), and the
  // last good answer is kept for a month so an outage or rate limit never empties a page.
  cacheLife: {
    github: { stale: 300, revalidate: 3600, expire: 30 * 24 * 3600 },
    githubLive: { stale: 300, revalidate: 600, expire: 30 * 24 * 3600 },
    // After a failed or still-computing GitHub answer. Retrying every minute rebuilt the home page every minute.
    githubRetry: { stale: 300, revalidate: 600, expire: 3600 }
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
    // Host rules first: the old subdomains reuse paths like /past that also redirect here.
    const paths = [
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
      ['/manifesto', '/philosophy'],
      ['/bagis', '/philanthropy'],
      ['/github', 'https://github.com/HappyHackingSpace']
    ].map(([source, destination]) => ({ source, destination, permanent: true }))
    return [...fromMedium, ...oldSubdomains, ...paths]
  },
  images: {
    // Vercel's image optimization quota runs out and then answers 402, which blanks every photo not yet cached. Serve the files as they are.
    unoptimized: true,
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
