import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { HintStartProject } from '@/components/brand/HintStartProject'
import { type BreadcrumbItem, Breadcrumbs } from '@/components/Breadcrumbs'
import { ProjectTags } from '@/blocks/ui'
import { projectTags } from '@/components/cards/ProjectCard'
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
  const tags = projectTags(project)
  // As on achtender.com, the tags are shown beside the first image of the project.
  const first = project.layout?.[0]
  const tagsBesideImage =
    first?.blockType === 'gallery' && first.layout === 'single' && !first.label

  return (
    <article>
      <div className="wp-section">
        <div className="wp-row">
          <Breadcrumbs items={breadcrumbs} />
        </div>
        <div className="wp-row">
          <div className="relative grid grid-cols-2 gap-6 md:grid-cols-12">
            <div className="col-span-2 md:col-span-10 lg:col-span-9 xl:col-span-10">
              {/* The introduction is the visible headline, the title is announced to screen readers. */}
              <h1>
                <span className="sr-only">{project.title}: </span>
                <span className="page-lead block whitespace-pre-line">{project.excerpt}</span>
              </h1>
            </div>
            <HintStartProject href={badgeHref} className="hidden lg:block" />
          </div>
        </div>
        {tags.length && !tagsBesideImage ? (
          <div className="wp-row">
            <ProjectTags tags={tags} />
          </div>
        ) : null}
      </div>

      <RenderBlocks
        blocks={project.layout}
        breadcrumbs={breadcrumbs}
        projectTags={tagsBesideImage ? tags : undefined}
      />
    </article>
  )
}
