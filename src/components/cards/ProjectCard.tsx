import Link from 'next/link'
import React from 'react'

import { imageSizes, Media } from '@/components/Media'
import type { Project } from '@/payload-types'
import { toHref } from '@/utilities/paths'

export const projectTagLine = (project: Pick<Project, 'tags'>) =>
  (project.tags ?? [])
    .map((tag) => (typeof tag === 'object' ? tag.title : null))
    .filter(Boolean)
    .join(' · ')

/** Project teaser: image, title and tags (from the previous SectionPreviewProjects). */
export function ProjectCard({ project }: { project: Project }) {
  const href = toHref(project.path)
  const tags = projectTagLine(project)

  return (
    <li className="flex h-full flex-col gap-3">
      <Link href={href} className="block overflow-hidden" aria-hidden tabIndex={-1}>
        <Media
          resource={project.coverImage}
          alt=""
          imgClassName="aspect-video w-full bg-muted object-cover transition-transform duration-500 hover:scale-[1.02]"
          size={imageSizes.half}
        />
      </Link>

      <div className="flex flex-1 flex-col gap-x-4 gap-y-1 lg:flex-row">
        <div className="block flex-none lg:max-w-36">
          <Link href={href} className="hover:text-primary">
            <span className="line-clamp-2 text-base">{project.title}</span>
          </Link>
        </div>
        {tags ? (
          <div className="block">
            <span className="line-clamp-2 text-base text-muted-foreground">{tags}</span>
          </div>
        ) : null}
      </div>
    </li>
  )
}
