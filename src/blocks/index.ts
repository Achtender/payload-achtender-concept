import type { Block } from 'payload'

import { Accordion } from './Accordion/config'
import { CallToAction } from './CallToAction/config'
import { CollectionFeed } from './CollectionFeed/config'
import { ContactPerson } from './ContactPerson/config'
import { EventCard } from './EventCard/config'
import { FeatureGrid } from './FeatureGrid/config'
import { FormBlock } from './Form/config'
import { Gallery } from './Gallery/config'
import { Hero } from './Hero/config'
import { LinkList } from './LinkList/config'
import { MediaText } from './MediaText/config'
import { Pricing } from './Pricing/config'
import { ProjectIntro } from './ProjectIntro/config'
import { ProjectReveal } from './ProjectReveal/config'
import { Prose } from './Prose/config'
import { Statement } from './Statement/config'
import { Text } from './Text/config'

/** Blocks available in the `layout` field of pages. */
export const pageBlocks: Block[] = [
  Hero,
  Statement,
  Text,
  Prose,
  MediaText,
  Accordion,
  FeatureGrid,
  LinkList,
  Gallery,
  CollectionFeed,
  CallToAction,
  Pricing,
  EventCard,
  FormBlock,
  ContactPerson,
  ProjectIntro,
  ProjectReveal,
]

/** Blocks available in the `layout` field of projects (the header is generated from the project). */
export const projectBlocks: Block[] = [
  Gallery,
  ProjectIntro,
  ProjectReveal,
  Text,
  Accordion,
  LinkList,
  MediaText,
  CallToAction,
]
