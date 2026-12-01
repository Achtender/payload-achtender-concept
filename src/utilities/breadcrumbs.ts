import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

import type { BreadcrumbItem } from '@/components/Breadcrumbs'
import type { Category, Page } from '@/payload-types'
import { PROJECTS_BASE_PATH, toHref } from './paths'
import type { RouteMatch } from './resolveRoute'

const HOME: BreadcrumbItem = { label: 'Home', href: '/' }

type NestedBreadcrumbs = Page['breadcrumbs'] | Category['breadcrumbs']

const fromNestedDocs = (breadcrumbs: NestedBreadcrumbs): BreadcrumbItem[] =>
  (breadcrumbs ?? [])
    .filter((crumb) => crumb.label)
    .map((crumb) => ({ label: crumb.label as string, href: crumb.url ? toHref(crumb.url) : null }))

/** Title of the page at a path, used to label the projects overview in breadcrumbs. */
const pageTitleAt = cache(async (path: string): Promise<string | null> => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'pages',
    where: { path: { equals: path } },
    limit: 1,
    pagination: false,
    depth: 0,
    select: { title: true },
  })
  return docs[0]?.title ?? null
})

export const getBreadcrumbs = async (match: RouteMatch): Promise<BreadcrumbItem[]> => {
  switch (match.type) {
    case 'page':
      return match.doc.path === '/' ? [] : [HOME, ...fromNestedDocs(match.doc.breadcrumbs)]

    case 'category':
      return [HOME, ...fromNestedDocs(match.doc.breadcrumbs)]

    case 'post': {
      const category = typeof match.doc.category === 'object' ? match.doc.category : null
      return [
        HOME,
        ...fromNestedDocs(category?.breadcrumbs),
        { label: match.doc.title, href: toHref(match.doc.path) },
      ]
    }

    case 'project': {
      const overviewTitle = (await pageTitleAt(PROJECTS_BASE_PATH)) ?? 'Projekte'
      return [
        HOME,
        { label: overviewTitle, href: toHref(PROJECTS_BASE_PATH) },
        { label: match.doc.title, href: toHref(match.doc.path) },
      ]
    }
  }
}

/** Ids of a category and all categories below it (e.g. "Aktuelles" includes "Blog" and "News"). */
export const getCategoryTreeIds = cache(async (category: Category): Promise<number[]> => {
  const payload = await getPayload({ config: configPromise })
  const { docs } = await payload.find({
    collection: 'categories',
    depth: 0,
    limit: 1000,
    pagination: false,
    select: { path: true },
  })

  const prefix = `${category.path}/`
  return [category.id, ...docs.filter((doc) => doc.path?.startsWith(prefix)).map((doc) => doc.id)]
})
