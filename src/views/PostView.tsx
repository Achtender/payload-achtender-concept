import React from 'react'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { type BreadcrumbItem, Breadcrumbs } from '@/components/Breadcrumbs'
import { PostCard, postMeta } from '@/components/cards/PostCard'
import { PostCarousel } from '@/components/cards/PostCarousel'
import { imageSizes, Media } from '@/components/Media'
import RichText from '@/components/RichText'
import type { Post } from '@/payload-types'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { getServerSideURL } from '@/utilities/getURL'
import { toHref } from '@/utilities/paths'
import { getPosts } from '@/utilities/queries'

export async function PostView({
  post,
  breadcrumbs,
}: {
  post: Post
  breadcrumbs: BreadcrumbItem[]
}) {
  const category = typeof post.category === 'object' ? post.category : null
  const meta = postMeta(post)

  const { docs: related } = category
    ? await getPosts({ categoryIds: [category.id], limit: 4 })
    : { docs: [] }
  const morePosts = related.filter((item) => item.id !== post.id).slice(0, 3)

  const image = post.heroImage && typeof post.heroImage === 'object' ? post.heroImage : null
  // Shown only inside the post; the Beitragsbild (heroImage) is for cards and sharing.
  const headerImage =
    post.headerImage && typeof post.headerImage === 'object' ? post.headerImage : null
  const sections = post.layout ?? []
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.publishedAt ?? post.createdAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: `${getServerSideURL()}${toHref(post.path)}`,
    image: image?.url ? `${getServerSideURL()}${getMediaUrl(image.url)}` : undefined,
    publisher: { '@type': 'Organization', name: 'Achtender GmbH' },
  }

  return (
    <article>
      <div className="wp-section">
        <div className="wp-row">
          <Breadcrumbs items={breadcrumbs} />
        </div>
        <div className="wp-row grid! grid-cols-2 md:grid-cols-12">
          <div className="col-span-2 flex flex-col gap-4 md:col-span-10 lg:col-span-9">
            <h1 className="page-h1-dense">{post.title}</h1>
            {meta ? <p className="text-base text-muted-foreground">{meta}</p> : null}
          </div>
        </div>
      </div>

      {headerImage ? (
        <div className="wp-section">
          <div className="wp-row">
            <Media
              resource={headerImage}
              className="relative aspect-video w-full overflow-hidden bg-muted"
              imgClassName="object-cover"
              size={imageSizes.full}
              fill
              loading="eager"
            />
          </div>
        </div>
      ) : null}

      <div className="wp-section">
        <div className="wp-row grid! grid-cols-2 md:grid-cols-12">
          <div className="col-span-2 md:col-span-10 lg:col-span-8">
            <RichText
              data={post.content}
              className="prose-lg prose-headings:mt-10 prose-h2:text-3xl prose-h3:text-2xl"
            />
          </div>
        </div>
      </div>

      {sections.length ? (
        <>
          <div className="wp-section">
            <div className="wp-row">
              <hr className="border-border" />
            </div>
          </div>
          <RenderBlocks blocks={sections} />
        </>
      ) : null}

      {morePosts.length ? (
        <section className="wp-section" aria-labelledby="more-posts">
          <div className="wp-row">
            <h2 id="more-posts" className="page-h2-balance">
              {category?.title ? `Mehr aus ${category.title}` : 'Weitere Beiträge'}
            </h2>
          </div>
          <div className="wp-row">
            <PostCarousel
              label="Weitere Beiträge"
              itemClassName="sm:basis-1/2 md:basis-1/3"
              items={morePosts.map((item) => (
                <PostCard key={item.id} post={item} />
              ))}
            />
          </div>
        </section>
      ) : null}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </article>
  )
}
