import React from 'react'

import type { BreadcrumbItem } from '@/components/Breadcrumbs'
import { cn } from '@/utilities/ui'
import type { Tone } from './shared'

/** Context that RenderBlocks passes to every block. */
export type BlockContext = {
  /** Breadcrumbs of the current page (rendered by the hero block). */
  breadcrumbs?: BreadcrumbItem[]
  /** Position of the block in the layout. */
  index: number
}

export const toneClassName = (tone?: Tone | string | null) => {
  switch (tone) {
    case 'cream':
      return 'page-bg-header'
    case 'mint':
      return 'page-bg-form-card'
    case 'yellow':
      return 'bg-tone-yellow'
    case 'dark':
      return 'bg-black text-white'
    default:
      return ''
  }
}

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  tone?: Tone | string | null
  as?: 'section' | 'div'
}

/** Full-width section with vertical spacing and an optional background tone. */
export function Section({
  tone,
  as: Tag = 'section',
  className,
  children,
  ...props
}: SectionProps) {
  const hasTone = tone && tone !== 'none'
  return (
    <Tag
      className={cn(
        'wp-section',
        hasTone && 'my-10 py-16 md:py-20',
        toneClassName(tone),
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}

/** Small uppercase label used as section title in the left column. */
export function SideLabel({
  children,
  as: Tag = 'h2',
  className,
}: {
  children: React.ReactNode
  as?: 'h2' | 'h3' | 'p' | 'span'
  className?: string
}) {
  return <Tag className={cn('wp-hint h-auto min-h-5', className)}>{children}</Tag>
}

/** Small bordered badge, e.g. "Auf Anfrage". */
export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="w-fit border border-current px-3 py-1 text-sm font-semibold uppercase">
      {children}
    </span>
  )
}
