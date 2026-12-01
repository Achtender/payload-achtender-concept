import { convertHTMLToLexical, editorConfigFactory } from '@payloadcms/richtext-lexical'
import { JSDOM } from 'jsdom'
import type { SanitizedConfig } from 'payload'

import {
  articleLexical,
  defaultLexical,
  headlineLexical,
  simpleLexical,
} from '../../src/fields/defaultLexical'
import { WORDPRESS_URL } from './wordpress'

type EditorName = 'article' | 'default' | 'simple' | 'headline'
type EditorConfig = Awaited<ReturnType<typeof editorConfigFactory.fromEditor>>
export type LexicalValue = ReturnType<typeof convertHTMLToLexical>

const editors = {
  article: articleLexical,
  default: defaultLexical,
  simple: simpleLexical,
  headline: headlineLexical,
}

/** Converts HTML (from WordPress or written in the seed data) to Lexical editor state. */
export class RichTextConverter {
  private configs = new Map<EditorName, EditorConfig>()

  constructor(private config: SanitizedConfig) {}

  private async editorConfig(name: EditorName) {
    if (!this.configs.has(name)) {
      this.configs.set(
        name,
        await editorConfigFactory.fromEditor({ config: this.config, editor: editors[name] }),
      )
    }
    return this.configs.get(name)!
  }

  /**
   * @param uploads Media ids for `<img>` sources, keyed by the original `src`.
   */
  async fromHTML(
    html: string,
    editor: EditorName = 'default',
    uploads: Map<string, number> = new Map(),
  ): Promise<LexicalValue> {
    const cleaned = cleanHTML(html, editor, uploads)
    const value = convertHTMLToLexical({
      editorConfig: await this.editorConfig(editor),
      html: cleaned,
      JSDOM,
    })
    normaliseUploadIds(value.root)
    return value
  }
}

/**
 * Prepares WordPress HTML for the Lexical importer:
 * - unwraps layout `<div>`s, removes attributes like `dir` or `data-*`
 * - turns absolute links to the old site into relative paths
 * - maps headings to the levels allowed by the editor
 * - replaces images with upload references
 */
export function cleanHTML(html: string, editor: EditorName, uploads: Map<string, number>) {
  const dom = new JSDOM(`<body>${html}</body>`)
  const doc = dom.window.document
  const body = doc.body

  body.querySelectorAll('script, style, noscript, iframe').forEach((node) => node.remove())

  // Unwrap structural wrappers (e.g. `<div class="el-p">` in the legal pages).
  body
    .querySelectorAll('div, span:not([style*="font-weight"]), section, article')
    .forEach((node) => {
      node.replaceWith(...Array.from(node.childNodes))
    })

  body.querySelectorAll('*').forEach((node) => {
    for (const attribute of Array.from(node.attributes)) {
      const keep = ['href', 'src', 'target', 'rel', 'alt'].includes(attribute.name)
      if (!keep) node.removeAttribute(attribute.name)
    }
  })

  // Links: make links to the old site relative and keep trailing slashes.
  const siteHost = new URL(WORDPRESS_URL).host
  body.querySelectorAll('a[href]').forEach((anchor) => {
    const href = anchor.getAttribute('href') || ''
    try {
      const url = new URL(href, WORDPRESS_URL)
      if (url.host === siteHost && !url.pathname.startsWith('/wp-content/')) {
        anchor.setAttribute('href', `${url.pathname}${url.search}${url.hash}`)
      }
    } catch {
      // keep as is
    }
  })

  // Headings
  const allowed = editor === 'article' || editor === 'default' ? ['H2', 'H3', 'H4'] : []
  body.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((heading) => {
    let tag = heading.tagName
    if (tag === 'H1') tag = 'H2'
    if (tag === 'H5' || tag === 'H6') tag = 'H4'
    const replacement = doc.createElement(allowed.includes(tag) ? tag : 'p')
    if (!allowed.includes(tag)) {
      const strong = doc.createElement('strong')
      strong.append(...Array.from(heading.childNodes))
      replacement.append(strong)
    } else {
      replacement.append(...Array.from(heading.childNodes))
    }
    heading.replaceWith(replacement)
  })

  // Images: upload nodes in articles, removed elsewhere.
  body.querySelectorAll('img').forEach((image) => {
    const id = uploads.get(image.getAttribute('src') || '')
    if (id && editor === 'article') {
      const replacement = doc.createElement('img')
      replacement.setAttribute('data-lexical-upload-relation-to', 'media')
      replacement.setAttribute('data-lexical-upload-id', String(id))
      // Images must not sit inside paragraphs for the importer.
      const parent = image.closest('p, figure')
      if (parent) parent.replaceWith(replacement)
      else image.replaceWith(replacement)
    } else {
      image.remove()
    }
  })
  body.querySelectorAll('figure, figcaption').forEach((node) => {
    if (!node.querySelector('img')) node.replaceWith(...Array.from(node.childNodes))
  })

  // Remove empty paragraphs and non-breaking spaces.
  body.querySelectorAll('p').forEach((paragraph) => {
    if (!paragraph.textContent?.replace(/ /g, ' ').trim() && !paragraph.querySelector('img')) {
      paragraph.remove()
    }
  })

  return body.innerHTML.replace(/ /g, ' ').replace(/>\s+</g, '><').trim()
}

type Node = { type?: string; value?: unknown; children?: Node[] }

/** The importer stores upload ids as strings, Postgres uses numeric ids. */
function normaliseUploadIds(node: Node) {
  if (node.type === 'upload' && typeof node.value === 'string' && /^\d+$/.test(node.value)) {
    node.value = Number(node.value)
  }
  node.children?.forEach(normaliseUploadIds)
}
