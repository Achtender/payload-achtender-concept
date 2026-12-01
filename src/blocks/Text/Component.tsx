import React from 'react'

import { CMSLinkList } from '@/components/Link'
import RichText from '@/components/RichText'
import type { TextBlock as TextBlockProps } from '@/payload-types'
import { cn } from '@/utilities/ui'
import { Badge, type BlockContext, Section, SideLabel } from '../ui'

export function TextBlock({
  layout,
  label,
  heading,
  badge,
  columns,
  links,
  tone,
}: TextBlockProps & { context: BlockContext }) {
  const isDark = tone === 'dark'
  const columnCount = columns?.length ?? 0

  const renderColumns = (className: string) =>
    columnCount ? (
      <div className={className}>
        {columns!.map((column, index) => (
          <div key={column.id ?? index} className="flex flex-col gap-4">
            <RichText data={column.content} className={cn(isDark && 'prose-invert text-white')} />
            <CMSLinkList links={column.links} className="flex flex-col items-start gap-3" />
          </div>
        ))}
      </div>
    ) : null

  const headingElement = heading ? (
    <div className="flex flex-col items-start gap-4">
      {badge ? <Badge>{badge}</Badge> : null}
      <h2 className="page-h2-balance">{heading}</h2>
    </div>
  ) : badge ? (
    <Badge>{badge}</Badge>
  ) : null

  const linkList = <CMSLinkList links={links} />

  if (layout === 'sideLabel') {
    return (
      <Section tone={tone}>
        <div className="wp-row grid! grid-cols-2 md:grid-cols-12">
          <div className="col-span-2">{label ? <SideLabel>{label}</SideLabel> : null}</div>
          <div className="col-span-2 flex flex-col gap-y-5 md:col-span-10">
            {headingElement ? <div className="md:w-2/3">{headingElement}</div> : null}
            {renderColumns(
              cn(
                'grid gap-6',
                columnCount > 1 && 'md:grid-cols-2',
                columnCount > 2 && 'lg:grid-cols-3',
              ),
            )}
            {linkList}
          </div>
        </div>
      </Section>
    )
  }

  if (layout === 'split') {
    return (
      <Section tone={tone}>
        <div className="wp-row">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div>{headingElement}</div>
            <div className="flex flex-col gap-6 lg:col-span-2">
              {renderColumns(cn('grid grid-cols-1 gap-6', columnCount > 1 && 'lg:grid-cols-2'))}
              {linkList}
            </div>
          </div>
        </div>
      </Section>
    )
  }

  if (layout === 'stacked') {
    return (
      <Section tone={tone}>
        {headingElement ? <div className="wp-row">{headingElement}</div> : null}
        <div className="wp-row">
          {renderColumns(
            cn(
              'grid grid-cols-1 gap-6',
              columnCount > 1 && 'md:grid-cols-2',
              columnCount > 2 && 'lg:grid-cols-3',
            ),
          )}
          {linkList}
        </div>
      </Section>
    )
  }

  // sideHeading
  return (
    <Section tone={tone}>
      <div className="wp-row">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">{headingElement}</div>
          <div className="col-span-2 flex flex-col gap-6 md:col-span-8 md:pt-4">
            {renderColumns(cn('grid grid-cols-1 gap-6', columnCount > 1 && 'md:grid-cols-2'))}
            {linkList}
          </div>
        </div>
      </div>
    </Section>
  )
}
