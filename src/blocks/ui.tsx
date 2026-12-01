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
  /** Project tags, only passed to the first block of a project. */
  projectTags?: string[]
}

export const toneClassName = (tone?: Tone | string | null) => {
  switch (tone) {
    case 'cream':
      return 'page-bg-header'
    case 'mint':
      return 'page-bg-form-card'
    // Yellow is no longer used
    // case 'yellow':
    //   return 'bg-tone-yellow'
    case 'dark':
      return 'bg-tone-dark text-primary-foreground'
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

/**
 * Small label used as section title in the left column: uppercase ("PROJEKTE"), or in
 * normal case for the sections of a project ("Details").
 */
export function SideLabel({
  children,
  as: Tag = 'h2',
  uppercase = true,
  className,
}: {
  children: React.ReactNode
  as?: 'h2' | 'h3' | 'p' | 'span'
  uppercase?: boolean
  className?: string
}) {
  return (
    <Tag className={cn('wp-hint h-auto min-h-5', !uppercase && 'normal-case', className)}>
      {children}
    </Tag>
  )
}

/** Tags of a project in the left column, separated by "·". */
export function ProjectTags({ tags }: { tags?: string[] }) {
  if (!tags?.length) return null
  return (
    <ul className="flex list-none flex-row flex-wrap gap-1 p-0 text-base">
      {tags.map((tag, index) => (
        <li key={tag}>
          {tag}
          {index < tags.length - 1 ? <span aria-hidden> ·</span> : null}
        </li>
      ))}
    </ul>
  )
}

/** Small bordered badge, e.g. "Auf Anfrage". */
export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="w-fit border border-current px-3 py-1 text-sm font-semibold uppercase">
      {children}
    </span>
  )
}
