import type { Block } from 'payload'

import { articleLexical } from '@/fields/defaultLexical'
import { withAnchor } from '../shared'

/** Long, simple text such as the imprint or the privacy policy. */
export const Prose: Block = {
  slug: 'prose',
  interfaceName: 'ProseBlock',
  labels: { singular: 'Fließtext', plural: 'Fließtexte' },
  admin: {
    group: 'Text',
  },
  fields: withAnchor([
    {
      name: 'content',
      type: 'richText',
      label: 'Text',
      editor: articleLexical,
      required: true,
    },
  ]),
}
