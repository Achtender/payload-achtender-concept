import type { TextFieldSingleValidation } from 'payload'
import {
  BlockquoteFeature,
  BoldFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  ItalicFeature,
  LinkFeature,
  OrderedListFeature,
  ParagraphFeature,
  UnderlineFeature,
  UnorderedListFeature,
  UploadFeature,
  lexicalEditor,
  type LinkFields,
} from '@payloadcms/richtext-lexical'

import { linkableCollections } from './link'

const linkFeature = () =>
  LinkFeature({
    enabledCollections: [...linkableCollections],
    fields: ({ defaultFields }) => {
      const defaultFieldsWithoutUrl = defaultFields.filter((field) => {
        if ('name' in field && field.name === 'url') return false
        return true
      })

      return [
        ...defaultFieldsWithoutUrl,
        {
          name: 'url',
          type: 'text',
          admin: {
            condition: (_data, siblingData) => siblingData?.linkType !== 'internal',
          },
          label: ({ t }) => t('fields:enterURL'),
          required: true,
          validate: ((value, options) => {
            if ((options?.siblingData as LinkFields)?.linkType === 'internal') {
              return true // internal links have no URL
            }
            return value ? true : 'Bitte eine URL angeben'
          }) as TextFieldSingleValidation,
        },
      ]
    },
  })

/** Default editor: paragraphs, headings, lists, quotes and links. */
export const defaultLexical = lexicalEditor({
  features: [
    ParagraphFeature(),
    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
    BoldFeature(),
    ItalicFeature(),
    UnderlineFeature(),
    UnorderedListFeature(),
    OrderedListFeature(),
    BlockquoteFeature(),
    linkFeature(),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
  ],
})

/** Short texts inside blocks: no headings. */
export const simpleLexical = lexicalEditor({
  features: [
    ParagraphFeature(),
    BoldFeature(),
    ItalicFeature(),
    UnorderedListFeature(),
    OrderedListFeature(),
    linkFeature(),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
  ],
})

/** Headlines: every paragraph is rendered as one line, only bold and italic are allowed. */
export const headlineLexical = lexicalEditor({
  features: [ParagraphFeature(), BoldFeature(), ItalicFeature(), InlineToolbarFeature()],
})

/** Long-form articles: everything from the default editor plus images and dividers. */
export const articleLexical = lexicalEditor({
  features: [
    ParagraphFeature(),
    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
    BoldFeature(),
    ItalicFeature(),
    UnderlineFeature(),
    UnorderedListFeature(),
    OrderedListFeature(),
    BlockquoteFeature(),
    HorizontalRuleFeature(),
    UploadFeature({ collections: { media: { fields: [] } } }),
    linkFeature(),
    FixedToolbarFeature(),
    InlineToolbarFeature(),
  ],
})
