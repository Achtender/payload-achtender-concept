import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { HintStartProject } from '@/components/brand/HintStartProject'
import { type BreadcrumbItem, Breadcrumbs } from '@/components/Breadcrumbs'
import { projectTagLine } from '@/components/cards/ProjectCard'
import type { Project } from '@/payload-types'
import { getGlobal } from '@/utilities/getGlobals'
import { resolveHref } from '@/utilities/resolveLink'

export async function ProjectView({
  project,
  breadcrumbs,
}: {
  project: Project
  breadcrumbs: BreadcrumbItem[]
}) {
  const settings = await getGlobal('settings', 1)
  const badgeHref = resolveHref(settings.projectBadgeLink) ?? '/projekt-starten/'
  const tags = projectTagLine(project)

  return (
    <article>
      <div className="wp-section">
        <div className="wp-row">
          <Breadcrumbs items={breadcrumbs} />
        </div>
        <div className="wp-row">
          <div className="relative grid grid-cols-2 gap-8 md:grid-cols-12">
            <div className="col-span-2 md:col-span-10 lg:col-span-9">
              {/* The introduction is the visible headline, the title is announced to screen readers. */}
              <h1>
                <span className="sr-only">{project.title}: </span>
                <span className="page-h1-excerpt block whitespace-pre-line">{project.excerpt}</span>
              </h1>
            </div>
            <HintStartProject href={badgeHref} className="hidden md:block" />
          </div>
        </div>
        {tags ? (
          <div className="wp-row">
            <p className="text-base text-muted-foreground">{tags}</p>
          </div>
        ) : null}
      </div>

      <RenderBlocks blocks={project.layout} breadcrumbs={breadcrumbs} />
    </article>
  )
}
