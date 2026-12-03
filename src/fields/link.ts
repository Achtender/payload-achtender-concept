import type { ArrayField, Field, GroupField } from 'payload'

import deepMerge from '@/utilities/deepMerge'

/** Collections that can be the target of an internal link. */
export const linkableCollections = ['pages', 'posts', 'projects'] as const

type LinkOptions = {
  disableLabel?: boolean
  name?: string
  label?: string
  required?: boolean
  overrides?: Partial<GroupField>
}

/**
 * A link to an internal document or a custom URL.
 * Internal links resolve to the document's `path` field on the frontend.
 */
export const link = ({
  disableLabel = false,
  name = 'link',
  label = 'Link',
  required = true,
  overrides = {},
}: LinkOptions = {}): Field => {
  const result: GroupField = {
    name,
    label,
    type: 'group',
    admin: {
      hideGutter: true,
    },
    fields: [
      {
        type: 'row',
        fields: [
          {
            name: 'type',
            type: 'radio',
            label: 'Linktyp',
            admin: {
              layout: 'horizontal',
              width: '50%',
            },
            defaultValue: 'reference',
            options: [
              { label: 'Interne Seite', value: 'reference' },
              { label: 'Eigene URL', value: 'custom' },
              { label: 'Datei', value: 'file' },
            ],
          },
          {
            name: 'newTab',
            type: 'checkbox',
            label: 'In neuem Tab öffnen',
            admin: {
              style: { alignSelf: 'flex-end' },
              width: '50%',
            },
          },
        ],
      },
    ],
  }

  const targetFields: Field[] = [
    {
      name: 'reference',
      type: 'relationship',
      label: 'Ziel',
      relationTo: [...linkableCollections],
      required,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'reference',
        width: disableLabel ? undefined : '50%',
      },
    },
    {
      name: 'url',
      type: 'text',
      label: 'URL',
      required,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'custom',
        description: 'Z. B. https://…, /pfad/, mailto:… oder tel:…',
        width: disableLabel ? undefined : '50%',
      },
    },
    {
      name: 'file',
      type: 'upload',
      label: 'Datei',
      relationTo: 'media',
      required,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'file',
        description: 'Z. B. ein PDF zum Herunterladen.',
        width: disableLabel ? undefined : '50%',
      },
    },
  ]

  if (disableLabel) {
    result.fields.push(...targetFields)
  } else {
    result.fields.push({
      type: 'row',
      fields: [
        ...targetFields,
        {
          name: 'label',
          type: 'text',
          label: 'Beschriftung',
          required,
          admin: { width: '50%' },
        },
      ],
    })
  }

  return deepMerge(result, overrides)
}

type LinkArrayOptions = {
  name?: string
  label?: string
  maxRows?: number
  overrides?: Partial<ArrayField>
}

/** A list of links, e.g. for navigation menus or "more" links below a text. */
export const linkArray = ({
  name = 'links',
  label = 'Links',
  maxRows,
  overrides = {},
}: LinkArrayOptions = {}): Field =>
  deepMerge(
    {
      name,
      label,
      type: 'array',
      maxRows,
      labels: { singular: 'Link', plural: 'Links' },
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/components/admin/LinkRowLabel#LinkRowLabel',
        },
      },
      fields: [link()],
    } satisfies ArrayField,
    overrides,
  )
