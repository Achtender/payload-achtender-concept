import type { CollectionSlug, Payload, Where } from 'payload'

/**
 * Creates a document or updates the existing one matched by `where`, so the
 * migration can be run again without duplicating content.
 * Documents are always published and revalidation is skipped.
 */
export async function upsert<T extends CollectionSlug>(
  payload: Payload,
  collection: T,
  where: Where,
  data: Record<string, unknown>,
): Promise<{ id: number; created: boolean }> {
  const existing = await payload.find({
    collection,
    where,
    limit: 1,
    depth: 0,
    pagination: false,
    draft: true,
  })

  const isVersioned = ['pages', 'posts', 'projects'].includes(collection)
  const payloadData = isVersioned ? { ...data, _status: 'published' } : data
  const context = { disableRevalidate: true }

  if (existing.docs[0]) {
    const doc = await payload.update({
      collection,
      id: existing.docs[0].id,
      data: payloadData as never,
      depth: 0,
      context,
    })
    return { id: doc.id as number, created: false }
  }

  const doc = await payload.create({
    collection,
    data: payloadData as never,
    depth: 0,
    context,
  })
  return { id: doc.id as number, created: true }
}
