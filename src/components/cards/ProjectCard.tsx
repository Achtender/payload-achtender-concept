import Link from 'next/link'
import React from 'react'

import { imageSizes, Media } from '@/components/Media'
import type { Project } from '@/payload-types'
import { toHref } from '@/utilities/paths'
import { cn } from '@/utilities/ui'

export const projectTags = (project: Pick<Project, 'tags'>) =>
  (project.tags ?? [])
    .map((tag) => (typeof tag === 'object' ? tag.title : null))
    .filter((title): title is string => Boolean(title))

export const projectTagLine = (project: Pick<Project, 'tags'>) =>
  projectTags(project).join(' · ')

/** Tags separated by "·", in the text colour (as on achtender.com). */
export function TagList({ tags, className }: { tags: string[]; className?: string }) {
  if (!tags.length) return null
  return (
    <ul className={cn('inline list-none p-0', className)}>
      {tags.map((tag, index) => (
        <li key={tag} className="inline">
          {tag}
          {index < tags.length - 1 ? <span aria-hidden> · </span> : null}
        </li>
      ))}
    </ul>
  )
}

/** Project teaser: image, then the title followed by the tags on the same line. */
export function ProjectCard({ project }: { project: Project }) {
  const href = toHref(project.path)
  const tags = projectTags(project)

  return (
    <li className="flex h-full flex-col gap-6">
      <Link href={href} className="block overflow-hidden bg-muted" aria-hidden tabIndex={-1}>
        <Media
          resource={project.coverImage}
          alt=""
          imgClassName="aspect-video w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
          size={imageSizes.half}
        />
      </Link>

      <div className="text-base">
        <Link href={href} className="mr-2 font-semibold hover:text-muted-foreground">
          {project.title}
        </Link>
        <TagList tags={tags} />
      </div>
    </li>
  )
}
