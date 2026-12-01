import type { Block } from 'payload'

/**
 * Custom form-builder field: several checkboxes, of which visitors can pick
 * multiple (e.g. "Welche Art von Projekt planen Sie?" or the Linsen dates).
 * The selected labels are submitted as one comma-separated value.
 */
export const CheckboxGroupField: Block = {
  slug: 'checkboxGroup',
  labels: { singular: 'Mehrfachauswahl', plural: 'Mehrfachauswahlen' },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Name (lowercase, no special characters)',
          required: true,
          admin: { width: '50%' },
        },
        {
          name: 'label',
          type: 'text',
          label: 'Label',
          admin: { width: '50%' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'width',
          type: 'number',
          label: 'Field Width (percentage)',
          admin: { width: '50%' },
        },
        {
          name: 'required',
          type: 'checkbox',
          label: 'Mindestens eine Auswahl erforderlich',
          admin: { width: '50%', style: { alignSelf: 'flex-end' } },
        },
      ],
    },
    {
      name: 'options',
      type: 'array',
      label: 'Optionen',
      labels: { singular: 'Option', plural: 'Optionen' },
      minRows: 1,
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Beschriftung',
          required: true,
        },
      ],
    },
  ],
}
