import { notFound } from 'next/navigation'
import React from 'react'

import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { HintStartProject } from '@/components/brand/HintStartProject'
import { type BreadcrumbItem, Breadcrumbs } from '@/components/Breadcrumbs'
import { PostCard } from '@/components/cards/PostCard'
import { Pagination } from '@/components/Pagination'
import type { Category } from '@/payload-types'
import { getCategoryTreeIds } from '@/utilities/breadcrumbs'
import { getGlobal } from '@/utilities/getGlobals'
import { getPosts } from '@/utilities/queries'
import { resolveHref } from '@/utilities/resolveLink'
import { POSTS_PER_ARCHIVE_PAGE } from '@/utilities/resolveRoute'

/** Automatic overview of all posts of a category (and its sub-categories). */
export async function CategoryView({
  category,
  pageNumber,
  breadcrumbs,
}: {
  category: Category
  pageNumber: number
  breadcrumbs: BreadcrumbItem[]
}) {
  const [settings, categoryIds] = await Promise.all([
    getGlobal('settings', 1),
    getCategoryTreeIds(category),
  ])

  const posts = await getPosts({ categoryIds, limit: POSTS_PER_ARCHIVE_PAGE, page: pageNumber })
  if (pageNumber > 1 && !posts.docs.length) notFound()

  const badgeHref = resolveHref(settings.projectBadgeLink) ?? '/projekt-starten/'

  return (
    <>
      <div className="wp-section">
        <div className="wp-row">
          <Breadcrumbs items={breadcrumbs} />
        </div>
        <div className="wp-row">
          <div className="relative grid grid-cols-2 gap-8 md:grid-cols-12">
            <div className="col-span-2 md:col-span-10 lg:col-span-9">
              <h1 className="page-text-display -ml-1.5">
                {category.archiveTitle || category.title}
              </h1>
            </div>
            <HintStartProject href={badgeHref} className="hidden md:block" />
          </div>
        </div>
      </div>

      <section className="wp-section" aria-label="Beiträge">
        <div className="wp-row">
          {posts.docs.length ? (
            <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {posts.docs.map((post) => (
                <li key={post.id}>
                  <PostCard post={post} headingLevel="h2" />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-base">Hier gibt es noch keine Beiträge.</p>
          )}
        </div>
        <div className="wp-row">
          <Pagination
            basePath={category.path ?? '/'}
            currentPage={pageNumber}
            totalPages={posts.totalPages}
          />
        </div>
      </section>

      <CallToActionBlock
        blockType="callToAction"
        tone="dark"
        useDefaults
        showContact
        context={{ index: 99 }}
      />
    </>
  )
}
