import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import { articleLexical } from '@/fields/defaultLexical'
import { pathField, publishedAtField, seoTab, slugField } from '@/fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidateSite'
import { setPostPath } from '@/hooks/setPath'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

export const Posts: CollectionConfig<'posts'> = {
  slug: 'posts',
  labels: {
    singular: 'Beitrag',
    plural: 'Beiträge',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    path: true,
    category: true,
    heroImage: true,
    excerpt: true,
    publishedAt: true,
    readingTime: true,
  },
  defaultSort: '-publishedAt',
  admin: {
    group: 'Aktuelles',
    defaultColumns: ['title', 'category', 'publishedAt', '_status'],
    livePreview: {
      url: ({ data, req }) => generatePreviewPath({ path: data?.path, req }),
    },
    preview: (data, { req }) => generatePreviewPath({ path: data?.path as string, req }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Titel',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Inhalt',
          fields: [
            {
              name: 'heroImage',
              type: 'upload',
              label: 'Beitragsbild',
              relationTo: 'media',
              admin: {
                description: 'Wird in Übersichten und oben im Beitrag angezeigt.',
              },
            },
            {
              name: 'excerpt',
              type: 'textarea',
              label: 'Kurzbeschreibung',
              admin: {
                description:
                  'Optional. Wird als Meta-Beschreibung verwendet, falls im SEO-Tab keine gesetzt ist.',
              },
            },
            {
              name: 'content',
              type: 'richText',
              label: 'Text',
              editor: articleLexical,
              required: true,
            },
          ],
        },
        seoTab(),
      ],
    },
    {
      name: 'category',
      type: 'relationship',
      label: 'Kategorie',
      relationTo: 'categories',
      required: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Bestimmt die URL des Beitrags, z. B. /aktuelles/blog/…',
      },
    },
    publishedAtField(),
    {
      name: 'readingTime',
      type: 'number',
      label: 'Lesezeit (Minuten)',
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: 'Wird beim Speichern aus dem Text berechnet.',
      },
      hooks: {
        beforeChange: [({ siblingData }) => estimateReadingTime(siblingData?.content)],
      },
    },
    slugField(),
    pathField(),
  ],
  hooks: {
    beforeChange: [setPostPath],
    afterChange: [revalidateAfterChange],
    afterDelete: [revalidateAfterDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 375,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}

/** Minutes needed to read a Lexical document at roughly 200 words per minute. */
function estimateReadingTime(content: unknown): number {
  let words = 0

  const walk = (node: unknown) => {
    if (!node || typeof node !== 'object') return
    const { text, children } = node as { text?: unknown; children?: unknown }
    if (typeof text === 'string') {
      words += text.split(/\s+/).filter(Boolean).length
    }
    if (Array.isArray(children)) children.forEach(walk)
  }

  walk((content as { root?: unknown } | null)?.root)

  return Math.max(1, Math.round(words / 200))
}
