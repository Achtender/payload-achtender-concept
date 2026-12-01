import React from 'react'

import { CMSLink } from '@/components/Link'
import { imageSizes, Media } from '@/components/Media'
import type { GalleryBlock as GalleryBlockProps, Media as MediaDoc } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { type BlockContext, ProjectTags, Section, SideLabel } from '../ui'

const Figure = ({ image, size }: { image: number | MediaDoc; size: string }) => (
  <Media
    resource={image}
    className="overflow-hidden bg-muted"
    imgClassName="h-auto w-full object-cover"
    size={size}
  />
)

function chunk<T>(items: T[], size: number): T[][] {
  const result: T[][] = []
  for (let i = 0; i < items.length; i += size) result.push(items.slice(i, i + size))
  return result
}

export function GalleryBlock({
  layout,
  label,
  labelLink,
  images,
  context,
}: GalleryBlockProps & { context: BlockContext }) {
  const media = (images ?? []).map((row) => row.image).filter(Boolean)
  if (!media.length) return null

  const sideLabel = label ? (
    <div className="col-span-2 flex flex-col gap-1">
      <SideLabel>{label}</SideLabel>
      {labelLink ? <CMSLink {...labelLink} /> : null}
    </div>
  ) : context.projectTags?.length ? (
    <div className="col-span-2">
      <ProjectTags tags={context.projectTags} />
    </div>
  ) : null

  if (layout === 'strip') {
    return (
      <Section>
        {label ? (
          <div className="wp-row">
            <SideLabel>{label}</SideLabel>
          </div>
        ) : null}
        <div className="no-scrollbar w-full overflow-x-auto">
          <ul className="mx-auto flex w-max snap-x gap-6 px-4 md:px-8">
            {media.map((image, index) => (
              <li key={index} className="w-[220px] shrink-0 snap-start md:w-[280px]">
                <Figure image={image} size="280px" />
              </li>
            ))}
          </ul>
        </div>
      </Section>
    )
  }

  if (layout === 'row') {
    return (
      <Section>
        <div className="wp-row">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {media.map((image, index) => (
              <Figure key={index} image={image} size={imageSizes.third} />
            ))}
          </div>
        </div>
      </Section>
    )
  }

  if (layout === 'single') {
    return (
      <Section>
        <div className="wp-row grid! grid-cols-2 md:grid-cols-12">
          {sideLabel}
          <div
            className={cn(
              'col-span-2 flex flex-col gap-y-5',
              sideLabel ? 'md:col-span-10' : 'md:col-span-12 lg:col-span-10',
            )}
          >
            {media.map((image, index) => (
              <Figure key={index} image={image} size={imageSizes.wide} />
            ))}
          </div>
        </div>
      </Section>
    )
  }

  // pairs
  if (sideLabel) {
    return (
      <Section>
        <div className="wp-row grid! grid-cols-2 md:grid-cols-12">
          {sideLabel}
          <div className="col-span-2 flex flex-col gap-y-5 md:col-span-9">
            <div className="page-pattern-grid-reverse gap-y-3!">
              {media.map((image, index) => (
                <Figure key={index} image={image} size={imageSizes.half} />
              ))}
            </div>
          </div>
        </div>
      </Section>
    )
  }

  return (
    <Section>
      <div className="wp-row">
        <div className="grid grid-cols-2 gap-y-3! md:grid-cols-12">
          {chunk(media, 2).map((pair, index) => (
            <div
              key={index}
              className={cn(
                'col-span-2 gap-y-3! md:col-span-11',
                index % 2 === 0 ? 'page-pattern-grid md:col-start-2' : 'page-pattern-grid-reverse',
              )}
            >
              {pair.map((image, imageIndex) => (
                <Figure key={imageIndex} image={image} size={imageSizes.half} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
