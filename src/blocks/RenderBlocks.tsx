import React from 'react'

import type { Page, Post, Project } from '@/payload-types'
import type { BreadcrumbItem } from '@/components/Breadcrumbs'

import { AccordionBlock } from './Accordion/Component'
import { CallToActionBlock } from './CallToAction/Component'
import { CollectionFeedBlock } from './CollectionFeed/Component'
import { ContactPersonBlock } from './ContactPerson/Component'
import { EventCardBlock } from './EventCard/Component'
import { FeatureGridBlock } from './FeatureGrid/Component'
import { FormBlockComponent } from './Form/Component'
import { GalleryBlock } from './Gallery/Component'
import { HeroBlock } from './Hero/Component'
import { LinkListBlock } from './LinkList/Component'
import { MediaTextBlock } from './MediaText/Component'
import { PricingBlock } from './Pricing/Component'
import { ProjectIntroBlock } from './ProjectIntro/Component'
import { ProjectRevealBlock } from './ProjectReveal/Component'
import { ProseBlock } from './Prose/Component'
import { ShowcaseCardsBlock } from './ShowcaseCards/Component'
import { StatementBlock } from './Statement/Component'
import { TextBlock } from './Text/Component'
import type { BlockContext } from './ui'

export type LayoutBlock =
  | NonNullable<Page['layout']>[number]
  | NonNullable<Project['layout']>[number]
  | NonNullable<Post['layout']>[number]

type BlockOfType<T extends LayoutBlock['blockType']> = Extract<LayoutBlock, { blockType: T }>

type BlockRegistry = {
  [T in LayoutBlock['blockType']]: React.ComponentType<BlockOfType<T> & { context: BlockContext }>
}

/** Maps every block type to its component. TypeScript fails if a block type is missing. */
const blockComponents = {
  accordion: AccordionBlock,
  callToAction: CallToActionBlock,
  collectionFeed: CollectionFeedBlock,
  contactPerson: ContactPersonBlock,
  eventCard: EventCardBlock,
  featureGrid: FeatureGridBlock,
  formBlock: FormBlockComponent,
  gallery: GalleryBlock,
  hero: HeroBlock,
  linkList: LinkListBlock,
  mediaText: MediaTextBlock,
  pricing: PricingBlock,
  projectIntro: ProjectIntroBlock,
  projectReveal: ProjectRevealBlock,
  prose: ProseBlock,
  showcaseCards: ShowcaseCardsBlock,
  statement: StatementBlock,
  text: TextBlock,
} satisfies BlockRegistry

type Props = {
  blocks: LayoutBlock[] | null | undefined
  breadcrumbs?: BreadcrumbItem[]
  /** Tags of the project, shown beside the first image of a project. */
  projectTags?: string[]
}

export function RenderBlocks({ blocks, breadcrumbs, projectTags }: Props) {
  if (!blocks?.length) return null

  return (
    <>
      {blocks.map((block, index) => {
        const Component = blockComponents[block.blockType] as React.ComponentType<
          typeof block & { context: BlockContext }
        >
        if (!Component) return null

        const content = (
          <Component
            {...block}
            context={{ breadcrumbs, index, projectTags: index === 0 ? projectTags : undefined }}
          />
        )
        const key = block.id ?? `${block.blockType}-${index}`

        return block.anchor ? (
          <div key={key} id={block.anchor} className="scroll-mt-24">
            {content}
          </div>
        ) : (
          <React.Fragment key={key}>{content}</React.Fragment>
        )
      })}
    </>
  )
}
