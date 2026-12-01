import React from 'react'

import { CustomersGrid } from '@/components/cards/CustomersGrid'
import { PostCard } from '@/components/cards/PostCard'
import { PostCarousel } from '@/components/cards/PostCarousel'
import { ProjectCard } from '@/components/cards/ProjectCard'
import { CMSLink } from '@/components/Link'
import type { CollectionFeedBlock as CollectionFeedBlockProps } from '@/payload-types'
import { getCustomers, getPosts, getProjects, relationIds } from '@/utilities/queries'
import { cn } from '@/utilities/ui'
import { type BlockContext, Section, SideLabel } from '../ui'

type Props = CollectionFeedBlockProps & { context: BlockContext }

export async function CollectionFeedBlock(props: Props) {
  const { headingStyle, heading, enableLink, link, tone } = props

  const content = await renderFeed(props)
  if (!content) return null

  const moreLink =
    enableLink && link ? (
      <CMSLink {...link}>
        {link.label}
        {heading ? <span className="sr-only">: {heading}</span> : null}
      </CMSLink>
    ) : null

  if (headingStyle === 'label') {
    return (
      <Section tone={tone}>
        <div className="wp-row grid! grid-cols-2 md:grid-cols-12">
          <div className="col-span-2 flex flex-col gap-1 md:col-span-3 lg:col-span-2">
            {heading ? <SideLabel>{heading}</SideLabel> : null}
            {moreLink}
          </div>
          <div className="col-span-2 min-w-0 md:col-span-9 lg:col-span-10">{content}</div>
        </div>
      </Section>
    )
  }

  return (
    <Section tone={tone}>
      {headingStyle === 'heading' && (heading || moreLink) ? (
        <div className="wp-row">
          <div className="flex flex-col items-baseline justify-between gap-4 md:flex-row">
            {heading ? <h2 className="page-h2-balance">{heading}</h2> : null}
            {moreLink}
          </div>
        </div>
      ) : null}
      <div className="wp-row">
        {content}
        {headingStyle === 'none' && moreLink ? <div>{moreLink}</div> : null}
      </div>
    </Section>
  )
}

async function renderFeed(props: Props): Promise<React.ReactNode> {
  const { source, populateBy, limit } = props
  const isSelection = populateBy === 'selection'

  if (source === 'projects') {
    const projects = await getProjects({
      ids: isSelection ? relationIds(props.selectedProjects) : undefined,
      limit: limit ?? undefined,
    })
    if (!projects.length) return null

    return (
      <ul className="page-pattern-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    )
  }

  if (source === 'customers') {
    const customers = await getCustomers({
      ids: isSelection ? relationIds(props.selectedCustomers) : undefined,
      featured: populateBy === 'featured',
      limit: limit ?? undefined,
    })
    if (!customers.length) return null

    return <CustomersGrid customers={customers} shuffle={props.shuffle} />
  }

  // posts
  const { docs: posts } = await getPosts({
    ids: isSelection ? relationIds(props.selectedPosts) : undefined,
    categoryIds: populateBy === 'latest' ? relationIds(props.categories) : undefined,
    limit: limit ?? undefined,
  })
  if (!posts.length) return null

  const headingLevel = props.headingStyle === 'none' ? 'h2' : 'h3'

  if (props.layout === 'carousel') {
    const wide = props.headingStyle !== 'label'
    return (
      <PostCarousel
        label={props.heading ?? undefined}
        itemClassName={cn('sm:basis-1/2', wide ? 'md:basis-1/3' : 'lg:basis-1/3')}
        items={posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            aspect={props.imageAspect}
            headingLevel={headingLevel}
          />
        ))}
      />
    )
  }

  const [first, ...rest] = posts
  const featured = props.layout === 'featured'

  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {(featured ? [first] : []).map((post) => (
        <li key={post.id} className="sm:col-span-2 lg:col-span-3">
          <PostCard post={post} aspect={props.imageAspect} featured headingLevel={headingLevel} />
        </li>
      ))}
      {(featured ? rest : posts).map((post) => (
        <li key={post.id}>
          <PostCard post={post} aspect={props.imageAspect} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  )
}
