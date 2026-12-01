import React from 'react'

import { CMSLink } from '@/components/Link'
import type { StatementBlock as StatementBlockProps } from '@/payload-types'
import type { BlockContext } from '../ui'

export function StatementBlock({ text, link }: StatementBlockProps & { context: BlockContext }) {
  return (
    <section className="wp-section">
      <div className="wp-row grid! grid-cols-2 md:grid-cols-12">
        <div className="col-span-2 md:col-span-10 lg:col-span-8">
          <p className="whitespace-pre-line text-balance text-2xl font-bold md:text-3xl">{text}</p>
        </div>
        {link ? (
          <div className="col-span-2 flex flex-col items-start justify-end md:col-start-11 md:items-end">
            <CMSLink {...link} />
          </div>
        ) : null}
      </div>
    </section>
  )
}
