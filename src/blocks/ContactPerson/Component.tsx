import React from 'react'

import { ArrowLink } from '@/components/ArrowLink'
import { Media } from '@/components/Media'
import type { ContactPersonBlock as ContactPersonBlockProps } from '@/payload-types'
import { type BlockContext, Section } from '../ui'

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`

export function ContactPersonBlock({
  heading,
  people,
}: ContactPersonBlockProps & { context: BlockContext }) {
  if (!people?.length) return null

  return (
    <Section>
      <div className="wp-row">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            {heading ? <h2 className="page-h2-balance">{heading}</h2> : null}
          </div>
          <ul className="col-span-2 grid grid-cols-1 gap-8 sm:grid-cols-2 md:col-span-8">
            {people.map((person, index) => (
              <li key={person.id ?? index} className="flex flex-col gap-4">
                {person.image ? (
                  <Media
                    resource={person.image}
                    imgClassName="aspect-square w-full max-w-sm object-cover"
                    size="(min-width: 960px) 400px, 100vw"
                  />
                ) : null}
                <div className="flex flex-col gap-1">
                  <p className="text-xl font-heading font-bold">{person.name}</p>
                  {person.role ? (
                    <p className="text-base text-muted-foreground">{person.role}</p>
                  ) : null}
                </div>
                <div className="flex flex-col items-start gap-1">
                  {person.phone ? (
                    <ArrowLink href={telHref(person.phone)}>{person.phone}</ArrowLink>
                  ) : null}
                  {person.email ? (
                    <ArrowLink href={`mailto:${person.email}`}>{person.email}</ArrowLink>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
