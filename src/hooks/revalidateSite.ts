import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  PayloadRequest,
} from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache.js'

/**
 * The site is small and content is cross-linked a lot (projects, customers and
 * posts appear in feeds on many pages, the header and footer appear everywhere),
 * so every published change revalidates the whole site instead of tracking
 * individual paths.
 */
const revalidateEverything = (req: PayloadRequest, reason: string) => {
  if (req.context.disableRevalidate) return

  try {
    revalidatePath('/', 'layout')
    revalidateTag('redirects', 'max')
    req.payload.logger.info(`Revalidated site (${reason})`)
  } catch (error) {
    // revalidatePath only works inside a Next.js request (not in CLI scripts).
    req.payload.logger.debug({ err: error }, 'Skipped revalidation outside of Next.js')
  }
}

export const revalidateAfterChange: CollectionAfterChangeHook = ({
  collection,
  doc,
  previousDoc,
  req,
}) => {
  const hasDrafts = Boolean(collection.versions?.drafts)
  const isPublished = !hasDrafts || doc?._status === 'published'
  const wasPublished = hasDrafts && previousDoc?._status === 'published'

  if (isPublished || wasPublished) {
    revalidateEverything(req, `${collection.slug} ${doc?.id}`)
  }

  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ collection, doc, req }) => {
  revalidateEverything(req, `${collection.slug} ${doc?.id} deleted`)
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = ({ doc, global, req }) => {
  revalidateEverything(req, `global ${global.slug}`)
  return doc
}
