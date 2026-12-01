import React from 'react'

import { CMSLink } from '@/components/Link'
import type { LinkListBlock as LinkListBlockProps } from '@/payload-types'
import { type BlockContext, Section, SideLabel } from '../ui'

export function LinkListBlock({
  layout,
  heading,
  intro,
  links,
  tone,
}: LinkListBlockProps & { context: BlockContext }) {
  if (!links?.length) return null

  if (layout === 'sideLabel') {
    return (
      <Section tone={tone}>
        <div className="wp-row grid! grid-cols-2 md:grid-cols-12">
          <div className="col-span-2">
            <SideLabel>{heading || 'Links'}</SideLabel>
          </div>
          <ul className="col-span-2 flex flex-col gap-3 md:col-span-10">
            {links.map((row, index) =>
              row.link ? (
                <li key={row.id ?? index}>
                  <CMSLink {...row.link} />
                </li>
              ) : null,
            )}
          </ul>
        </div>
      </Section>
    )
  }

  return (
    <Section tone={tone}>
      {heading || intro ? (
        <div className="wp-row">
          {heading ? <h2 className="page-h2-balance">{heading}</h2> : null}
          {intro ? <p className="max-w-3xl whitespace-pre-line text-base">{intro}</p> : null}
        </div>
      ) : null}
      <nav className="wp-row" aria-label={heading || 'Links'}>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((row, index) =>
            row.link ? (
              <li key={row.id ?? index}>
                <CMSLink {...row.link} className="w-fit border-b border-current pb-1" />
              </li>
            ) : null,
          )}
        </ul>
      </nav>
    </Section>
  )
}
