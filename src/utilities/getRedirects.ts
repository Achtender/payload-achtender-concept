import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import { normalizePath, toHref } from './paths'

export const getRedirects = cache(async () => {
  const payload = await getPayload({ config: configPromise })

  const { docs } = await payload.find({
    collection: 'redirects',
    depth: 1,
    limit: 0,
    pagination: false,
  })

  return docs
})

/** Target of a redirect from the "Weiterleitungen" collection for a path, if there is one. */
export const findRedirect = async (
  path: string,
): Promise<{ target: string; permanent: boolean } | null> => {
  const redirects = await getRedirects()
  const normalized = normalizePath(path)
  const item = redirects.find((entry) => normalizePath(entry.from) === normalized)
  if (!item) return null

  let target: string | null = null

  if (item.to?.type === 'custom' && item.to.url) {
    target = item.to.url
  } else {
    const value = item.to?.reference?.value
    if (value && typeof value === 'object' && 'path' in value && value.path) {
      target = toHref(value.path as string)
    }
  }

  if (!target || normalizePath(target) === normalized) return null
  return { target, permanent: item.type !== '302' }
}
