import React from 'react'

import RichText from '@/components/RichText'
import type { ProseBlock as ProseBlockProps } from '@/payload-types'
import type { BlockContext } from '../ui'

export function ProseBlock({ content }: ProseBlockProps & { context: BlockContext }) {
  return (
    <section className="wp-section">
      <div className="wp-row grid! grid-cols-2 md:grid-cols-12">
        <div className="col-span-2 md:col-span-10 lg:col-span-8">
          <RichText
            data={content}
            className="prose-headings:mt-10 prose-h2:text-3xl prose-h3:text-2xl"
          />
        </div>
      </div>
    </section>
  )
}
