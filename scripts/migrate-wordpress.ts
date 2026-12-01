/**
 * Imports the content of the WordPress site (achtender.com) into Payload.
 *
 *   pnpm migrate:wordpress
 *
 * - Posts, projects (ae_reference), customers (ae_customer), categories, tags
 *   and the legal pages are read from the public WordPress REST API.
 * - Pages built with Bricks are defined in scripts/content/pages.ts.
 * - Uploads are imported on demand, so only media that are used end up in Payload.
 *
 * The script is idempotent: documents are matched by path/slug/file name and
 * updated, so it can be run again (e.g. right before the launch).
 */
import config from '@payload-config'
import { getPayload, type Payload } from 'payload'

import { normalizePath } from '../src/utilities/paths'
import { pages, legalPages } from './content/pages'
import * as site from './content/site'
import { ContentContext, type PageSpec } from './lib/context'
import { MediaImporter } from './lib/media'
import { RichTextConverter, type LexicalValue } from './lib/richtext'
import { upsert } from './lib/upsert'
import {
  decodeEntities,
  stripTags,
  type WPCustomer,
  type WPFlexibleRow,
  type WPImage,
  type WPLink,
  type WPPage,
  type WPPost,
  type WPReference,
  type WPSlimSeo,
  type WPTerm,
  wpFetchAll,
} from './lib/wordpress'

const SITE_SUFFIX = ' – Achtender'

/** Order of the projects on /referenzen/ of the live site, others follow. */
const PROJECT_ORDER = [
  'pwt-heidenheim',
  'tierhilfe-ostalb-e-v',
  'ok-go-mobilitaets-ag-stadtlandbus-app',
  'jff-gefaehrdungsatlas',
  'wwg-rebrand-und-leitsystem',
  'eule-design',
  'buendnis-fuer-demokratie-und-menschenrechte',
  'storchenweiher',
  'walter-solar',
  'praxisklinik-keweloh',
  'dh-gartenbau',
  'hylab',
]

// ---------------------------------------------------------------------------
// SEO

/** Slim SEO stores generated values as well; only keep values that were written by hand. */
function seoFrom(slim: WPSlimSeo | undefined, title: string) {
  const meta: { title?: string; description?: string; noindex?: boolean } = {}
  if (!slim) return meta

  const slimTitle = decodeEntities(slim.title).trim()
  const defaultTitles = [`${title} - Achtender`, `${title} – Achtender`, title]
  if (slimTitle && !defaultTitles.includes(slimTitle)) {
    meta.title = slimTitle.replace(/\s*[|–-]\s*Achtender$/, '') + SITE_SUFFIX
  }

  const description = decodeEntities(slim.description).trim()
  // Generated descriptions are cut after 160 characters.
  if (description && description.length < 158) meta.description = description

  if (slim.noindex) meta.noindex = true
  return meta
}

/** Names the blocks after their heading, so the block list in the admin is readable. */
const withBlockNames = (layout: unknown[]) =>
  (layout as Record<string, unknown>[]).map((block) => {
    const name = [block.heading, block.label, block.text].find(
      (value): value is string => typeof value === 'string' && value.trim().length > 0,
    )
    return name && !block.blockName ? { ...block, blockName: name.slice(0, 60) } : block
  })

const cleanExcerpt = (html: string) =>
  stripTags(html)
    .replace(/\s*\[(…|&hellip;|\.\.\.)\]\s*$/, '…')
    .trim()

// ---------------------------------------------------------------------------

