import configPromise from '@payload-config'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'

const getClient = () => getPayload({ config: configPromise })

/** Published projects in the manual order of the admin list. */
export const getProjects = cache(
  async ({ ids, limit }: { ids?: number[]; limit?: number } = {}) => {
    const payload = await getClient()
    const { docs } = await payload.find({
      collection: 'projects',
      depth: 1,
      limit: ids?.length ? ids.length : (limit ?? 0),
      pagination: false,
      overrideAccess: false,
      sort: '_order',
      where: ids?.length ? { id: { in: ids } } : undefined,
    })

    // Keep the order of a manual selection.
    return ids?.length
      ? ids.map((id) => docs.find((doc) => doc.id === id)).filter((doc) => !!doc)
      : docs
  },
)

type PostQuery = {
  ids?: number[]
  categoryIds?: number[]
  limit?: number
  page?: number
}

/** Published posts, newest first. */
export const getPosts = cache(async ({ ids, categoryIds, limit, page }: PostQuery = {}) => {
  const payload = await getClient()

  const where: Where = ids?.length
    ? { id: { in: ids } }
    : categoryIds?.length
      ? { category: { in: categoryIds } }
      : {}

  const result = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: ids?.length ? ids.length : (limit ?? 0),
    page: page ?? 1,
    pagination: Boolean(page),
    overrideAccess: false,
    sort: '-publishedAt',
    where,
  })

  const docs = ids?.length
    ? ids.map((id) => result.docs.find((doc) => doc.id === id)).filter((doc) => !!doc)
    : result.docs

  return { ...result, docs }
})

/** Customers in the manual order of the admin list. */
export const getCustomers = cache(
  async ({ ids, featured, limit }: { ids?: number[]; featured?: boolean; limit?: number } = {}) => {
    const payload = await getClient()
    const { docs } = await payload.find({
      collection: 'customers',
      depth: 1,
      limit: ids?.length ? ids.length : (limit ?? 0),
      pagination: false,
      sort: '_order',
      where: ids?.length
        ? { id: { in: ids } }
        : featured
          ? { featured: { equals: true } }
          : undefined,
    })

    return ids?.length
      ? ids.map((id) => docs.find((doc) => doc.id === id)).filter((doc) => !!doc)
      : docs
  },
)

/** Extracts ids from a hasMany relationship value. */
export const relationIds = (value: Array<number | { id: number }> | null | undefined): number[] =>
  (value ?? []).map((item) => (typeof item === 'object' ? item.id : item))
