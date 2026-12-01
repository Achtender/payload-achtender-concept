import type { Block, Condition } from 'payload'

import { link } from '@/fields/link'
import { headingField, toneField, withAnchor } from '../shared'

type FeedData = {
  source?: 'projects' | 'posts' | 'customers'
  populateBy?: 'latest' | 'selection' | 'featured'
}

const when =
  (check: (data: FeedData) => boolean): Condition =>
  (_, siblingData) =>
    check((siblingData ?? {}) as FeedData)

export const CollectionFeed: Block = {
  slug: 'collectionFeed',
  interfaceName: 'CollectionFeedBlock',
  labels: { singular: 'Übersicht (Projekte, Beiträge, Kunden)', plural: 'Übersichten' },
  admin: {
    group: 'Dynamisch',
  },
  fields: withAnchor([
    {
      type: 'row',
      fields: [
        {
          name: 'source',
          type: 'select',
          label: 'Inhalt',
          required: true,
          defaultValue: 'projects',
          options: [
            { label: 'Projekte', value: 'projects' },
            { label: 'Beiträge', value: 'posts' },
            { label: 'Kunden', value: 'customers' },
          ],
          admin: { width: '50%' },
        },
        {
          name: 'populateBy',
          type: 'select',
          label: 'Auswahl',
          required: true,
          defaultValue: 'latest',
          options: [
            { label: 'Automatisch (aktuellste / Reihenfolge)', value: 'latest' },
            { label: 'Manuell auswählen', value: 'selection' },
            { label: 'Nur markierte Kunden', value: 'featured' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    {
      name: 'categories',
      type: 'relationship',
      label: 'Kategorien',
      relationTo: 'categories',
      hasMany: true,
      admin: {
        condition: when((data) => data.source === 'posts' && data.populateBy === 'latest'),
        description: 'Leer lassen für alle Beiträge.',
      },
    },
    {
      name: 'selectedProjects',
      type: 'relationship',
      label: 'Projekte',
      relationTo: 'projects',
      hasMany: true,
      admin: {
        condition: when((data) => data.source === 'projects' && data.populateBy === 'selection'),
      },
    },
    {
      name: 'selectedPosts',
      type: 'relationship',
      label: 'Beiträge',
      relationTo: 'posts',
      hasMany: true,
      admin: {
        condition: when((data) => data.source === 'posts' && data.populateBy === 'selection'),
      },
    },
    {
      name: 'selectedCustomers',
      type: 'relationship',
      label: 'Kunden',
      relationTo: 'customers',
      hasMany: true,
      admin: {
        condition: when((data) => data.source === 'customers' && data.populateBy === 'selection'),
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'limit',
          type: 'number',
          label: 'Anzahl',
          min: 1,
          max: 100,
          admin: {
            width: '33%',
            condition: when((data) => data.populateBy !== 'selection'),
            description: 'Leer lassen für alle.',
          },
        },
        {
          name: 'layout',
          type: 'select',
          label: 'Darstellung',
          defaultValue: 'grid',
          options: [
            { label: 'Raster', value: 'grid' },
            { label: 'Karussell', value: 'carousel' },
            { label: 'Raster, erster Eintrag groß', value: 'featured' },
          ],
          admin: {
            width: '33%',
            condition: when((data) => data.source === 'posts'),
          },
        },
        {
          name: 'imageAspect',
          type: 'select',
          label: 'Bildformat',
          defaultValue: 'video',
          options: [
            { label: '16:9', value: 'video' },
            { label: 'Quadratisch', value: 'square' },
          ],
          admin: {
            width: '33%',
            condition: when((data) => data.source === 'posts'),
          },
        },
      ],
    },
    {
      name: 'shuffle',
      type: 'checkbox',
      label: 'Zufällige Auswahl',
      defaultValue: false,
      admin: {
        condition: when((data) => data.source !== 'posts'),
        description:
          'Zeigt bei jedem Seitenaufruf eine neue, zufällige Auswahl (die Anzahl begrenzt die Auswahl).',
      },
    },
    {
      name: 'headingStyle',
      type: 'select',
      label: 'Überschrift als',
      defaultValue: 'label',
      options: [
        { label: 'Kleines Label links', value: 'label' },
        { label: 'Große Überschrift oben', value: 'heading' },
        { label: 'Keine Überschrift', value: 'none' },
      ],
    },
    headingField({
      admin: {
        condition: (_, siblingData) => siblingData?.headingStyle !== 'none',
      },
    }),
    {
      name: 'enableLink',
      type: 'checkbox',
      label: 'Link „Mehr“ zeigen',
    },
    link({
      required: false,
      overrides: {
        admin: {
          condition: (_: unknown, siblingData: { enableLink?: boolean }) =>
            Boolean(siblingData?.enableLink),
        },
      },
    }),
    toneField(['none', 'cream', 'mint']),
  ]),
}
