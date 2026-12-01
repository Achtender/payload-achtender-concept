import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'

import { afterAll, beforeAll, describe, expect, it } from 'vitest'

let payload: Payload

const context = { disableRevalidate: true }
const suffix = Date.now().toString(36)
const created: Array<{ collection: 'pages' | 'posts' | 'categories'; id: number }> = []

const emptyRichText = {
  root: {
    type: 'root',
    format: '' as const,
    indent: 0,
    version: 1,
    direction: null,
    children: [
      {
        type: 'paragraph',
        version: 1,
        format: '',
        indent: 0,
        direction: null,
        children: [
          {
            type: 'text',
            version: 1,
            text: 'Test',
            format: 0,
            detail: 0,
            mode: 'normal',
            style: '',
          },
        ],
      },
    ],
  },
}

describe('Content paths', () => {
  beforeAll(async () => {
    payload = await getPayload({ config: await config })
  })

  afterAll(async () => {
    for (const { collection, id } of created.reverse()) {
      await payload.delete({ collection, id, context }).catch(() => null)
    }
  })

  it('stores the full path of nested pages', async () => {
    const parent = await payload.create({
      collection: 'pages',
      data: { title: `Test Eltern ${suffix}`, slug: `test-eltern-${suffix}`, _status: 'published' },
      context,
    })
    created.push({ collection: 'pages', id: parent.id })

    const child = await payload.create({
      collection: 'pages',
      data: {
        title: 'Test Kind',
        slug: `test-kind-${suffix}`,
        parent: parent.id,
        _status: 'published',
      },
      context,
    })
    created.push({ collection: 'pages', id: child.id })

    expect(parent.path).toBe(`/test-eltern-${suffix}`)
    expect(child.path).toBe(`/test-eltern-${suffix}/test-kind-${suffix}`)
  })

  it('stores posts below the path of their category', async () => {
    const category = await payload.create({
      collection: 'categories',
      data: { title: 'Testkategorie', slug: `testkategorie-${suffix}` },
      context,
    })
    created.push({ collection: 'categories', id: category.id })

    const post = await payload.create({
      collection: 'posts',
      data: {
        title: 'Testbeitrag',
        slug: `testbeitrag-${suffix}`,
        category: category.id,
        content: emptyRichText,
        _status: 'published',
      },
      context,
    })
    created.push({ collection: 'posts', id: post.id })

    expect(post.path).toBe(`/testkategorie-${suffix}/testbeitrag-${suffix}`)
    expect(post.readingTime).toBe(1)
  })
})
