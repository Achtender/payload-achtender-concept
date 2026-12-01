import type { CollectionAfterChangeHook, CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'
import { nestedFields, pathField, slugField } from '@/fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidateSite'
import { setHierarchicalPath } from '@/hooks/setPath'

/** When a category moves, the posts inside it move too. */
const updatePostPaths: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
  if (!previousDoc || previousDoc.path === doc.path) return doc

  const { docs } = await req.payload.find({
    collection: 'posts',
    where: { category: { equals: doc.id } },
    depth: 0,
    limit: 1000,
    pagination: false,
    select: { slug: true },
    req,
  })

  for (const post of docs) {
    // Re-saving triggers the path hook of the post.
    await req.payload.update({
      collection: 'posts',
      id: post.id,
      data: {},
      depth: 0,
      req,
      context: { disableRevalidate: true },
    })
  }

  return doc
}

export const Categories: CollectionConfig<'categories'> = {
  slug: 'categories',
  labels: {
    singular: 'Kategorie',
    plural: 'Kategorien',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    path: true,
    // Used for the breadcrumbs of posts.
    breadcrumbs: true,
  },
  admin: {
    group: 'Aktuelles',
    useAsTitle: 'title',
    defaultColumns: ['title', 'path', 'updatedAt'],
    description:
      'Beiträge liegen unterhalb des Pfads ihrer Kategorie, z. B. /aktuelles/blog/<beitrag>/. Gibt es keine Seite mit dem Pfad der Kategorie, wird automatisch eine Übersicht angezeigt.',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Titel',
      required: true,
    },
    {
      name: 'archiveTitle',
      type: 'text',
      label: 'Überschrift der Übersichtsseite',
      admin: {
        description: 'Optional. Standard ist der Titel der Kategorie.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Beschreibung',
      admin: {
        description: 'Wird als Meta-Beschreibung der Übersichtsseite verwendet.',
      },
    },
    slugField(),
    ...nestedFields('categories', 'Übergeordnete Kategorie'),
    pathField(),
  ],
  hooks: {
    beforeChange: [setHierarchicalPath('categories')],
    afterChange: [updatePostPaths, revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
}
