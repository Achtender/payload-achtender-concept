import type { Field, Tab, TextField } from 'payload'
import { slugField as payloadSlugField } from 'payload'
import { createBreadcrumbsField, createParentField } from '@payloadcms/plugin-nested-docs'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

import { slugify } from '@/utilities/paths'

/** Read-only, computed URL path of a document (see `src/hooks/setPath.ts`). */
export const pathField = (): TextField => ({
  name: 'path',
  type: 'text',
  label: 'Pfad',
  index: true,
  admin: {
    position: 'sidebar',
    readOnly: true,
    description: 'Wird automatisch aus Slug und übergeordneten Seiten berechnet.',
  },
})

/**
 * Parent and breadcrumbs of the nested-docs plugin, defined here to place them
 * in the sidebar and hide the generated breadcrumbs from editors.
 */
export const nestedFields = (relationTo: 'pages' | 'categories', parentLabel: string): Field[] => [
  createParentField(relationTo, {
    label: parentLabel,
    admin: {
      position: 'sidebar',
      description: 'Bestimmt die URL, z. B. /digitale-loesungen/<slug>/',
    },
  }),
  createBreadcrumbsField(relationTo, {
    label: 'Breadcrumbs',
    admin: { hidden: true },
  }),
]

/** Slug that transliterates German umlauts. */
export const slugField = ({ unique = true }: { unique?: boolean } = {}): Field =>
  payloadSlugField({
    disableUnique: !unique,
    slugify: ({ valueToSlugify }) => slugify(String(valueToSlugify ?? '')),
  })

export const publishedAtField = (): Field => ({
  name: 'publishedAt',
  type: 'date',
  label: 'Veröffentlicht am',
  index: true,
  admin: {
    position: 'sidebar',
    date: {
      pickerAppearance: 'dayAndTime',
      displayFormat: 'dd.MM.yyyy HH:mm',
    },
  },
  hooks: {
    beforeChange: [
      ({ siblingData, value }) => {
        if (siblingData._status === 'published' && !value) {
          return new Date()
        }
        return value
      },
    ],
  },
})

/** SEO tab with the fields of the SEO plugin plus a "noindex" switch. */
export const seoTab = ({ noindex = true }: { noindex?: boolean } = {}): Tab => ({
  name: 'meta',
  label: 'SEO',
  fields: [
    OverviewField({
      titlePath: 'meta.title',
      descriptionPath: 'meta.description',
      imagePath: 'meta.image',
    }),
    MetaTitleField({ hasGenerateFn: true }),
    MetaImageField({ relationTo: 'media' }),
    MetaDescriptionField({}),
    PreviewField({
      hasGenerateFn: true,
      titlePath: 'meta.title',
      descriptionPath: 'meta.description',
    }),
    ...(noindex
      ? [
          {
            name: 'noindex',
            type: 'checkbox',
            label: 'Nicht von Suchmaschinen indexieren (noindex)',
            defaultValue: false,
          } satisfies Field,
        ]
      : []),
  ],
})
