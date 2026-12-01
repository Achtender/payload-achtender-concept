import type { Metadata } from 'next'
import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { getPayload } from 'payload'
import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { AdminBarDocument } from '@/components/AdminBar/AdminBarDocument'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { FooterCta } from '@/components/layout/FooterCta'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { getBreadcrumbs, getCategoryTreeIds } from '@/utilities/breadcrumbs'
import { generateMeta } from '@/utilities/generateMeta'
import { findRedirect } from '@/utilities/getRedirects'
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

  // Redirects from the "Weiterleitungen" collection win, also over existing pages
  // (e.g. when a page was replaced). They run before rendering to send a real HTTP redirect.
  const redirectTo = await findRedirect(path)
  if (redirectTo) {
    if (redirectTo.permanent) permanentRedirect(redirectTo.target)
    redirect(redirectTo.target)
  }

  const match = await resolveRoute(path, draft)
  if (!match) notFound()

  const breadcrumbs = await getBreadcrumbs(match)

  return (
    <>
      {draft ? <LivePreviewListener /> : null}
      <AdminBarDocument
        collection={match.type === 'category' ? 'categories' : `${match.type}s`}
        id={match.doc.id}
      />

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

      {match.type !== 'page' || match.doc.showProjectCta !== false ? <FooterCta /> : null}
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { isEnabled: draft } = await draftMode()
  const { segments } = await params
  const match = await resolveRoute(toPath(segments), draft)
  return generateMeta(match)
}
