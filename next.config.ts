import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Lets the headless browser in Docker load dev assets for screenshots.
  allowedDevOrigins: ['host.docker.internal'],
  // Old addresses from the previous site and the satellite sites, so links in
  // the wild keep working.
  async redirects() {
    return [
      ['/philanthropy', '/support'],
      ['/donate', '/support'],
      ['/jobs', '/support#volunteer'],
      ['/legal', '/about#legal'],
      ['/acknowledged', '/team'],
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
