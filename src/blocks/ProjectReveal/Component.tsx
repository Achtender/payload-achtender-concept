import React from 'react'

import { CMSLink } from '@/components/Link'
import { imageSizes } from '@/components/Media'
import RichText, { hasRichText } from '@/components/RichText'
import type { ProjectRevealBlock as ProjectRevealBlockProps } from '@/payload-types'
import { ProjectImage, ProjectSection } from '../ProjectIntro/Component'
import { type BlockContext, SideLabel } from '../ui'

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

  const sideLabel =
    enableLabelLink && labelLink ? (
      <CMSLink {...labelLink} />
    ) : label ? (
      <SideLabel uppercase={false}>{label}</SideLabel>
    ) : null

  return (
    <ProjectSection label={sideLabel}>
      <div className="grid gap-20">
        {imageOne ? <ProjectImage image={imageOne} size={imageSizes.wide} /> : null}

        {heading || hasText ? (
          <div className="flex max-w-270 flex-col gap-6">
            {heading ? <h2 className="page-h2-small">{heading}</h2> : null}
            {hasText ? (
              <div className="grid gap-6 lg:grid-cols-2">
                {hasRichText(contentOne) ? <RichText data={contentOne} /> : <div />}
                {hasRichText(contentTwo) ? <RichText data={contentTwo} /> : <div />}
              </div>
            ) : null}
          </div>
        ) : null}

        {imageTwo || imageThree ? (
          <div className="page-pattern-grid">
            {imageTwo ? <ProjectImage image={imageTwo} /> : <div />}
            {imageThree ? <ProjectImage image={imageThree} /> : <div />}
          </div>
        ) : null}
      </div>
    </ProjectSection>
  )
}
