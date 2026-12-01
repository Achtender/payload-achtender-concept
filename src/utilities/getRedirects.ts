import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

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
