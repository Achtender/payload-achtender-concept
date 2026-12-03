import type { Block } from 'payload'

import { link } from '@/fields/link'

/**
 * A link button between paragraphs of a rich text (Lexical block, not a page section).
 * More inline blocks can be added next to it in `articleLexical`.
 */
export const LinkButton: Block = {
  slug: 'linkButton',
  interfaceName: 'LinkButtonBlock',
  labels: { singular: 'Button', plural: 'Buttons' },
  fields: [
    {
      name: 'appearance',
      type: 'select',
      label: 'Darstellung',
      defaultValue: 'arrow',
      required: true,
      options: [
        { label: 'Pfeil-Link', value: 'arrow' },
        { label: 'Button', value: 'button' },
      ],
    },
    link(),
  ],
}
