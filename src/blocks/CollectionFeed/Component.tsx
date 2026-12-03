import React from 'react'

import { CustomerTile } from '@/components/cards/CustomerTile'
import { PostCard } from '@/components/cards/PostCard'
import { PostCarousel } from '@/components/cards/PostCarousel'
import { ProjectCard } from '@/components/cards/ProjectCard'
import { ShuffleList } from '@/components/cards/ShuffleList'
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

  const isGenericMoreLink = link?.label?.trim().toLowerCase() === 'mehr'
  const moreLink =
    enableLink && link ? (
      <CMSLink {...link}>
        {isGenericMoreLink && heading ? (
          <>
            <span aria-hidden>{link.label}</span>
            <span className="sr-only">Alle ansehen: {heading}</span>
          </>
        ) : (
          link.label
        )}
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

  // A random selection needs all candidates, the list picks `limit` of them in the browser.
  const shuffle = Boolean(props.shuffle) && !isSelection
  const queryLimit = shuffle ? undefined : (limit ?? undefined)

  if (source === 'projects') {
    const projects = await getProjects({
      ids: isSelection ? relationIds(props.selectedProjects) : undefined,
      limit: queryLimit,
    })
    if (!projects.length) return null

    return (
      <ShuffleList className="page-pattern-grid" limit={limit} shuffle={shuffle}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ShuffleList>
    )
  }

  if (source === 'customers') {
    const customers = await getCustomers({
      ids: isSelection ? relationIds(props.selectedCustomers) : undefined,
      featured: populateBy === 'featured',
      limit: queryLimit,
    })
    if (!customers.length) return null

    return (
      <ShuffleList
        className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4"
        limit={limit}
        shuffle={shuffle}
      >
        {customers.map((customer) => (
          <CustomerTile key={customer.id} customer={customer} />
        ))}
      </ShuffleList>
    )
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
