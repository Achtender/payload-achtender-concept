import React from 'react'

import { CMSLink } from '@/components/Link'
import type { StatementBlock as StatementBlockProps } from '@/payload-types'
import type { BlockContext } from '../ui'

export function StatementBlock({ text, link }: StatementBlockProps & { context: BlockContext }) {
  return (
    <section className="wp-section">
      <div className="wp-row grid! grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-10">
          <p className="page-lead whitespace-pre-line">{text}</p>
        </div>
        {link ? (
          <div className="flex flex-col items-start justify-end lg:col-span-2 lg:items-end">
            <CMSLink {...link} />
          </div>
        ) : null}
      </div>
    </section>
  )
}
