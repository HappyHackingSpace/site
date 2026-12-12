import { flag } from '@/lib/flags'
import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      // Part of the site's capture-the-flag; see `ctf` in the terminal.
      { userAgent: flag(2), disallow: '/' }
    ],
    sitemap: 'https://happyhacking.space/sitemap.xml'
  }
}
