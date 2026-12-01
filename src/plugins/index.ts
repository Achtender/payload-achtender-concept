import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { nestedDocsPlugin } from '@payloadcms/plugin-nested-docs'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import type { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { FixedToolbarFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import type { Plugin } from 'payload'

import { revalidateRedirects } from '@/hooks/revalidateRedirects'
import { CheckboxGroupField } from './formFields'
import { getServerSideURL } from '@/utilities/getURL'
import { toHref } from '@/utilities/paths'

export const SITE_NAME = 'Achtender'

type SeoDoc = { title?: string | null; path?: string | null }

const generateTitle: GenerateTitle<SeoDoc> = ({ doc }) =>
  doc?.title ? `${doc.title} – ${SITE_NAME}` : SITE_NAME

const generateURL: GenerateURL<SeoDoc> = ({ doc }) => `${getServerSideURL()}${toHref(doc?.path)}`

export const plugins: Plugin[] = [
  redirectsPlugin({
    collections: ['pages', 'posts', 'projects'],
    redirectTypes: ['301', '302'],
    overrides: {
      labels: { singular: 'Weiterleitung', plural: 'Weiterleitungen' },
      admin: { group: 'Verwaltung' },
      // @ts-expect-error - This is a valid override, mapped fields don't resolve to the same type
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'from') {
            return {
              ...field,
              label: 'Von (Pfad)',
              admin: {
                description: 'Alter Pfad mit Schrägstrichen, z. B. /alte-seite/',
              },
            }
          }
          return field
        })
      },
      hooks: {
        afterChange: [revalidateRedirects],
      },
    },
  }),
  nestedDocsPlugin({
    collections: ['pages', 'categories'],
    generateLabel: (_, doc) => String(doc.title ?? ''),
    generateURL: (docs) => docs.reduce((url, doc) => `${url}/${doc.slug}`, ''),
  }),
  seoPlugin({
    generateTitle,
    generateURL,
  }),
  formBuilderPlugin({
    fields: {
      payment: false,
      country: false,
      state: false,
      checkboxGroup: CheckboxGroupField,
    },
    formOverrides: {
      labels: { singular: 'Formular', plural: 'Formulare' },
      admin: { group: 'Formulare' },
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'confirmationMessage') {
            return {
              ...field,
              editor: lexicalEditor({
                features: ({ rootFeatures }) => [...rootFeatures, FixedToolbarFeature()],
              }),
            }
          }
          return field
        })
      },
    },
    formSubmissionOverrides: {
      labels: { singular: 'Formulareingang', plural: 'Formulareingänge' },
      admin: { group: 'Formulare' },
    },
    defaultToEmail: 'hallo@achtender.com',
  }),
]
