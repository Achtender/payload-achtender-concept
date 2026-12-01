import type { Metadata } from 'next'
import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import { getBreadcrumbs, getCategoryTreeIds } from '@/utilities/breadcrumbs'
import { generateMeta } from '@/utilities/generateMeta'
import { normalizePath, PAGINATION_SEGMENT } from '@/utilities/paths'
import { POSTS_PER_ARCHIVE_PAGE, resolveRoute } from '@/utilities/resolveRoute'
import { CategoryView } from '@/views/CategoryView'
import { PostView } from '@/views/PostView'
import { ProjectView } from '@/views/ProjectView'

type Args = {
  params: Promise<{ segments?: string[] }>
}

const toPath = (segments: string[] = []) =>
  normalizePath(segments.map((segment) => decodeURIComponent(segment)).join('/'))

const toSegments = (path: string | null | undefined) =>
  normalizePath(path).split('/').filter(Boolean)

/** Pre-renders every published page, post, project and category archive at build time. */
export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const query = { depth: 0, limit: 0, pagination: false, overrideAccess: false } as const

  const [pages, posts, projects, categories] = await Promise.all([
    payload.find({ collection: 'pages', ...query, select: { path: true } }),
    payload.find({ collection: 'posts', ...query, select: { path: true, category: true } }),
    payload.find({ collection: 'projects', ...query, select: { path: true } }),
    payload.find({ collection: 'categories', depth: 0, limit: 0, pagination: false }),
  ])

  const pagePaths = new Set(pages.docs.map((doc) => normalizePath(doc.path)))
  const params = [...pages.docs, ...posts.docs, ...projects.docs].map((doc) => ({
    segments: toSegments(doc.path),
  }))

  for (const category of categories.docs) {
    const ids = await getCategoryTreeIds(category)
    const count = posts.docs.filter((post) => ids.includes(post.category as number)).length
    const totalPages = Math.max(1, Math.ceil(count / POSTS_PER_ARCHIVE_PAGE))
    const basePath = normalizePath(category.path)

    if (!pagePaths.has(basePath)) params.push({ segments: toSegments(basePath) })
    for (let page = 2; page <= totalPages; page += 1) {
      params.push({ segments: [...toSegments(basePath), PAGINATION_SEGMENT, String(page)] })
    }
  }

  return params
}

export default async function Page({ params }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { segments } = await params
  const path = toPath(segments)

  const match = await resolveRoute(path, draft)

  if (!match) {
    return <PayloadRedirects url={path} />
  }

  const breadcrumbs = await getBreadcrumbs(match)

  return (
    <>
      {/* Redirects also apply to existing pages, e.g. when a page was moved. */}
      <PayloadRedirects disableNotFound url={path} />
      {draft ? <LivePreviewListener /> : null}

      {match.type === 'page' ? (
        <article>
          {match.doc.layout?.[0]?.blockType !== 'hero' && breadcrumbs.length ? (
            <div className="wp-section pb-0">
              <div className="wp-row">
                <Breadcrumbs items={breadcrumbs} />
              </div>
            </div>
          ) : null}
          <RenderBlocks blocks={match.doc.layout} breadcrumbs={breadcrumbs} />
        </article>
      ) : null}

      {match.type === 'post' ? <PostView post={match.doc} breadcrumbs={breadcrumbs} /> : null}

      {match.type === 'project' ? (
        <ProjectView project={match.doc} breadcrumbs={breadcrumbs} />
      ) : null}

      {match.type === 'category' ? (
        <CategoryView
          category={match.doc}
          pageNumber={match.pageNumber}
          breadcrumbs={breadcrumbs}
        />
      ) : null}
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { isEnabled: draft } = await draftMode()
  const { segments } = await params
  const match = await resolveRoute(toPath(segments), draft)
  return generateMeta(match)
}
