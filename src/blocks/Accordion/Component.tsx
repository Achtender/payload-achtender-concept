import { convertLexicalToPlaintext } from '@payloadcms/richtext-lexical/plaintext'
import React from 'react'

import { CMSLinkList } from '@/components/Link'
import RichText from '@/components/RichText'
import type { AccordionBlock as AccordionBlockProps } from '@/payload-types'
import { type BlockContext, Section } from '../ui'
import { AccordionList, type AccordionListItem } from './AccordionList'
import { AccordionLinkRow } from './LinkRow'

export function AccordionBlock({
  heading,
  intro,
  items,
  openFirst,
  structuredData,
  tone,
  context,
}: AccordionBlockProps & { context: BlockContext }) {
  if (!items?.length) return null

  const listItems = items.map((item, index): AccordionListItem => {
    const id = item.id ?? `item-${context.index}-${index}`

    if (item.type === 'link') {
      return { kind: 'link', id, row: <AccordionLinkRow item={item} id={id} /> }
    }

    return {
      kind: 'text',
      id,
      title: item.title,
      meta: item.meta,
      content: (
        <>
          <RichText data={item.content} />
          <CMSLinkList links={item.links} className="flex flex-row flex-wrap items-start gap-3 gap-x-6" />
        </>
      ),
    }
  })

  // Only the entries that open are questions with an answer; links are left out.
  const questions = items.filter((item) => item.type !== 'link')
  const faqJsonLd =
    structuredData && questions.length
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: questions.map((item) => ({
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
          <div className="flex flex-col gap-4 lg:col-span-5 xl:col-span-4">
            {heading ? <h2 className="page-h2-balance">{heading}</h2> : null}
            {intro ? <p className="max-w-xl whitespace-pre-line text-base">{intro}</p> : null}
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
