import type { MetadataRoute } from 'next'
import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { getServerSideURL } from '@/utilities/getURL'
import { toHref } from '@/utilities/paths'

/** Sitemap of all published, indexable pages, posts and projects. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayload({ config: configPromise })
  const siteUrl = getServerSideURL()
  const query = {
    depth: 0,
    limit: 0,
    pagination: false,
    overrideAccess: false,
    where: { 'meta.noindex': { not_equals: true } },
    select: { path: true, updatedAt: true },
  } as const

  const results = await Promise.all([
    payload.find({ collection: 'pages', ...query }),
    payload.find({ collection: 'posts', ...query }),
    payload.find({ collection: 'projects', ...query }),
  ])

  return results
    .flatMap((result) => result.docs)
    .filter((doc) => doc.path)
    .map((doc) => ({
      url: `${siteUrl}${toHref(doc.path)}`,
      lastModified: doc.updatedAt,
    }))
}