async function main() {
  const payload = await getPayload({ config })
  const log = (message: string) => payload.logger.info(message)

  const media = new MediaImporter(payload)
  const richText = new RichTextConverter(payload.config)
  const ctx = new ContentContext(payload, media, richText)

  log('Loading WordPress data …')
  await media.loadIndex()
  const [wpCategories, wpTags, wpPosts, wpPages, wpReferences, wpCustomers] = await Promise.all([
    wpFetchAll<WPTerm>('categories'),
    wpFetchAll<WPTerm>('tags'),
    wpFetchAll<WPPost>('posts'),
    wpFetchAll<WPPage>('pages'),
    wpFetchAll<WPReference>('ae_reference'),
    wpFetchAll<WPCustomer>('ae_customer'),
  ])

  // 1. Categories --------------------------------------------------------------
  log('Categories …')
  const categoryIds = new Map<number, number>()
  const categoryIdsBySlug = new Map<string, number>()
  for (const category of site.categories) {
    const parent = 'parent' in category ? categoryIdsBySlug.get(category.parent) : undefined
    const { id } = await upsert(
      payload,
      'categories',
      { slug: { equals: category.slug } },
      {
        title: category.title,
        archiveTitle: 'archiveTitle' in category ? category.archiveTitle : undefined,
        description: 'description' in category ? category.description : undefined,
        slug: category.slug,
        generateSlug: false,
        parent: parent ?? null,
      },
    )
    categoryIdsBySlug.set(category.slug, id)
    const wp = wpCategories.find((term) => term.slug === category.wpSlug)
    if (wp) categoryIds.set(wp.id, id)
  }

  // 2. Tags --------------------------------------------------------------------
  log('Tags …')
  const tagIds = new Map<number, number>()
  for (const tag of wpTags) {
    const { id } = await upsert(
      payload,
      'tags',
      { slug: { equals: tag.slug } },
      {
        title: decodeEntities(tag.name),
        slug: tag.slug,
        generateSlug: false,
      },
    )
    tagIds.set(tag.id, id)
  }

  // 3. Customers ----------------------------------------------------------------
  log('Customers …')
  for (const customer of [...wpCustomers].reverse()) {
    const name = decodeEntities(customer.acf?.ae_customer_name || customer.title.rendered)
    const logo = customer.acf?.ae_customer_logo
    if (!logo) {
      payload.logger.warn(`  customer without logo skipped: ${name}`)
      continue
    }
    await upsert(
      payload,
      'customers',
      { name: { equals: name } },
      {
        name,
        location: customer.acf?.ae_customer_location || undefined,
        website: customer.acf?.ae_customer_link || undefined,
        logo: await media.fromUrl(logo.url, `Logo ${name}`),
      },
    )
  }

  // 4. Forms --------------------------------------------------------------------
  log('Forms …')
  for (const form of await site.forms(ctx)) {
    const { key, ...data } = form
    const { id } = await upsert(payload, 'forms', { title: { equals: data.title } }, data)
    ctx.forms.set(key, id)
  }

  // 5. Projects -----------------------------------------------------------------
  log('Projects …')
  const orderedReferences = [...wpReferences].sort((a, b) => {
    const indexA = PROJECT_ORDER.indexOf(a.slug)
    const indexB = PROJECT_ORDER.indexOf(b.slug)
    return (indexA < 0 ? 999 : indexA) - (indexB < 0 ? 999 : indexB) || a.id - b.id
  })
  for (const reference of orderedReferences) {
    const title = decodeEntities(reference.title.rendered)
    const rows = (reference.acf?.ae_flexible_source?.formatted_value ||
      reference.acf?.ae_flexible ||
      []) as WPFlexibleRow[]

    await upsert(
      payload,
      'projects',
      { slug: { equals: reference.slug } },
      {
        title,
        slug: reference.slug,
        generateSlug: false,
        excerpt: stripTags(reference.excerpt.rendered),
        coverImage: await media.fromWordPressId(reference.featured_media, title),
        tags: reference.tags.map((id) => tagIds.get(id)).filter(Boolean),
        layout: withBlockNames(await mapFlexibleRows(rows, ctx, richText)),
        publishedAt: reference.date,
        meta: seoFrom(reference.meta?.slim_seo, title),
      },
    )
    log(`  project: ${title}`)
  }

  // 6. Posts --------------------------------------------------------------------
  log('Posts …')
  for (const post of wpPosts) {
    const title = decodeEntities(post.title.rendered)
    const category = post.categories.map((id) => categoryIds.get(id)).find(Boolean)
    if (!category) {
      payload.logger.warn(`  post without category skipped: ${title}`)
      continue
    }

    // Images inside the text become uploads.
    const uploads = new Map<string, number>()
    for (const match of post.content.rendered.matchAll(/<img[^>]+src="([^"]+)"/g)) {
      const id = await media.fromUrl(match[1])
      if (id) uploads.set(match[1], id)
    }

    await upsert(
      payload,
      'posts',
      { slug: { equals: post.slug } },
      {
        title,
        slug: post.slug,
        generateSlug: false,
        category,
        heroImage: await media.fromWordPressId(post.featured_media, title),
        excerpt: cleanExcerpt(post.excerpt.rendered),
        content: await richText.fromHTML(post.content.rendered, 'article', uploads),
        publishedAt: post.date,
        meta: seoFrom(post.meta?.slim_seo, title),
      },
    )
    log(`  post: ${title}`)
  }

  // 7. Pages --------------------------------------------------------------------
  // First pass: create all pages so links between them can be resolved.
  log('Pages …')
  const allPages: PageSpec[] = [
    ...pages,
    ...legalPages.map((legal) => ({
      path: legal.path,
      title: legal.title,
      wpSlug: legal.wpSlug,
      layout: async () => {
        const wpPage = wpPages.find((page) => page.slug === legal.wpSlug)
        return [
          {
            blockType: 'hero',
            variant: 'dense',
            title: await ctx.headline(legal.title),
            showProjectBadge: false,
            background: 'none',
          },
          {
            blockType: 'prose',
            content: await richText.fromHTML(wpPage?.content.rendered ?? '', 'article'),
          },
        ]
      },
    })),
  ].sort(
    (a, b) => normalizePath(a.path).split('/').length - normalizePath(b.path).split('/').length,
  )

  for (const spec of allPages) {
    await savePage(payload, spec, [], wpPages)
  }
  // Second pass: content.
  for (const spec of allPages) {
    await savePage(payload, spec, await spec.layout(ctx), wpPages)
    log(`  page: ${normalizePath(spec.path)}`)
  }

  // 8. Globals ------------------------------------------------------------------
  log('Header, footer and company data …')
  const context = { disableRevalidate: true }
  await payload.updateGlobal({ slug: 'header', data: await site.header(ctx), context })
  await payload.updateGlobal({ slug: 'footer', data: await site.footer(ctx), context })
  await payload.updateGlobal({ slug: 'settings', data: await site.settings(ctx), context })

  // 9. Redirects ----------------------------------------------------------------
  log('Redirects …')
  const redirects = [
    ...site.redirects,
    // URLs of the previous Next.js site
    ...wpPosts.map((post) => ({
      from: `/archiv/${post.slug}/`,
      to: `${pathOfPost(post, categoryIds)}`,
    })),
    ...wpReferences.map((reference) => ({
      from: `/projekte/${reference.slug}/`,
      to: `/referenzen/${reference.slug}`,
    })),
  ].filter((redirect) => redirect.to)

  for (const redirect of redirects) {
    const to = await ctx.link(redirect.to)
    await upsert(
      payload,
      'redirects',
      { from: { equals: redirect.from } },
      {
        from: redirect.from,
        type: '301',
        to:
          to.type === 'reference'
            ? { type: 'reference', reference: to.reference }
            : { type: 'custom', url: to.url },
      },
    )
  }

  log(`Done. ${media.created} media files imported.`)
}

