import type { MetadataRoute } from 'next'

import { getServerSideURL } from '@/utilities/getURL'

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getServerSideURL()
  // Only the production deployment may be indexed, previews stay out of search engines.
  const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === 'production' : true

  return {
    rules: isProduction
      ? [{ userAgent: '*', allow: '/', disallow: ['/admin/', '/api/', '/next/'] }]
      : [{ userAgent: '*', disallow: '/' }],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
