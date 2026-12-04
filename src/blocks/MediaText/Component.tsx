import React from 'react'

import { CMSLinkList } from '@/components/Link'
import { imageSizes, Media } from '@/components/Media'
import RichText from '@/components/RichText'
import type { MediaTextBlock as MediaTextBlockProps } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { type BlockContext, Section } from '../ui'

export function MediaTextBlock({
  heading,
  content,
  links,
  image,
  imagePosition,
  tone,
}: MediaTextBlockProps & { context: BlockContext }) {
  return (
    <Section tone={tone}>
      <div className="wp-row">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className={cn('flex flex-col gap-6', imagePosition === 'start' && 'md:order-2')}>
            {heading ? <h2 className="page-h2-balance">{heading}</h2> : null}
            <div className="flex flex-col gap-4">
              <RichText data={content} />
              <CMSLinkList
                links={links}
                className="flex flex-row flex-wrap items-start gap-3 gap-x-6"
              />
            </div>
          </div>
          <div>
            <Media resource={image} imgClassName="h-auto w-full" size={imageSizes.half} />
          </div>
        </div>
      </div>
    </Section>
  )
}