function pathOfPost(post: WPPost, categoryIds: Map<number, number>) {
  // Posts keep their WordPress URL, which is derived from the category.
  const wpCategory = post.categories[0]
  if (!categoryIds.has(wpCategory)) return ''
  const slugs: Record<number, string> = {
    1: '/aktuelles/blog',
    84: '/aktuelles/news',
    85: '/linsen-mit-spatzle',
  }
  return slugs[wpCategory] ? `${slugs[wpCategory]}/${post.slug}` : ''
}

async function savePage(payload: Payload, spec: PageSpec, layout: unknown[], wpPages: WPPage[]) {
  const path = normalizePath(spec.path)
  const segments = path.split('/').filter(Boolean)
  const slug = segments.length ? segments[segments.length - 1] : 'home'
  const parentPath = segments.length > 1 ? `/${segments.slice(0, -1).join('/')}` : null

  let parent: number | null = null
  if (parentPath) {
    const { docs } = await payload.find({
      collection: 'pages',
      where: { path: { equals: parentPath } },
      limit: 1,
      depth: 0,
      draft: true,
    })
    parent = docs[0]?.id ?? null
  }

  const wpPage = wpPages.find((page) => page.slug === (spec.wpSlug ?? slug))
  const meta = { ...seoFrom(wpPage?.meta?.slim_seo, spec.title), ...spec.meta }

  const existing = await payload.find({
    collection: 'pages',
    where: { path: { equals: path } },
    limit: 1,
    depth: 0,
    draft: true,
  })

  const data = {
    title: spec.title,
    slug,
    generateSlug: false,
    parent,
    showProjectCta: spec.showProjectCta ?? true,
    meta,
    _status: spec.status ?? 'published',
    ...(layout.length || !existing.docs[0] ? { layout: withBlockNames(layout) } : {}),
  }

  const context = { disableRevalidate: true }
  if (existing.docs[0]) {
    await payload.update({
      collection: 'pages',
      id: existing.docs[0].id,
      data: data as never,
      context,
    })
  } else {
    await payload.create({ collection: 'pages', data: data as never, context })
  }
}

