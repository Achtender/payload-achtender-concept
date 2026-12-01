import React from 'react'

import { CMSLink } from '@/components/Link'
import { imageSizes, Media } from '@/components/Media'
import RichText, { hasRichText } from '@/components/RichText'
import type { ProjectRevealBlock as ProjectRevealBlockProps } from '@/payload-types'
import { type BlockContext, Section, SideLabel } from '../ui'

export function ProjectRevealBlock({
  label,
  enableLabelLink,
  labelLink,
  imageOne,
  heading,
  contentOne,
  contentTwo,
  imageTwo,
  imageThree,
}: ProjectRevealBlockProps & { context: BlockContext }) {
  const hasText = hasRichText(contentOne) || hasRichText(contentTwo)

  return (
    <div>
      <Section>
        <div className="wp-row grid! grid-cols-2 md:grid-cols-12">
          <div className="col-span-2">
            {enableLabelLink && labelLink ? (
              <CMSLink {...labelLink} />
            ) : label ? (
              <SideLabel>{label}</SideLabel>
            ) : null}
          </div>
          <div className="col-span-2 md:col-span-9">
            {imageOne ? (
              <Media
                resource={imageOne}
                imgClassName="h-auto w-full bg-muted"
                size={imageSizes.wide}
              />
            ) : null}
          </div>
        </div>
      </Section>

      <Section>
        <div className="wp-row grid! grid-cols-2 md:grid-cols-12">
          <div className="col-span-2 max-md:hidden" />
          <div className="col-span-2 flex flex-col gap-y-5 md:col-span-10">
            {heading ? (
              <div className="md:w-2/3">
                <h2 className="page-h2-balance">{heading}</h2>
              </div>
            ) : null}

            {hasText ? (
              <div className="page-pattern-grid-reverse">
                {hasRichText(contentOne) ? <RichText data={contentOne} /> : <div />}
                {hasRichText(contentTwo) ? <RichText data={contentTwo} /> : <div />}
              </div>
            ) : null}

            {imageTwo || imageThree ? (
              <div className="page-pattern-grid-reverse">
                {imageTwo ? (
                  <Media
                    resource={imageTwo}
                    imgClassName="h-auto w-full bg-muted"
                    size={imageSizes.half}
                  />
                ) : (
                  <div />
                )}
                {imageThree ? (
                  <Media
                    resource={imageThree}
                    imgClassName="h-auto w-full bg-muted"
                    size={imageSizes.half}
                  />
                ) : (
                  <div />
                )}
              </div>
            ) : null}
          </div>
        </div>
      </Section>
    </div>
  )
}
