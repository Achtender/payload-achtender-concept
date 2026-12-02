import React from 'react'

import { imageSizes, Media } from '@/components/Media'
import RichText from '@/components/RichText'
import type {
  Media as MediaDoc,
  ProjectIntroBlock as ProjectIntroBlockProps,
} from '@/payload-types'
import { type BlockContext, Section, SideLabel } from '../ui'

/** Project image, cropped to 16:9 as on achtender.com. */
export const ProjectImage = ({
  image,
  size = imageSizes.half,
}: {
  image: number | MediaDoc
  size?: string
}) => (
  <Media
    resource={image}
    className="self-start overflow-hidden bg-muted"
    imgClassName="aspect-video w-full object-cover"
    size={size}
  />
)

/** Label in the first column, content in the other eleven (layout of the project pages). */
export function ProjectSection({
  label,
  children,
}: {
  label: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Section>
      <div className="wp-row grid! grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-1">{label}</div>
        <div className="grid min-w-0 gap-6 lg:col-span-11">{children}</div>
      </div>
    </Section>
  )
}

export function ProjectIntroBlock({
  label,
  imageOne,
  heading,
  content,
  imageTwo,
  imageThree,
}: ProjectIntroBlockProps & { context: BlockContext }) {
  return (
    <ProjectSection label={<SideLabel uppercase={false}>{label || 'Details'}</SideLabel>}>
      <div className="page-pattern-grid-reverse">
        {imageOne ? <ProjectImage image={imageOne} /> : <div />}
        <div className="flex flex-col gap-6">
          {heading ? <h2 className="page-h2-small">{heading}</h2> : null}
          <RichText data={content} />
        </div>
      </div>

      {imageTwo || imageThree ? (
        <div className="page-pattern-grid">
          {imageTwo ? <ProjectImage image={imageTwo} /> : <div />}
          {imageThree ? <ProjectImage image={imageThree} /> : <div />}
        </div>
      ) : null}
    </ProjectSection>
  )
}