// ---------------------------------------------------------------------------
// Projects: SCF flexible content → blocks

async function mapFlexibleRows(
  rows: WPFlexibleRow[],
  ctx: ContentContext,
  richText: RichTextConverter,
) {
  const image = async (value: unknown) => {
    const img = value as WPImage | false | null | undefined
    return img && img.url ? ctx.media.fromUrl(img.url, img.alt || img.title) : null
  }
  const html = async (value: unknown): Promise<LexicalValue | undefined> =>
    typeof value === 'string' && value.trim() ? richText.fromHTML(value, 'default') : undefined
  const link = async (value: unknown) => {
    const wpLink = value as WPLink | false | null | undefined
    if (!wpLink || !wpLink.url) return null
    return ctx.link(relative(wpLink.url), decodeEntities(wpLink.title) || wpLink.url, {
      newTab: wpLink.target === '_blank' || !relative(wpLink.url).startsWith('/'),
    })
  }
  const linkRows = async (value: unknown) => {
    const list = (Array.isArray(value) ? value : []) as Array<{ ae_link?: WPLink }>
    const result = []
    for (const row of list) {
      const resolved = await link(row.ae_link)
      if (resolved) result.push({ link: resolved })
    }
    return result
  }

  const blocks: Record<string, unknown>[] = []

  for (const row of rows) {
    switch (row.acf_fc_layout) {
      case 'ae_ref_image': {
        const id = await image(row.image)
        if (id) blocks.push({ blockType: 'gallery', layout: 'single', images: [{ image: id }] })
        break
      }
      case 'ae_ref_image_list': {
        const ids = []
        for (const key of ['ae_img_one', 'ae_img_two', 'ae_img_three', 'ae_img_four']) {
          const id = await image(row[key])
          if (id) ids.push({ image: id })
        }
        if (ids.length) blocks.push({ blockType: 'gallery', layout: 'pairs', images: ids })
        break
      }
      case 'ae_ref_introduction':
        blocks.push({
          blockType: 'projectIntro',
          label: (row.ae_section_heading as string) || undefined,
          imageOne: await image(row.ae_img_one),
          heading: (row.ae_heading as string) || undefined,
          content: await html(row.ae_content),
          imageTwo: await image(row.ae_img_two),
          imageThree: await image(row.ae_img_three),
        })
        break
      case 'ae_ref_reveal': {
        const labelLink = await link(row.ae_section_link)
        blocks.push({
          blockType: 'projectReveal',
          label: (row.ae_section_heading as string) || undefined,
          enableLabelLink: Boolean(labelLink),
          labelLink: labelLink ?? undefined,
          imageOne: await image(row.ae_img_one),
          heading: (row.ae_heading as string) || undefined,
          contentOne: await html(row.ae_content_one),
          contentTwo: await html(row.ae_content_two),
          imageTwo: await image(row.ae_img_two),
          imageThree: await image(row.ae_img_three),
        })
        break
      }
      case 'ae_ref_accordion': {
        const items = (Array.isArray(row.ae_accordion) ? row.ae_accordion : []) as Array<{
          ae_accordion_trigger?: string
          ae_accordion_content?: string
        }>
        blocks.push({
          blockType: 'accordion',
          heading: (row.ae_section_heading as string) || undefined,
          items: await Promise.all(
            items.map(async (item) => ({
              title: item.ae_accordion_trigger || '',
              content: await html(item.ae_accordion_content),
            })),
          ),
        })
        break
      }
      case 'ae_ref_callout':
        blocks.push({
          blockType: 'text',
          layout: 'sideHeading',
          heading: (row.ae_section_heading as string) || undefined,
          columns: [
            { content: await html(row.ae_content), links: await linkRows(row.ae_link_list) },
          ],
        })
        break
      case 'ae_ref_referral_list':
        blocks.push({
          blockType: 'linkList',
          layout: 'sideLabel',
          heading: 'Links',
          links: await linkRows(row.ae_link_list),
        })
        break
      default:
        ctx.payload.logger.warn(`  unknown project layout: ${row.acf_fc_layout}`)
    }
  }

  return blocks
}

const relative = (url: string) => {
  try {
    const parsed = new URL(url)
    return parsed.host === 'achtender.com' || parsed.host === 'www.achtender.com'
      ? `${parsed.pathname}${parsed.hash}`
      : url
  } catch {
    return url
  }
}

// `payload run` imports this module and exits afterwards, so wait for the migration here.
await main()
