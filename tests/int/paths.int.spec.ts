import { describe, expect, it } from 'vitest'

import { cleanHTML } from '../../scripts/lib/richtext'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { joinPath, normalizePath, slugify, toHref } from '@/utilities/paths'
import { resolveHref } from '@/utilities/resolveLink'

describe('paths', () => {
  it('normalizes paths to the stored form', () => {
    expect(normalizePath('')).toBe('/')
    expect(normalizePath('/')).toBe('/')
    expect(normalizePath('kontakt/')).toBe('/kontakt')
    expect(normalizePath('//aktuelles//blog/')).toBe('/aktuelles/blog')
  })

  it('joins segments', () => {
    expect(joinPath('/digitale-loesungen', 'wordpress-service')).toBe(
      '/digitale-loesungen/wordpress-service',
    )
    expect(joinPath('', 'kontakt')).toBe('/kontakt')
    expect(joinPath('/', 'kontakt')).toBe('/kontakt')
  })

  it('builds hrefs with trailing slashes', () => {
    expect(toHref('/')).toBe('/')
    expect(toHref('/referenzen/dh-gartenbau')).toBe('/referenzen/dh-gartenbau/')
  })

  it('transliterates German characters in slugs', () => {
    expect(slugify('Digitale Lösungen')).toBe('digitale-loesungen')
    expect(slugify('Straße & Grün')).toBe('strasse-und-gruen')
    expect(slugify('  Über uns!  ')).toBe('ueber-uns')
  })
})

describe('links', () => {
  it('resolves internal references to the document path', () => {
    expect(
      resolveHref({
        type: 'reference',
        reference: { relationTo: 'pages', value: { path: '/kontakt' } },
      }),
    ).toBe('/kontakt/')
  })

  it('keeps custom URLs', () => {
    expect(resolveHref({ type: 'custom', url: 'mailto:hallo@achtender.com' })).toBe(
      'mailto:hallo@achtender.com',
    )
  })

  it('returns null for unresolved references', () => {
    expect(resolveHref({ type: 'reference', reference: { relationTo: 'pages', value: 3 } })).toBe(
      null,
    )
  })
})

describe('media URLs', () => {
  it('removes the trailing slash Payload adds after file names', () => {
    expect(getMediaUrl('/api/media/file/bild.avif/')).toBe('/api/media/file/bild.avif')
    expect(getMediaUrl('/api/media/file/bild.avif/', '2026')).toBe('/api/media/file/bild.avif?2026')
  })
})

describe('WordPress HTML cleanup', () => {
  it('unwraps layout divs, strips attributes and makes site links relative', () => {
    const html = cleanHTML(
      '<div class="el-p"><p dir="auto">Siehe <a href="https://achtender.com/kontakt/" class="x">Kontakt</a></p></div>',
      'article',
      new Map(),
    )
    expect(html).toBe('<p>Siehe <a href="/kontakt/">Kontakt</a></p>')
  })

  it('maps headings to the allowed levels', () => {
    expect(cleanHTML('<h1>Titel</h1><h5>Klein</h5>', 'article', new Map())).toBe(
      '<h2>Titel</h2><h4>Klein</h4>',
    )
  })

  it('replaces images with upload references', () => {
    const html = cleanHTML(
      '<p><img src="https://achtender.com/wp-content/uploads/bild.png" alt=""></p>',
      'article',
      new Map([['https://achtender.com/wp-content/uploads/bild.png', 12]]),
    )
    expect(html).toBe('<img data-lexical-upload-relation-to="media" data-lexical-upload-id="12">')
  })
})
