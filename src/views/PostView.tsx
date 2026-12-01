import React from 'react'

import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { type BreadcrumbItem, Breadcrumbs } from '@/components/Breadcrumbs'
import { PostCard, postMeta } from '@/components/cards/PostCard'
import { PostCarousel } from '@/components/cards/PostCarousel'
import RichText from '@/components/RichText'
import type { Post } from '@/payload-types'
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
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.publishedAt ?? post.createdAt,
    dateModified: post.updatedAt,
    mainEntityOfPage: `${getServerSideURL()}${toHref(post.path)}`,
    image: image?.url ? `${getServerSideURL()}${image.url}` : undefined,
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

      <CallToActionBlock
        blockType="callToAction"
        tone="dark"
        useDefaults
        showContact
        context={{ index: 99 }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
    </article>
  )
}
