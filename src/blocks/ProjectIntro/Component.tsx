import React from 'react'

import { imageSizes, Media } from '@/components/Media'
import RichText from '@/components/RichText'
import type { ProjectIntroBlock as ProjectIntroBlockProps } from '@/payload-types'
import { type BlockContext, Section, SideLabel } from '../ui'

export function ProjectIntroBlock({
  label,
  imageOne,
  heading,
  content,
  imageTwo,
  imageThree,
}: ProjectIntroBlockProps & { context: BlockContext }) {
  return (
    <Section>
      <div className="wp-row grid! grid-cols-2 md:grid-cols-12">
        <div className="col-span-2">
          <SideLabel>{label || 'Details'}</SideLabel>
        </div>

        <div className="col-span-2 flex flex-col gap-y-5 md:col-span-10">
          <div className="page-pattern-grid-reverse">
            {imageOne ? (
              <Media
                resource={imageOne}
                imgClassName="h-auto w-full bg-muted"
                size={imageSizes.half}
              />
            ) : (
              <div />
            )}
            <div className="flex flex-col gap-6 md:pl-7">
              {heading ? <h2 className="page-h2-balance">{heading}</h2> : null}
              <RichText data={content} />
            </div>
          </div>

          {imageTwo ? (
            <Media
              resource={imageTwo}
              imgClassName="h-auto w-full bg-muted"
              size={imageSizes.half}
            />
          ) : null}
          {imageThree ? (
            <Media
              resource={imageThree}
              imgClassName="h-auto w-full bg-muted"
              size={imageSizes.half}
            />
          ) : null}
        </div>
      </div>
    </Section>
  )
}
