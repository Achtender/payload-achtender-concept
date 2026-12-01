import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { Category, Page, Post, Project } from '@/payload-types'
import { normalizePath, PAGINATION_SEGMENT, PROJECTS_BASE_PATH } from './paths'

export type RouteMatch =
  | { type: 'page'; doc: Page }
  | { type: 'post'; doc: Post }
  | { type: 'project'; doc: Project }
  | { type: 'category'; doc: Category; pageNumber: number }

const paginationPattern = new RegExp(`^(.*)/${PAGINATION_SEGMENT}/(\\d+)$`)

/**
 * Finds the document for a URL path. Order of precedence:
 * pages, projects (below /referenzen), posts, category archives.
 */
export const resolveRoute = cache(
  async (rawPath: string, draft: boolean): Promise<RouteMatch | null> => {
    const path = normalizePath(rawPath)
    const payload = await getPayload({ config: configPromise })

    // Drafts are only visible in draft mode (access control otherwise only returns published docs).
    const options = { draft, overrideAccess: draft, limit: 1, pagination: false } as const

    const pages = await payload.find({
      collection: 'pages',
      ...options,
      depth: 2,
      where: { path: { equals: path } },
    })
    if (pages.docs[0]) return { type: 'page', doc: pages.docs[0] }

    if (path.startsWith(`${PROJECTS_BASE_PATH}/`)) {
      const projects = await payload.find({
        collection: 'projects',
        ...options,
        depth: 2,
        where: { path: { equals: path } },
      })
      if (projects.docs[0]) return { type: 'project', doc: projects.docs[0] }
    }

    const posts = await payload.find({
      collection: 'posts',
      ...options,
      depth: 2,
      where: { path: { equals: path } },
    })
    if (posts.docs[0]) return { type: 'post', doc: posts.docs[0] }

    // Category archives, optionally paginated: /aktuelles/blog/ or /aktuelles/blog/page/2/
    const paginated = path.match(paginationPattern)
    const categoryPath = paginated ? normalizePath(paginated[1]) : path
    const pageNumber = paginated ? Number(paginated[2]) : 1

    if (pageNumber >= 1) {
      const categories = await payload.find({
        collection: 'categories',
        depth: 1,
        limit: 1,
        pagination: false,
        where: { path: { equals: categoryPath } },
      })
      if (categories.docs[0]) {
        return { type: 'category', doc: categories.docs[0], pageNumber }
      }
    }

    return null
  },
)

export const POSTS_PER_ARCHIVE_PAGE = 12
