import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: '/api/' },
      // Part of the site's capture-the-flag; see `ctf` in the terminal.
      { userAgent: 'HHS{r0b0ts_r34d_c0mm3nts}', disallow: '/' }
    ],
    sitemap: 'https://happyhacking.space/sitemap.xml'
  }
}
