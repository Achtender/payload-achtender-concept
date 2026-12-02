import type { CollectionAfterChangeHook } from 'payload'

import { revalidateTag } from 'next/cache.js'

export const revalidateRedirects: CollectionAfterChangeHook = ({ doc, req }) => {
  if (req.context.disableRevalidate) return doc

  try {
    revalidateTag('redirects', 'max')
    req.payload.logger.info('Revalidated redirects')
  } catch {
    // Not running inside Next.js (e.g. CLI scripts).
  }

  return doc
}
