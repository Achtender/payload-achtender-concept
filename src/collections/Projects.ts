import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import { projectBlocks } from '@/blocks'
import { pathField, publishedAtField, seoTab, slugField } from '@/fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidateSite'
import { setProjectPath } from '@/hooks/setPath'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

/** Case studies, shown at /referenzen/<slug>/ (formerly the WordPress post type `ae_reference`). */
export const Projects: CollectionConfig<'projects'> = {
  slug: 'projects',
  labels: {
    singular: 'Projekt',
    plural: 'Projekte',
  },
  orderable: true,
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
    coverImage: true,
    tags: true,
  },
  admin: {
    group: 'Projekte',
    defaultColumns: ['title', 'tags', '_status', 'updatedAt'],
    description: 'Die Reihenfolge lässt sich per Drag-and-drop in der Listenansicht ändern.',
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
              name: 'excerpt',
              type: 'textarea',
              label: 'Einleitung',
              required: true,
              admin: {
                description: 'Großer Einleitungstext oben auf der Projektseite.',
              },
            },
            {
              name: 'coverImage',
              type: 'upload',
              label: 'Titelbild',
              relationTo: 'media',
              required: true,
              admin: {
                description: 'Vorschaubild in Projektübersichten (16:9).',
              },
            },
            {
              name: 'layout',
              type: 'blocks',
              label: 'Abschnitte',
              labels: { singular: 'Abschnitt', plural: 'Abschnitte' },
              blocks: projectBlocks,
              admin: {
                initCollapsed: true,
              },
            },
          ],
        },
        seoTab(),
      ],
    },
    {
      name: 'tags',
      type: 'relationship',
      label: 'Schlagwörter',
      relationTo: 'tags',
      hasMany: true,
      admin: {
        position: 'sidebar',
      },
    },
    publishedAtField(),
    slugField(),
    pathField(),
  ],
  hooks: {
    beforeChange: [setProjectPath],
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
    maxPerDoc: 30,
  },
}
