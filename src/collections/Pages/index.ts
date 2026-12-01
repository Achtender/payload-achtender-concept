import type { CollectionConfig } from 'payload'

import { authenticated } from '@/access/authenticated'
import { authenticatedOrPublished } from '@/access/authenticatedOrPublished'
import { pageBlocks } from '@/blocks'
import { nestedFields, pathField, publishedAtField, seoTab, slugField } from '@/fields/common'
import { revalidateAfterChange, revalidateAfterDelete } from '@/hooks/revalidateSite'
import { setHierarchicalPath } from '@/hooks/setPath'
import { generatePreviewPath } from '@/utilities/generatePreviewPath'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  labels: {
    singular: 'Seite',
    plural: 'Seiten',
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
  },
  defaultSort: 'path',
  admin: {
    group: 'Inhalte',
    defaultColumns: ['title', 'path', '_status', 'updatedAt'],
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
      admin: {
        description: 'Wird in der Navigation, im Breadcrumb und als Seitentitel verwendet.',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Inhalt',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: 'Abschnitte',
              labels: { singular: 'Abschnitt', plural: 'Abschnitte' },
              blocks: pageBlocks,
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
      name: 'showProjectCta',
      type: 'checkbox',
      label: 'Projektanfrage über dem Fußbereich zeigen',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description: 'Der schwarze Abschnitt „Bereit für den nächsten Schritt?“ am Seitenende.',
      },
    },
    publishedAtField(),
    slugField({ unique: false }),
    ...nestedFields('pages', 'Übergeordnete Seite'),
    pathField(),
  ],
  hooks: {
    beforeChange: [setHierarchicalPath('pages')],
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
