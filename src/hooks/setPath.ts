import type { CollectionBeforeChangeHook, CollectionSlug } from 'payload'

import { HOME_SLUG, PROJECTS_BASE_PATH, joinPath } from '@/utilities/paths'

type Relation = number | string | { id: number | string } | null | undefined

const relationId = (value: Relation) =>
  value && typeof value === 'object' ? value.id : (value ?? undefined)

/**
 * Stores the full URL path of hierarchical documents (pages, categories),
 * e.g. `/digitale-loesungen/wordpress-service`. The nested-docs plugin re-saves
 * children when a parent changes, which recomputes their paths as well.
 */
export const setHierarchicalPath =
  (collection: Extract<CollectionSlug, 'pages' | 'categories'>): CollectionBeforeChangeHook =>
  async ({ data, originalDoc, req }) => {
    const slug: string | undefined = data?.slug ?? originalDoc?.slug
    const parent: Relation = data && 'parent' in data ? data.parent : originalDoc?.parent
    const parentId = relationId(parent)

    if (!slug) return data

    if (collection === 'pages' && slug === HOME_SLUG && !parentId) {
      data.path = '/'
      return data
    }

    let parentPath = ''

    if (parentId) {
      const parentDoc = await req.payload
        .findByID({
          collection,
          id: parentId,
          depth: 0,
          draft: true,
          select: { path: true },
          req,
        })
        .catch(() => null)

      parentPath = (parentDoc as { path?: string } | null)?.path ?? ''
    }

    data.path = joinPath(parentPath, slug)
    return data
  }

/** Posts live below their category, e.g. `/aktuelles/blog/<slug>`. */
export const setPostPath: CollectionBeforeChangeHook = async ({ data, originalDoc, req }) => {
  const slug: string | undefined = data?.slug ?? originalDoc?.slug
  const category: Relation = data && 'category' in data ? data.category : originalDoc?.category
  const categoryId = relationId(category)

  if (!slug) return data

  let categoryPath = ''

  if (categoryId) {
    const categoryDoc = await req.payload
      .findByID({
        collection: 'categories',
        id: categoryId,
        depth: 0,
        select: { path: true },
        req,
      })
      .catch(() => null)

    categoryPath = categoryDoc?.path ?? ''
  }

  data.path = joinPath(categoryPath, slug)
  return data
}

/** Projects live below `/referenzen`. */
export const setProjectPath: CollectionBeforeChangeHook = ({ data, originalDoc }) => {
  const slug: string | undefined = data?.slug ?? originalDoc?.slug
  if (slug) data.path = joinPath(PROJECTS_BASE_PATH, slug)
  return data
}
