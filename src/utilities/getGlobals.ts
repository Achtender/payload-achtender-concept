import type { Config } from '@/payload-types'

import configPromise from '@payload-config'
import { type DataFromGlobalSlug, getPayload } from 'payload'
import { cache } from 'react'

type Global = keyof Config['globals']

/**
 * Loads a global once per request. Rendered pages are cached by Next.js and
 * invalidated with `revalidatePath` whenever content changes (see hooks/revalidateSite.ts).
 */
export const getGlobal = cache(
  async <T extends Global>(slug: T, depth = 1): Promise<DataFromGlobalSlug<T>> => {
    const payload = await getPayload({ config: configPromise })
    return payload.findGlobal({ slug, depth })
  },
)
