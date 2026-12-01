import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'
import React from 'react'

import { CMSLinkList } from '@/components/Link'
import RichText from '@/components/RichText'
import type { AccordionBlock as AccordionBlockProps } from '@/payload-types'
import { type BlockContext, Section } from '../ui'
import { AccordionList } from './AccordionList'

export function AccordionBlock({
  heading,
  items,
  openFirst,
  structuredData,
  tone,
  context,
}: AccordionBlockProps & { context: BlockContext }) {
  if (!items?.length) return null

  const listItems = items.map((item, index) => ({
    id: item.id ?? `item-${context.index}-${index}`,
    title: item.title,
    meta: item.meta,
    content: (
      <>
        <RichText data={item.content} />
        <CMSLinkList links={item.links} className="flex flex-col items-start gap-3" />
      </>
    ),
  }))

  const faqJsonLd = structuredData
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((item) => ({
          '@type': 'Question',
          name: item.title,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.content ? convertLexicalToPlaintext({ data: item.content }) : '',
          },
        })),
      }
    : null

  return (
    <Section tone={tone}>
      <div className="wp-row">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 xl:col-span-4">
            {heading ? <h2 className="page-h2-balance">{heading}</h2> : null}
          </div>
          <div className="lg:col-span-7 xl:col-span-8">
            <AccordionList items={listItems} openFirst={openFirst} />
          </div>
        </div>
      </div>
      {faqJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
        />
      ) : null}
    </Section>
  )
}
