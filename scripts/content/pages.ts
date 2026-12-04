/**
 * Content of the pages, transferred from the Bricks pages of achtender.com
 * (December 2026). Bricks stores page content outside the WordPress REST API,
 * so the text was taken from the rendered pages.
 */
import type { Block, ContentContext, PageSpec } from '../lib/context'

const UPLOADS = '/wp-content/uploads'

type HeroOptions = {
  variant?: 'display' | 'dense' | 'excerpt' | 'home'
  columns?: string[]
  aside?: string
  badge?: boolean
  background?: 'none' | 'cream' | 'mint'
  tagline?: string
}

async function hero(ctx: ContentContext, title: string | string[], options: HeroOptions = {}) {
  const lines = Array.isArray(title) ? title : [title]
  return {
    blockType: 'hero',
    variant: options.variant ?? 'display',
    title: await ctx.headline(...lines),
    tagline: options.tagline,
    textColumns: (options.columns ?? []).map((text) => ({ text })),
    aside: options.aside ? await ctx.rt(options.aside, 'simple') : undefined,
    showProjectBadge: options.badge ?? true,
    background: options.background ?? 'none',
  }
}

/**
 * An accordion entry: text that opens (`html`), or a link to a resource (`target`: a path
 * of the new site or an external URL; the title is the link text).
 */
type Item = {
  title: string
  html?: string
  meta?: string
  links?: Array<[string, string]>
  target?: string
  description?: string
}

async function accordion(
  ctx: ContentContext,
  heading: string,
  items: Item[],
  options: { structuredData?: boolean; intro?: string; anchor?: string } = {},
): Promise<Block> {
  return {
    blockType: 'accordion',
    heading,
    intro: options.intro,
    anchor: options.anchor,
    structuredData: options.structuredData ?? false,
    items: await Promise.all(
      items.map(async (item) =>
        item.target
          ? {
              type: 'link',
              title: item.title,
              meta: item.meta,
              description: item.description,
              link: await ctx.link(item.target),
            }
          : {
              type: 'text',
              title: item.title,
              meta: item.meta,
              content: item.html ? await ctx.rt(item.html) : undefined,
              links: item.links ? await ctx.links(...item.links) : [],
            },
      ),
    ),
  }
}

type Feature = {
  title: string
  text: string
  link?: [string, string]
  badge?: string
  /** Upload URL of the old site, only shown with the style `imageCards`. */
  image?: string
}

async function features(
  ctx: ContentContext,
  heading: string,
  items: Feature[],
  options: {
    intro?: string
    columns?: '2' | '3'
    style?: 'plain' | 'cards' | 'imageCards'
    anchor?: string
  } = {},
): Promise<Block> {
  return {
    blockType: 'featureGrid',
    heading,
    intro: options.intro,
    style: options.style ?? 'plain',
    columns: options.columns ?? '3',
    anchor: options.anchor,
    items: await Promise.all(
      items.map(async (item) => ({
        title: item.title,
        text: item.text,
        badge: item.badge,
        image: item.image ? await ctx.img(item.image) : undefined,
        enableLink: Boolean(item.link),
        link: item.link ? await ctx.link(...item.link) : undefined,
      })),
    ),
  }
}

type Resource = {
  title: string
  /** Path of the new site or an external URL. */
  target: string
  description?: string
  meta?: string
}

/** Further resources: an accordion that only has link entries. */
async function resources(
  ctx: ContentContext,
  heading: string,
  items: Resource[],
  options: { intro?: string; anchor?: string } = {},
): Promise<Block> {
  return accordion(ctx, heading, items, options)
}

async function text(
  ctx: ContentContext,
  options: {
    layout?: 'sideHeading' | 'sideLabel' | 'split' | 'stacked'
    heading?: string
    label?: string
    badge?: string
    columns: string[]
    links?: Array<[string, string]>
    /** Upload URLs of the old site, shown as a row of images below the text. */
    images?: string[]
    tone?: 'none' | 'cream' | 'mint' | 'yellow' | 'dark'
    anchor?: string
  },
): Promise<Block> {
  return {
    blockType: 'text',
    images: options.images ? await Promise.all(options.images.map((url) => ctx.img(url))) : [],
    layout: options.layout ?? 'sideHeading',
    heading: options.heading,
    label: options.label,
    badge: options.badge,
    columns: await Promise.all(
      options.columns.map(async (html) => ({ content: await ctx.rt(html), links: [] })),
    ),
    links: options.links ? await ctx.links(...options.links) : [],
    tone: options.tone ?? 'none',
    anchor: options.anchor,
  }
}

async function advantage(ctx: ContentContext, paragraph: string) {
  return text(ctx, { heading: 'Ihr Vorteil', columns: [`<p>${paragraph}</p>`] })
}

/** Contact at the end of a page, before the further reading (the "byline"). */
const cta = (): Block => ({
  blockType: 'callToAction',
  tone: 'light',
  useDefaults: true,
  showContact: true,
})

/** Articles that fit the digital services, used on the overview and the service pages. */
const DIGITAL_RESOURCES: Resource[] = [
  {
    title: 'In KI-Suchen gefunden werden: Wie Ihre Website in ChatGPT & Co. auftaucht',
    target: '/aktuelles/blog/in-ki-suchen-gefunden-werden-wie-ihre-website-in-chatgpt-co-auftaucht',
    meta: 'Blogartikel · SEO',
  },
  {
    title: 'Warum SEO und UX zusammengehören',
    target:
      '/aktuelles/blog/warum-seo-und-ux-zusammengehoeren-und-wie-sie-damit-ihre-regionale-sichtbarkeit-steigern-koennen',
    description: 'Und wie Sie damit Ihre regionale Sichtbarkeit steigern können.',
    meta: 'Blogartikel · SEO',
  },
  {
    title: '5 Schritte zur Verbesserung Ihrer Website-Performance',
    target: '/aktuelles/blog/5-schritte-zur-verbesserung-ihrer-website-performance',
    meta: 'Blogartikel · Performance',
  },
  {
    title: 'Barrierefreiheit im Web: Warum Sie jetzt handeln sollten',
    target: '/aktuelles/blog/barrierefreiheit-im-web-warum-sie-jetzt-handeln-sollten',
    meta: 'Blogartikel · Barrierefreiheit',
  },
]

async function gallery(
  ctx: ContentContext,
  layout: 'pairs' | 'single' | 'row' | 'strip',
  images: string[],
  options: { label?: string; labelLink?: [string, string]; anchor?: string } = {},
): Promise<Block> {
  return {
    blockType: 'gallery',
    layout,
    label: options.label,
    labelLink: options.labelLink ? await ctx.link(...options.labelLink) : undefined,
    images: await Promise.all(images.map(async (url) => ({ image: await ctx.img(url) }))),
    anchor: options.anchor,
  }
}

async function projectFeed(
  ctx: ContentContext,
  options: { limit?: number; shuffle?: boolean; label?: boolean },
) {
  return {
    blockType: 'collectionFeed',
    source: 'projects',
    populateBy: 'latest',
    limit: options.limit,
    shuffle: options.shuffle ?? false,
    headingStyle: options.label === false ? 'none' : 'label',
    heading: options.label === false ? undefined : 'Projekte',
    enableLink: options.label !== false,
    link:
      options.label === false ? undefined : await ctx.link('/referenzen', 'Alle Projekte ansehen'),
  }
}

async function postFeed(
  ctx: ContentContext,
  options: {
    categories: string[]
    heading: string
    headingStyle: 'label' | 'heading'
    layout: 'grid' | 'carousel' | 'featured'
    limit?: number
    aspect?: 'video' | 'square'
    link?: [string, string]
  },
) {
  return {
    blockType: 'collectionFeed',
    source: 'posts',
    populateBy: 'latest',
    categories: await Promise.all(options.categories.map((path) => ctx.categoryId(path))),
    limit: options.limit,
    layout: options.layout,
    imageAspect: options.aspect ?? 'video',
    headingStyle: options.headingStyle,
    heading: options.heading,
    enableLink: Boolean(options.link),
    link: options.link ? await ctx.link(...options.link) : undefined,
  }
}

const ADDRESS = `<p>Achtender GmbH<br>Taubentalstraße 4/1<br>73525 Schwäbisch Gmünd</p><p>Telefon <a href="tel:071718762299">07171 876 22 99</a><br>E-Mail <a href="mailto:hallo@achtender.com">hallo@achtender.com</a></p>`

const SERVICE_PAGE_ADVANTAGE =
  'Bei uns laufen Design, Entwicklung und Hosting Hand in Hand. So garantieren wir maximale Performance, Sicherheit und Stabilität ohne Ausfälle und ohne Aufwand für Sie.'

// ---------------------------------------------------------------------------

export const pages: PageSpec[] = [
  {
    path: '/',
    title: 'Achtender – Werbeagentur in Schwäbisch Gmünd',
    wpSlug: 'homepage',
    showProjectCta: false,
    layout: async (ctx) => [
      await hero(ctx, ['Kommunikation,', 'die <em>Menschen</em>', 'erreicht.'], {
        variant: 'home',
        tagline:
          'Verlässlich, kreativ, lecker! Achtender ist die Werbeagentur aus Schwäbisch Gmünd. Wir verbinden Strategie, Design und digitale Lösungen – kooperativ, regional und mit dem Anspruch, Marken langfristig sichtbar zu machen. Der Rest ist gutes Essen.',
      }),
      {
        blockType: 'statement',
        text: 'Achtender steht als Werbeagentur für strategische Kommunikation, Design mit Substanz und digitale Lösungen, die Menschen erreichen. Wir denken Design als Verbindung von Strategie, Inhalt und Technologie. Gemeinsam verfolgen wir die Mission, Marken, Unternehmen und Organisationen authentisch sichtbar und langfristig erfolgreich zu machen.',
        link: await ctx.link('/agentur/#unser-team', 'Unser Team', { newTab: false }),
      },
      await projectFeed(ctx, { limit: 4, shuffle: true }),
      await features(ctx, 'Unsere Leistungen', [
        {
          title: 'Werbeagentur',
          text: 'Wir entwickeln strategische Kommunikation, die funktioniert. Im Fokus stehen präzise Kampagnendesigns und Inhalte, die Wirkung zeigen. Unser Ziel: Marken schaffen, die konsistent auftreten, Haltung zeigen und nachhaltig wahrgenommen werden.',
          link: ['/werbeagentur', 'Werbeagentur entdecken'],
        },
        {
          title: 'Digitale Lösungen',
          text: 'Wir entwickeln digitale Produkte, die zuverlässig performen. Mit unseren WordPress-Services, Hosting-Lösungen, SEO-Betreuung und SEA-Kampagnen schaffen wir die Verbindung zwischen überzeugendem Design, technischer Stabilität und nachhaltiger Sichtbarkeit im Netz.',
          link: ['/digitale-loesungen', 'Digitale Lösungen entdecken'],
        },
        {
          title: 'Strategie & Beratung',
          text: 'Gute Kommunikation beginnt nicht mit Gestaltung oder Technik, sondern mit Verständnis. Wir begleiten Unternehmen bereits in der Analyse- und Strategiephase: Gemeinsam klären wir Ziele, Zielgruppen, Inhalte und Prioritäten und schaffen so die Grundlage für nachhaltige Kommunikation.',
          link: ['/strategie-beratung', 'Beratung entdecken'],
        },
      ]),
      {
        blockType: 'collectionFeed',
        source: 'customers',
        populateBy: 'latest',
        limit: 8,
        shuffle: true,
        headingStyle: 'label',
        heading: 'Unsere Kunden',
        enableLink: true,
        link: await ctx.link('/kunden', 'Alle Kunden ansehen'),
      },
      { blockType: 'callToAction', tone: 'light', useDefaults: true, showContact: true },
      {
        blockType: 'mediaText',
        heading: 'Linsen mit Spätzle – einfach gut!',
        content: await ctx.rt(
          '<p>„Linsen mit Spätzle“ steht bei Achtender für das, was uns wichtig ist: Austausch, Authentizität und gemeinsames Denken. Unser regelmäßiges Kochevent „Linsen mit Spätzle“ ist mehr als ein gemeinsames Essen, es ist ein Stück gelebte Agenturkultur. Hier treffen sich Kunden, Partner und Freunde zum Austausch, zum Lachen und zum Vernetzen. Gute Gespräche, neue Impulse und echtes Miteinander – das ist unser Rezept für gelungene Zusammenarbeit.</p>',
        ),
        links: await ctx.links(['/linsen-mit-spatzle', 'Termine und Anmeldung']),
        image: await ctx.img(
          `${UPLOADS}/2026/09/AE-Startseite-00.avif`,
          'Gäste beim Linsenessen in der Agentur',
        ),
        imagePosition: 'end',
      },
    ],
  },

  {
    path: '/werbeagentur',
    title: 'Werbeagentur',
    layout: async (ctx) => [
      await hero(ctx, 'Kommunikation mit Haltung', {
        columns: [
          'Mit einem klaren Verständnis für Marken, Märkte und Menschen gestalten wir Kommunikation, die Haltung zeigt und Wirkung entfaltet. Unser Ziel: Markenerlebnisse schaffen, die Orientierung bieten und im Gedächtnis bleiben.',
          'Von der Markenentwicklung über Corporate Design und der Erstellung von Webseiten bis zu klassischer Werbung schaffen wir Auftritte, die Wiedererkennung und Vertrauen erzeugen.',
        ],
      }),
      await accordion(ctx, 'Unsere Leistungen', [
        {
          title: 'Markenführung und Strategie',
          html: '<p>Wir entwickeln Marken, die Haltung zeigen und langfristig wirken. Mit strategischer Analyse, klarer Positionierung und starker Markenstory schaffen wir Identitäten, die intern wie extern überzeugen – und Unternehmen, Produkte oder Organisationen authentisch sichtbar machen.</p>',
        },
        {
          title: 'Corporate Design',
          html: '<p>Wir gestalten visuelle Identitäten, die auf den ersten Blick wiedererkennbar sind. Logo, Farben, Typografie und Bildsprache verschmelzen zu einem stimmigen Auftritt, der die Markenpersönlichkeit transportiert. Dank sorgfältiger Dokumentation und klarer Designguidelines können unsere Kunden die entwickelten Designs jederzeit intern wie extern einfach einsetzen.</p>',
        },
        {
          title: 'Brand Design',
          html: '<p>Design ist für uns mehr als Form – es ist Ausdruck, Erlebnis und Haltung zugleich. Wir entwickeln Brand Designs, die Marken unverwechselbar machen und ihre Persönlichkeit sichtbar werden lassen. Jedes Detail – von Farbe über Typografie bis zur Bildsprache – folgt einer klaren Strategie. So entstehen über alle Kanäle hinweg konsistente, kreative und emotional wirksame Markenerlebnisse, die im Gedächtnis bleiben.</p>',
        },
        {
          title: 'Webdesign und UX/UI-Design',
          html: '<p>Wir gestalten Websites und digitale Anwendungen, die Nutzer begeistern und Marken erlebbar machen. Intuitive Navigation, durchdachte Interaktionen und ansprechendes Design verschmelzen mit technischer Zuverlässigkeit zu Erlebnissen, die Inhalte klar vermitteln, Besucher fesseln und die digitale Präsenz nachhaltig stärken.</p>',
        },
        {
          title: 'Employer Branding',
          html: '<p>Wir machen Unternehmen als Arbeitgeber attraktiv und glaubwürdig. Mit klaren Strategien, authentischem Storytelling und kreativen Kommunikationsmaßnahmen stärken wir die Arbeitgebermarke, gewinnen passende Talente und fördern langfristige Bindung und Motivation.</p>',
        },
        {
          title: 'Werbekampagnen',
          html: '<p>Wir entwickeln Kampagnen, die auffallen, überzeugen und nachhaltig wirken. Kreative Konzepte treffen bei uns auf durchdachte Mediaplanung und präzise Zielgruppenansprache. So entstehen Botschaften, die nicht nur im Gedächtnis bleiben, sondern auch messbaren Erfolg liefern – für Marken, die Wirkung erzielen und im Markt sichtbar bleiben.</p>',
        },
        {
          title: 'Illustration',
          html: '<p>Wir entwickeln Illustrationen, die Inhalte verständlich machen und Marken Persönlichkeit verleihen. Jede Illustration folgt einer klaren Idee und fügt sich harmonisch in das Gesamtdesign ein. Damit schaffen wir visuelle Elemente, die komplexe Themen greifbar machen, Aufmerksamkeit schaffen und den Charakter einer Marke unverwechselbar unterstreichen.</p>',
        },
        {
          title: 'Workshops und Mitarbeiterschulung',
          html: '<p>Wir gestalten Workshops und Schulungen, die Teams praxisnah weiterbringen. Ob Markenentwicklung, Corporate Design, Webdesign, Employer Branding oder Werbekampagnen – wir passen Inhalte individuell an, vermitteln unsere Expertise direkt an Ihre Mitarbeitenden und schaffen Wissen, das intern genutzt werden kann, um Projekte erfolgreich umzusetzen.</p>',
        },
      ]),
      await projectFeed(ctx, { limit: 4, shuffle: true }),
    ],
  },

  {
    path: '/digitale-loesungen',
    title: 'Digitale Lösungen',
    // The contact is the byline of the page, the resources come after it.
    showProjectCta: false,
    layout: async (ctx) => [
      await hero(ctx, 'Digitale Lösungen mit Substanz', {
        columns: [
          'Wir entwickeln digitale Produkte, die zuverlässig performen. Mit unseren WordPress-Services, Hosting-Lösungen und SEO-Betreuung integriert in reibungslose Prozesse, schaffen wir die Verbindung zwischen überzeugendem Design, technischer Stabilität und nachhaltiger Sichtbarkeit im Netz.',
          'Dabei verstehen wir uns nicht nur als Dienstleister für Endkunden, sondern auch als zuverlässiger Partner für Agenturen und Freelancer. So können wir gemeinsam Projekte effizient umsetzen, flexibel auf Anforderungen reagieren und digitale Lösungen schaffen, die begeistern und langfristig funktionieren.',
        ],
      }),
      // Every service is visible with a short text and a direct link; no accordion.
      await features(
        ctx,
        'Betreuung & Sichtbarkeit',
        [
          {
            title: 'Service für WordPress-Webseiten',
            text: 'Updates, Sicherheitschecks und Performance-Optimierung: Wir halten Ihre WordPress-Website stabil, sicher und funktional – egal, ob wir sie gebaut haben oder nicht.',
            link: ['/digitale-loesungen/wordpress-service', 'Servicepakete ansehen'],
          },
          {
            title: 'Hosting & Betreuung',
            text: 'Sichere, schnelle und verlässliche Infrastruktur aus Schwäbisch Gmünd, mit hoher Verfügbarkeit und persönlichem Support.',
            link: ['/digitale-loesungen/wordpress-hosting', 'Zum Hosting-Angebot'],
          },
          {
            title: 'Suchmaschinen-Optimierung (SEO)',
            text: 'Technische Optimierung, Keyword-Strategie und gute Inhalte: Wir verbessern Rankings und bringen Ihre Zielgruppe nachhaltig und messbar auf Ihre Website.',
            link: ['/digitale-loesungen/suchmaschinenoptimierung', 'SEO-Leistungen ansehen'],
          },
          {
            title: 'KI-Sichtbarkeit (GEO)',
            text: 'Werden Sie genannt, wenn Kunden ChatGPT, Gemini oder Perplexity nach einem Anbieter fragen? Wir prüfen Ihre Sichtbarkeit in KI-Antworten und verbessern sie.',
            link: ['/digitale-loesungen/ki-sichtbarkeit-geo', 'KI-Sichtbarkeit prüfen'],
          },
          {
            title: 'Google Ads Kampagnen (SEA)',
            text: 'Von der Strategie über Anzeigen und Budget bis zum Monitoring: Kampagnen, die Klicks in qualifizierte Leads und echte Kunden verwandeln.',
            link: ['/digitale-loesungen/ads-kampagnen', 'Google Ads ansehen'],
          },
        ],
        { style: 'cards', columns: '3', anchor: 'leistungen' },
      ),
      await features(
        ctx,
        'Für Projekte und Teams',
        [
          {
            title: 'Webentwicklung für Agenturen und Freelancer',
            text: 'Komplette Entwicklung, Schnittstellen oder individuelle Funktionen: Wir liefern skalierbare Lösungen, die sich nahtlos in Ihre Projekte einfügen.',
            link: ['/digitale-loesungen/fuer-agenturen-und-freelancer', 'Zusammenarbeit ansehen'],
          },
          {
            title: 'Workshops und Mitarbeiterschulung',
            text: 'Redakteurschulungen, Tool-Einweisungen und Marketing-Software: praxisnahe Workshops, die Ihr Team eigenständig machen.',
            link: ['/digitale-loesungen/workshops', 'Workshops ansehen'],
          },
          {
            title: 'Digital Signage',
            badge: 'Auf Anfrage',
            text: 'Inhalte dort zeigen, wo sie wirken – im Eingangsbereich, am Point of Sale oder auf Veranstaltungen. Zentral gesteuert und in Echtzeit aktualisierbar.',
            link: ['/projekt-starten', 'Digital Signage anfragen'],
          },
        ],
        { style: 'cards', columns: '3' },
      ),
      cta(),
      await resources(ctx, 'Wissen zum Nachlesen', DIGITAL_RESOURCES, {
        intro:
          'Leitfäden und Hintergründe zu Sichtbarkeit, Performance und Barrierefreiheit – zum Einlesen vor dem ersten Gespräch.',
      }),
    ],
  },

  // Template for the service pages below /digitale-loesungen/, filled with the SEO
  // content as an example. Not indexed.
  //   Article:  hero, services, content, how we work, (offer), FAQ
  //   Byline:   contact (CTA)
  //   After:    further reading
  {
    path: '/digitale-loesungen/vorlage-leistungsseite',
    title: 'Vorlage: Leistungsseite',
    meta: { noindex: true },
    showProjectCta: false,
    layout: async (ctx) => [
      await hero(ctx, 'Suchmaschinen-Optimierung (SEO)', {
        columns: [
          'In der heutigen digitalen Welt ist es entscheidend, dass Ihre Website bei Suchmaschinen gut platziert ist, um von potenziellen Kunden gefunden zu werden. Mit unseren maßgeschneiderten Strategien sorgen wir dafür, dass Ihre Website in den Suchergebnissen nach oben steigt und Ihre Zielgruppe erreicht.',
          'Als Experten für SEO in und um Schwäbisch Gmünd unterstützen wir kleine und mittlere Unternehmen dabei, ihre Online-Sichtbarkeit zu maximieren und nachhaltigen Erfolg zu erzielen.',
        ],
      }),
      await features(ctx, 'Unsere SEO-Leistungen', [
        {
          title: 'Individuelle Strategien',
          text: 'Jede Website ist anders. Wir entwickeln maßgeschneiderte SEO-Konzepte, die zu Ihren Zielen passen – lokal, regional oder überregional.',
        },
        {
          title: 'Technische Optimierung',
          text: 'Wir verbessern Ladezeiten, Struktur und Nutzererlebnis. Das sorgt für bessere Bewertungen bei Google und mehr Zufriedenheit bei Besuchern.',
        },
        {
          title: 'Content mit Mehrwert',
          text: 'Wir erstellen suchmaschinenrelevante Inhalte, die informieren, begeistern und Vertrauen schaffen.',
        },
      ]),
      // Room for the longer text of a service: one Text block per topic.
      await text(ctx, {
        heading: 'Gefunden werden, wo Ihre Kunden suchen',
        columns: [
          '<p>Die meisten Kaufentscheidungen beginnen mit einer Suche. Wer dort nicht auftaucht, wird nicht verglichen – egal, wie gut das Angebot ist. Suchmaschinen-Optimierung sorgt dafür, dass Ihre Website bei den Begriffen erscheint, mit denen Ihre Kunden tatsächlich suchen.</p><p>Gute SEO ist dabei kein einmaliges Projekt, sondern Pflege: Technik, Inhalte und Verweise entwickeln sich weiter, Wettbewerber ebenso. Deshalb verbinden wir eine gründliche Analyse am Anfang mit regelmäßiger Betreuung danach.</p>',
        ],
        // Optional row of images below the text, aligned with the text column.
        images: [`${UPLOADS}/2026/09/AE-Agentur-01.avif`, `${UPLOADS}/2026/09/AE-Agentur-02.avif`],
      }),
      await text(ctx, {
        heading: 'SEO und KI-Suche',
        columns: [
          '<p>Immer mehr Menschen fragen KI-Assistenten wie ChatGPT nach Anbietern. Eine gute Platzierung bei Google heißt nicht automatisch, dass Sie dort genannt werden. Wir betrachten beides zusammen – mehr dazu auf unserer Seite zur <a href="/digitale-loesungen/ki-sichtbarkeit-geo/">KI-Sichtbarkeit (GEO)</a>.</p>',
        ],
      }),
      // Aspects of the work, not a sequence: a grid of equal tiles, no numbers.
      await features(
        ctx,
        'Worauf es uns ankommt',
        [
          {
            title: 'Strategische Analyse',
            text: 'Wir prüfen Ihre Website, Ihre Platzierungen und Ihr Wettbewerbsumfeld – technisch, inhaltlich und aus Sicht der Nutzer. Daraus entsteht eine klare Strategie für Ihre Ziele.',
          },
          {
            title: 'Keyword-Recherche',
            text: 'Wir finden die Suchbegriffe, die Ihre Zielgruppe tatsächlich verwendet und die für Ihr Unternehmen wichtig sind, und verankern sie gezielt auf Ihrer Website.',
          },
          {
            title: 'On-Page-Optimierung',
            text: 'Meta-Angaben, Überschriften, interne Links und Bilder: Wir sorgen dafür, dass Ihre Seiten technisch sauber sind und Inhalte für Suchmaschinen optimal aufbereitet.',
          },
          {
            title: 'Off-Page-Optimierung',
            text: 'Hochwertige Verweise, relevante Verzeichnisse und gepflegte Profile stärken die Glaubwürdigkeit Ihrer Website und damit ihr Ranking.',
          },
          {
            title: 'Content-Strategie',
            text: 'Wir planen und erstellen Inhalte, die zu Ihrer Zielgruppe und Ihren Keywords passen – von Blogbeiträgen bis zu Leistungsseiten.',
          },
          {
            title: 'Monitoring und Reporting',
            text: 'Wir beobachten die Entwicklung laufend, berichten verständlich über Fortschritte und passen die Maßnahmen an, wenn sich etwas verändert.',
          },
        ],
        { columns: '2' },
      ),
      // Optional: a pricing block goes here when a service has packages.
      await accordion(
        ctx,
        'Häufige Fragen',
        [
          {
            title: 'Wie schnell wirkt Suchmaschinen-Optimierung?',
            html: '<p>Technische Verbesserungen zeigen oft nach wenigen Wochen Wirkung. Inhaltliche Maßnahmen und der Aufbau von Verweisen brauchen meist mehrere Monate, wirken dafür aber nachhaltig.</p>',
          },
          {
            title: 'Betreuen Sie auch Websites, die nicht von Ihnen sind?',
            html: '<p>Ja. Wir starten mit einer Analyse der bestehenden Website und sagen Ihnen offen, was sich mit vertretbarem Aufwand verbessern lässt.</p>',
          },
          {
            title: 'Was ist der Unterschied zwischen SEO und SEA?',
            html: '<p>SEO verbessert Ihre Platzierung in den unbezahlten Suchergebnissen, SEA sind bezahlte Anzeigen, zum Beispiel über Google Ads. Beides lässt sich gut kombinieren.</p>',
          },
          // A link entry between the questions: leads to a resource instead of opening.
          {
            title: 'Wie sichtbar ist meine Website in ChatGPT & Co.?',
            target:
              '/aktuelles/blog/in-ki-suchen-gefunden-werden-wie-ihre-website-in-chatgpt-co-auftaucht',
            meta: 'Blogartikel · mit 10-Minuten-Selbsttest',
          },
        ],
        { structuredData: true },
      ),
      cta(),
      await resources(
        ctx,
        'Weiterlesen',
        DIGITAL_RESOURCES.filter((item) => item.meta?.includes('SEO')),
      ),
    ],
  },

  {
    path: '/digitale-loesungen/wordpress-service',
    title: 'WordPress Service',
    layout: async (ctx) => [
      await hero(ctx, 'Service für WordPress-Webseiten', {
        columns: [
          'Wir bieten Wartungsdienste für professionell betriebene Webseiten und ambitionierte Website-Betreiber. Wir betreuen Webseiten professionell, egal ob von uns erstellt oder nicht. Verfügbarkeit und Sicherheit stehen bei uns an erster Stelle.',
          'Wir implementieren bewährte Sicherheitsmaßnahmen und optimieren die Performance, um Ihren digitalen Auftritt zu stärken. Sorgen Sie dafür, dass Ihre WordPress-Website sicher, schnell und rechtskonform läuft – mit einem Servicevertrag, der zu Ihnen passt.',
        ],
      }),
      await gallery(ctx, 'strip', [
        `${UPLOADS}/2026/09/ae-hylab-showcase.avif`,
        `${UPLOADS}/2026/10/ae-showcase-buendnis-demokratie-menschenrechte.avif`,
        `${UPLOADS}/2026/10/ae-showcase-ok-go.avif`,
        `${UPLOADS}/2026/10/ae-showcase-boot-kreativ.avif`,
        `${UPLOADS}/2026/10/ae-showcase-spider-gmbh.avif`,
        `${UPLOADS}/2026/10/ae-showcase-juze-hammerschlag.avif`,
        `${UPLOADS}/2026/10/ae-showcase-praxisklinik-keweloh.avif`,
        `${UPLOADS}/2026/10/ae-showcase-walter-solar.avif`,
      ]),
      {
        blockType: 'pricing',
        heading: 'Unsere Servicepakete',
        plans: [
          {
            name: 'Starter',
            label: 'Lizenz-/ Sicherheits-Update',
            description:
              'Für alle, die ihre Website selbst betreuen, aber technisch aktuell, sicher und rechtlich konform halten möchten.',
            priceMonthly: '€ 19',
            priceYearly: '€ 190',
            included: [
              'Nutzung und Verlängerung zentraler Agenturlizenzen (z. B. Cookie-, Caching-, Security-Plugins)',
              'Regelmäßige Updates exakt dieser Tools',
              'Kontrolle auf Funktionsfähigkeit nach den Updates',
              'Frühzeitige Sicherheitshinweise bei kritischen Änderungen',
            ].map((text) => ({ text })),
            excluded: [
              'Keine regelmäßigen Updates von WordPress, Themes und anderen Plugins',
              'Kein individueller Support oder Anpassungen enthalten',
            ].map((text) => ({ text })),
          },
          {
            name: 'Professional',
            label: 'Sicher und stabil',
            description:
              'Für alle, die eine stabile Website benötigen und gelegentliche Anpassungen zuverlässig abgedeckt wissen wollen.',
            priceMonthly: '€ 49',
            priceYearly: '€ 490',
            included: [
              'Alles aus dem Starter-Paket',
              'Monatliche Updates (WordPress, Plugins, Themes)',
              'Basis-Sicherheitschecks (All-in-One Security)',
              'Wöchentliche Cloud-Backups',
              '24/7 Monitoring der Erreichbarkeit',
              'inkl. 20 Min. Servicezeit/Monat für Änderungen auf der Webseite',
              'Monatlicher Statusreport',
            ].map((text) => ({ text })),
            excluded: ['Keine Datenschutzprüfung oder erweiterte Sicherheitsfunktionen'].map(
              (text) => ({
                text,
              }),
            ),
          },
          {
            name: 'Business',
            label: 'Komfort',
            description:
              'Für alle, die ihre Website regelmäßig pflegen, absichern und mit erweitertem Serviceaufwand betreut haben möchten.',
            priceMonthly: '€ 89',
            priceYearly: '€ 890',
            included: [
              'Monatliche Updates (WordPress, Plugins, Themes)',
              'Basis-Sicherheitschecks (All-in-One Security)',
              'Tägliche Backups für maximale Datensicherheit',
              '24/7 Monitoring der Erreichbarkeit',
              'inkl. 1 Std. Servicezeit/Monat für Änderungen auf der Webseite',
              'Monatlicher Statusreport',
              'Erweiterter Schutz durch Premium-Sicherheits-Tools (z. B. Wordfence)',
              'Impressum & Datenschutzerklärung aktuell halten',
              'Reaktionszeit bei Support-anfragen < 48 h (werktags)',
            ].map((text) => ({ text })),
            excluded: [
              'Keine proaktive Performance-Optimierung und Sicherheitsüberwachung',
              'Keine Strategische Beratung oder Performance-Optimierung',
            ].map((text) => ({ text })),
          },
          {
            name: 'Performance',
            label: 'Komplett',
            description:
              'Für alle, die ihre Website aktiv weiterentwickeln, technisch optimieren und strategisch ausbauen wollen.',
            priceMonthly: '€ 149',
            priceYearly: '€ 1490',
            included: [
              'Monatliche Updates (WordPress, Plugins, Themes)',
              'Basis-Sicherheitschecks (All-in-One Security)',
              'Tägliche Backups für maximale Datensicherheit',
              '24/7 Monitoring der Erreichbarkeit',
              'inkl. 2 Std. Servicezeit/Monat für Änderungen auf der Webseite',
              'Monatlicher Statusreport',
              'Erweiterter Schutz durch Premium-Sicherheits-Tools (z. B. Wordfence)',
              'Impressum & Datenschutzerklärung aktuell halten',
              'Reaktionszeit bei Support-anfragen < 48 h (werktags)',
              'Proaktive Performance-Optimierung (Caching, Bildoptimierung, Core Web Vitals)',
              'Aktive Sicherheitsüberwachung mit Firewall (z. B. Sucuri, Cloudflare)',
              'Priorisierte Bearbeitung bei Supportfällen',
              'Strategische Kurzanalyse (vierteljährlich)',
              'Beratung zu Tools & Erweiterungen (bis 30 Min./Quartal)',
            ].map((text) => ({ text })),
            excluded: [],
          },
        ],
        note: await ctx.rt(
          '<p><strong>Für alle Pakete gilt:</strong><br>Im Jahrespaket 12 Monate zum Preis von 10.<br>Jede weitere Seite zu gesonderten Konditionen.<br>Alle Preise zzgl. MwSt.</p>',
          'simple',
        ),
      },
    ],
  },

  {
    path: '/digitale-loesungen/wordpress-hosting',
    title: 'WordPress Hosting',
    layout: async (ctx) => [
      await hero(ctx, 'Hosting', {
        columns: [
          'Sicher. Schnell. Zuverlässig. Professionelles Hosting ist die Basis für jede erfolgreiche Website. Wir bieten sicheres und leistungsstarkes Webhosting aus Schwäbisch Gmünd, perfekt abgestimmt auf Design, Technik und Datenschutz.',
        ],
      }),
      await features(ctx, 'Unsere Hosting-Leistungen', [
        {
          title: 'Schnelle Ladezeiten',
          text: 'Optimierte Server sorgen für kurze Ladezeiten und ein reibungsloses Nutzererlebnis.',
        },
        {
          title: 'Höchste Sicherheit',
          text: 'Ihre Daten liegen auf deutschen Servern – DSGVO-konform, geschützt und regelmäßig gesichert.',
        },
        {
          title: 'Volle Kontrolle',
          text: 'Wir erstellen suchmaschinenrelevante Inhalte, die informieren, begeistern und Vertrauen schaffen.',
        },
      ]),
      await accordion(ctx, 'So arbeiten wir', [
        {
          title: 'Analyse und Bedarfsermittlung',
          html: '<p>Gemeinsam prüfen wir die Anforderungen Ihrer Website – Datenvolumen, Traffic, CMS und Sicherheitsanforderungen. So finden wir die passende Hosting-Lösung, die mit Ihrem Projekt wächst.</p>',
        },
        {
          title: 'Einrichtung und technische Umsetzung',
          html: '<p>Wir übernehmen die komplette technische Einrichtung: Domainregistrierung, Serverkonfiguration, SSL-Integration und E-Mail-Setup. Ihre Website wird von Anfang an sicher, schnell und skalierbar aufgesetzt.</p>',
        },
        {
          title: 'Betreuung und Wartung',
          html: '<p>Hosting ist kein einmaliges Setup – es lebt von kontinuierlicher Pflege. Wir übernehmen regelmäßige Backups, Updates und Sicherheitschecks, damit Ihre Website dauerhaft reibungslos funktioniert.</p>',
        },
        {
          title: 'Performance-Optimierung',
          html: '<p>Wir analysieren regelmäßig Ladezeiten, Serverlast und technische Abläufe. So holen wir das Maximum aus Ihrem Hosting heraus – für beste Performance und ein starkes Nutzererlebnis.</p>',
        },
      ]),
      await advantage(ctx, SERVICE_PAGE_ADVANTAGE),
    ],
  },

  {
    path: '/digitale-loesungen/suchmaschinenoptimierung',
    title: 'Suchmaschinen-Optimierung (SEO)',
    layout: async (ctx) => [
      await hero(ctx, 'Suchmaschinen-Optimierung (SEO)', {
        columns: [
          'In der heutigen digitalen Welt ist es entscheidend, dass Ihre Website bei Suchmaschinen gut platziert ist, um von potenziellen Kunden gefunden zu werden. Mit unseren maßgeschneiderten Suchmaschinenoptimierungsstrategien sorgen wir dafür, dass Ihre Website in den Suchergebnissen',
          'nach oben steigt und Ihre Zielgruppe erreicht. Als Experten für SEO in und um Schwäbisch Gmünd unterstützen wir kleine und mittlere Unternehmen dabei, ihre Online-Sichtbarkeit zu maximieren und nachhaltigen Erfolg zu erzielen.',
        ],
      }),
      await features(ctx, 'Unsere SEO-Leistungen', [
        {
          title: 'Individuelle Strategien',
          text: 'Jede Website ist anders. Wir entwickeln maßgeschneiderte SEO-Konzepte, die zu Ihren Zielen passen – lokal, regional oder überregional.',
        },
        {
          title: 'Technische Optimierung',
          text: 'Wir verbessern Ladezeiten, Struktur und Nutzererlebnis. Das sorgt für bessere Bewertungen bei Google und mehr Zufriedenheit bei Besuchern.',
        },
        {
          title: 'Content mit Mehrwert',
          text: 'Wir erstellen suchmaschinenrelevante Inhalte, die informieren, begeistern und Vertrauen schaffen.',
        },
      ]),
      await accordion(ctx, 'So arbeiten wir', [
        {
          title: 'Strategische SEO-Analyse',
          html: '<p>Am Anfang steht eine präzise, datenbasierte und zielgerichtete Analyse. Wir prüfen Ihre aktuelle Website, bewerten Ihre Platzierungen und identifizieren Chancen im Wettbewerbsumfeld. Dabei betrachten wir technische Faktoren, Content-Qualität und Nutzerverhalten. Aus diesen Erkenntnissen entwickeln wir eine klare SEO-Strategie, die auf Ihre Zielgruppe und Ihre Geschäftsziele abgestimmt ist.</p>',
        },
        {
          title: 'Keyword-Recherche',
          html: '<p>Eine gründliche Keyword-Recherche ist der Schlüssel zu einer erfolgreichen SEO-Strategie. Wir identifizieren relevante Suchbegriffe, die Ihre Zielgruppe verwendet, und die für Ihr Unternehmen wichtig sind. Diese Keywords integrieren wir strategisch in Ihre Website, um Ihre Sichtbarkeit in den Suchmaschinen zu erhöhen.</p>',
        },
        {
          title: 'On-Page-Optimierung',
          html: '<p>Die On-Page-Optimierung umfasst alle Maßnahmen, die direkt auf Ihrer Website durchgeführt werden, um deren Ranking zu verbessern. Dazu gehören die Optimierung von Meta-Tags, Überschriften, internen Links und Bildern. Wir sorgen dafür, dass Ihre Website technisch einwandfrei ist und die Inhalte optimal für Suchmaschinen aufbereitet sind.</p>',
        },
        {
          title: 'Off-Page-Optimierung',
          html: '<p>Die Off-Page-Optimierung zielt darauf ab, die Autorität und Relevanz Ihrer Website durch externe Maßnahmen zu erhöhen. Dazu gehört der Aufbau von qualitativ hochwertigen Backlinks, die Teilnahme an relevanten Verzeichnissen und die Pflege von Social-Media-Profilen. Diese Maßnahmen stärken die Glaubwürdigkeit Ihrer Website und verbessern deren Ranking.</p>',
        },
        {
          title: 'Content-Strategie und -Erstellung',
          html: '<p>Hochwertiger Content ist ein zentraler Bestandteil jeder SEO-Strategie. Wir entwickeln eine Content-Strategie, die auf Ihre Zielgruppe und Keywords abgestimmt ist, und erstellen regelmäßigen, relevanten und ansprechenden Content. Durch Blogbeiträge, Artikel, Videos und andere Formate steigern wir die Attraktivität Ihrer Website und halten die Besucher länger auf Ihrer Seite.</p>',
        },
        {
          title: 'Monitoring und Reporting',
          html: '<p>Nach der Implementierung der SEO-Maßnahmen überwachen wir kontinuierlich die Performance Ihrer Website. Wir analysieren die Daten, erstellen regelmäßige Reports und informieren Sie über die Fortschritte und Erfolge. Durch regelmäßiges Monitoring können wir schnell auf Veränderungen reagieren und unsere Strategien anpassen.</p>',
        },
      ]),
      await advantage(
        ctx,
        'Steigern Sie Ihre Online-Sichtbarkeit und erreichen Sie mehr Kunden – lassen Sie uns gemeinsam Ihre SEO-Strategie entwickeln! Vertrauen Sie auf die Expertise unserer Suchmaschinenoptimierung und profitieren Sie von maßgeschneiderten Lösungen, die Ihre Website nach vorne bringen.',
      ),
    ],
  },

  {
    path: '/digitale-loesungen/ki-sichtbarkeit-geo',
    title: 'KI-Sichtbarkeit (GEO)',
    layout: async (ctx) => [
      await hero(ctx, 'KI-Sichtbarkeit (GEO)', {
        columns: [
          'Immer mehr Menschen fragen nicht mehr Google, sondern ChatGPT, Gemini oder Perplexity, wenn sie einen Anbieter suchen. Werden Sie in diesen Antworten genannt – oder Ihre Konkurrenz? Wir finden heraus, wie sichtbar Sie in der KI-Suche aktuell sind, und sorgen dafür, dass sich das verbessert.',
        ],
      }),
      await text(ctx, {
        heading: 'Was ist KI-Sichtbarkeit eigentlich?',
        columns: [
          `<p>Wenn jemand ChatGPT fragt „Wer macht gute [Ihre Leistung] in [Ihrer Region]?", gibt die KI eine Antwort mit ein paar Namen. Ob Sie dort vorkommen, hängt nicht davon ab, wie gut Ihre Website bei Google rankt, sondern davon, was die KI über Sie weiß, wo sie darüber liest und wie eindeutig das formuliert ist.</p>
<p>Das ist GEO: dieselbe Idee wie SEO, aber für KI-Antworten statt für die Google-Trefferliste. Die beiden Welten überlappen sich, sind aber nicht identisch. Eine Seite kann bei Google gut stehen und in ChatGPT trotzdem unsichtbar sein.</p>
<p>Vertiefend dazu: unser Beitrag <a href="/aktuelles/blog/in-ki-suchen-gefunden-werden-wie-ihre-website-in-chatgpt-co-auftaucht/">„In KI-Suchen gefunden werden: Wie Ihre Website in ChatGPT &amp; Co. auftaucht"</a> (inkl. 10-Minuten-Selbsttest).</p>
<h3>Warum das gerade jetzt wichtig wird</h3>
<ul><li>Anfragen an KI-Chatbots zu Dienstleistern und Anbietern nehmen spürbar zu.</li><li>Wer heute in diesen Antworten nicht vorkommt, kämpft morgen gegen einen Vorsprung, den Wettbewerber sich bereits erarbeitet haben.</li><li>Die meisten Unternehmen wissen schlicht nicht, wie sie dort aktuell dastehen, weil es dafür bisher keine einfache Prüfung gab.</li></ul>`,
        ],
      }),
      await features(
        ctx,
        'Was wir für Sie prüfen und tun',
        [
          {
            title: 'Website-Check',
            text: 'Wir prüfen die technische Basis Ihrer Website: Ladezeit, Sicherheit, mobile Darstellung und SEO-Grundlagen. Besonders wichtig dabei: Viele KI-Systeme lesen kein JavaScript. Inhalte, die erst beim Laden im Browser nachgeladen werden, bleiben für sie unsichtbar, selbst wenn Besucher sie ganz normal sehen. Auch eine zu langsam antwortende Website wird bei der KI-Abfrage häufig schlicht übersprungen. Genau das schauen wir uns an.',
          },
          {
            title: 'KI-Schnappschuss',
            text: 'Wir stellen typische Kundenfragen zu Ihrer Branche und Region in ChatGPT, Gemini und Perplexity und halten fest, ob Ihr Unternehmen genannt wird, in welchem Zusammenhang und wer stattdessen empfohlen wird.',
          },
          {
            title: 'Auswertung in verständlicher Sprache',
            text: 'Sie bekommen keine Tabelle voller Fachbegriffe, sondern die drei wichtigsten Befunde, konkret und in einem Satz erklärt: was gerade fehlt, was andere besser machen, wo der schnellste Hebel liegt.',
          },
          {
            title: 'Laufendes Monitoring (optional)',
            text: 'Wer dranbleiben will, bekommt ein monatliches Update: Entwickelt sich Ihre Sichtbarkeit in den KI-Antworten, und was genau hat sich verändert.',
          },
        ],
        { columns: '2' },
      ),
      await text(ctx, {
        heading: 'So läuft der Check ab',
        columns: [
          '<ol><li>Check anfragen: Website-URL und E-Mail-Adresse reichen uns.</li><li>Wir prüfen Ihre Website und stellen die typischen Kundenfragen in den KI-Systemen, persönlich und nicht automatisiert.</li><li>Sie erhalten das Ergebnis per E-Mail mit den drei wichtigsten Befunden.</li><li>Auf Wunsch besprechen wir in einem kurzen, kostenlosen Gespräch, was sich daraus konkret umsetzen lässt</li></ol>',
        ],
        links: [['/projekt-starten', 'Check anfragen']],
      }),
      await accordion(
        ctx,
        'Häufige Fragen',
        [
          {
            title: 'Was ist GEO?',
            html: '<p>GEO steht für Generative Engine Optimization: dafür zu sorgen, dass Ihr Unternehmen in den Antworten von KI-Systemen wie ChatGPT auftaucht, so wie SEO dafür sorgt, dass Sie bei Google gefunden werden.</p>',
          },
          {
            title: 'Wie finde ich heraus, ob mein Unternehmen in ChatGPT sichtbar ist?',
            html: '<p>Am einfachsten über eine strukturierte Prüfung mit mehreren typischen Fragen, die potenzielle Kunden stellen könnten. Genau das ist unser KI-Sichtbarkeits-Check. Einen einfachen Selbsttest zum Ausprobieren finden Sie auch in unserem Blogartikel dazu.</p>',
          },
          {
            title: 'Ist KI-Sichtbarkeit etwas anderes als SEO?',
            html: '<p>Beides hängt zusammen, ist aber nicht dasselbe. Eine gute Platzierung bei Google heißt nicht automatisch, dass eine KI Sie in ihren Antworten nennt. Wir prüfen und bearbeiten beides.</p>',
          },
          {
            title: 'Für wen lohnt sich das?',
            html: '<p>Für jedes Unternehmen, bei dem Kunden online nach einem Anbieter suchen, ganz besonders für lokale und regionale Dienstleister.</p>',
          },
          {
            title: 'Was kostet der erste Check?',
            html: '<p>Der erste KI-Sichtbarkeits-Check ist kostenlos und unverbindlich.</p>',
          },
        ],
        { structuredData: true },
      ),
      await advantage(
        ctx,
        'Steigern Sie Ihre Online-Sichtbarkeit und erreichen Sie mehr Kunden – lassen Sie uns gemeinsam Ihre GEO- und SEO-Strategie entwickeln! Vertrauen Sie auf die Expertise unserer KI- und klassischen Suchmaschinenoptimierung und profitieren Sie von maßgeschneiderten Lösungen, die Ihre Website nach vorne bringen.',
      ),
    ],
  },

  {
    path: '/digitale-loesungen/ads-kampagnen',
    title: 'Google Ads Kampagnen (SEA)',
    layout: async (ctx) => [
      await hero(ctx, 'Google Ads Kampagnen (SEA)', {
        columns: [
          'Online-Werbekampagnen bieten eine effektive Möglichkeit, Ihre Zielgruppe gezielt anzusprechen und Ihre Marketingziele zu erreichen. Unser Team entwickelt maßgeschneiderte Kampagnen für verschiedene Online-Plattformen, um Ihre Reichweite zu maximieren und Ihre Conversion-Rate zu steigern.',
          'Mit unserer Expertise im Online-Marketing helfen wir kleinen und mittleren Unternehmen in Schwäbisch Gmünd und Umgebung, ihre digitale Präsenz zu stärken und messbare Erfolge zu erzielen.',
        ],
      }),
      await features(ctx, 'Unsere SEO-Leistungen', [
        {
          title: 'Zielgerichtete Werbunag',
          text: 'Wir konzipieren und steuern Google-Ads-Kampagnen, die exakt auf Ihre Zielgruppen und Suchanfragen abgestimmt sind. So erreichen Sie Menschen genau in dem Moment, in dem sie aktiv nach Ihren Leistungen oder Produkten suchen.',
        },
        {
          title: 'Kontinuierliches Monitoring',
          text: 'Wir überwachen alle Kampagnen fortlaufend, analysieren Klickzahlen, Conversions und Kostenstrukturen. So erkennen wir frühzeitig Optimierungspotenziale.',
        },
        {
          title: 'Transparente Berichterstattung',
          text: 'Sie erhalten regelmäßig klare, verständliche Auswertungen über den Erfolg Ihrer Kampagnen. Wir zeigen, wie Ihr Budget eingesetzt wird und welche Maßnahmen konkret zum Ergebnis beitragen.',
        },
      ]),
      await accordion(ctx, 'So arbeiten wir', [
        {
          title: 'Analye & Ziele',
          html: '<p>Zu Beginn analysieren wir Ihre aktuellen Marketingaktivitäten, Ihre Zielgruppe und Ihre Wettbewerber. Auf Basis dieser Analyse definieren wir klare Ziele und Kennzahlen für Ihre Online-Werbekampagnen.</p>',
        },
        {
          title: 'Strategieentwicklung',
          html: '<p>Wir entwickeln eine maßgeschneiderte Strategie, die Ihre Marketingziele unterstützt und Ihre Zielgruppe effektiv anspricht. Dabei wählen wir die geeigneten Plattformen, Werbeformate und Taktiken aus, um die bestmöglichen Ergebnisse zu erzielen.</p>',
        },
        {
          title: 'Kampagnenentwicklung',
          html: '<p>Unser kreatives Team erstellt ansprechende und überzeugende Werbematerialien, die Ihre Botschaft klar vermitteln und Ihre Zielgruppe begeistern. Dabei achten wir auf ein konsistentes Branding und eine zielgerichtete Ansprache.</p>',
        },
        {
          title: 'Durchführung',
          html: '<p>Wir setzen Ihre Kampagnen um und übernehmen das tägliche Management. Dazu gehört die Ausspielung der Anzeigen, die Überwachung der Performance und die Anpassung der Strategien, um die Effizienz zu maximieren.</p>',
        },
        {
          title: 'Monitoring',
          html: '<p>Durch kontinuierliches Monitoring und Analyse der Kampagnendaten optimieren wir laufend die Performance. Wir identifizieren Verbesserungspotenziale und passen die Kampagnenstrategien an, um Ihre Ziele effizient zu erreichen.</p>',
        },
        {
          title: 'Reporting',
          html: '<p>Wir liefern Ihnen regelmäßige Berichte über die Performance Ihrer Kampagnen, inklusive detaillierter Analysen und Handlungsempfehlungen. So können Sie den Erfolg Ihrer Werbemaßnahmen nachvollziehen und fundierte Entscheidungen treffen.</p>',
        },
      ]),
      await advantage(ctx, SERVICE_PAGE_ADVANTAGE),
    ],
  },

  {
    path: '/digitale-loesungen/workshops',
    title: 'Workshops',
    layout: async (ctx) => [
      await hero(ctx, 'Workshops und Mitarbeiterschulung', {
        columns: [
          'Wir machen Teams fit für digitale Lösungen. Ob Redakteurschulung, Einweisung in Tools, Bedienung von Websites oder Marketing-Software – unsere individuell angepassten Workshops vermitteln praxisnahes Wissen, stärken die Eigenständigkeit der Mitarbeitenden und sorgen dafür, dass digitale Produkte effektiv genutzt und gepflegt werden.',
          'Dabei geht es nicht um theoretische Schulungen, sondern um konkrete Anwendungsfälle aus Ihrem Arbeitsalltag. Wir zeigen, wie Abläufe effizienter, Inhalte konsistenter und Prozesse nachhaltiger werden. So entsteht Know-how, das bleibt und im täglichen Arbeiten echten Mehrwert schafft.',
        ],
      }),
      await features(ctx, 'Unsere Leistungen', [
        {
          title: 'Individuelle Workshops',
          text: 'Jedes Unternehmen ist anders, deshalb entwickeln wir Workshops, die zu Ihren Zielen und Ihrem Team passen. Wir gestalten Formate, die inspirieren, motivieren und nachhaltig wirken.',
        },
        {
          title: 'Mitarbeiterschulungen mit Praxisbezug',
          text: 'Unsere Schulungen vermitteln Wissen hands-on und anwendungsorientiert. So bleibt das Gelernte nicht Theorie, sondern fließt direkt in den Arbeitsalltag ein.',
        },
        {
          title: 'Strategie- und Kreativworkshops',
          text: 'In moderierten Sessions schaffen wir Raum für Perspektivwechsel, Diskussion und Zusammenarbeit –strukturiert, inspirierend und lösungsorientiert.',
        },
      ]),
      await accordion(ctx, 'So arbeiten wir', [
        {
          title: 'Analye & Ziele',
          html: '<p>Am Anfang steht das Verständnis. Wir klären, welche Themen oder Tools geschult werden sollen, wer teilnimmt und welches Ziel die Schulung verfolgt – zum Beispiel effizientere Websitepflege, konsistentes Content-Management oder eigenständige Marketingaktivitäten.</p>',
        },
        {
          title: 'Konzept & Planung',
          html: '<p>Unsere Schulungen sind praxisorientiert und interaktiv. Wir arbeiten direkt an Beispielen aus Ihren Projekten, vermitteln Wissen Schritt für Schritt und geben konkrete Handlungsempfehlungen, die sofort anwendbar sind.</p>',
        },
        {
          title: 'Durchführung',
          html: '<p>Unser kreatives Team erstellt ansprechende und überzeugende Werbematerialien, die Ihre Botschaft klar vermitteln und Ihre Zielgruppe begeistern. Dabei achten wir auf ein konsistentes Branding und eine zielgerichtete Ansprache.</p>',
        },
        {
          title: 'Nachbearbeitung',
          html: '<p>Nach dem Workshop erhalten Sie bei Bedarf begleitende Materialien, Checklisten oder Kurzanleitungen, um das Gelernte im Alltag zu festigen. Auf Wunsch bieten wir Folgetermine oder individuelle Sprechstunden an, um offene Fragen zu klären und langfristig Sicherheit im Umgang mit den Tools zu schaffen.</p>',
        },
      ]),
      await advantage(ctx, SERVICE_PAGE_ADVANTAGE),
    ],
  },

  {
    path: '/digitale-loesungen/fuer-agenturen-und-freelancer',
    title: 'Webentwicklung für Agenturen und Freelancer',
    layout: async (ctx) => [
      await hero(ctx, 'Webentwicklung für Agenturen und Freelancer', {
        columns: [
          'Eine professionelle Website ist heutzutage unerlässlich, um Ihr Unternehmen online erfolgreich zu präsentieren. Unser Team gestaltet und entwickelt maßgeschneiderte, besucherzentrierte, reaktionsschnelle und suchmaschinenfreundliche Websites, die Ihre Marke optimal repräsentieren und Ihre Zielgruppe ansprechen.',
          'Als Experten für Webdesign in Schwäbisch Gmünd unterstützen wir kleine und mittlere Unternehmen dabei, online erfolgreich zu sein und ihre digitale Präsenz zu stärken.',
        ],
      }),
      await features(ctx, 'Unsere Leistungen', [
        {
          title: 'Design & Funktion',
          text: 'Design und Funktion greifen bei uns ineinander. Das Ergebnis: individuelle Websites, die ästhetisch überzeugen, technisch sauber laufen und klar strukturiert sind.',
        },
        {
          title: 'Benutzerfreundlich & mobilfähig',
          text: 'Wir gestalten Websites, die Spaß machen – auf jedem Gerät. Alle Projekte sind responsive, schnell, sicher und intuitiv zu bedienen.',
        },
        {
          title: 'SEO & technische Performance',
          text: 'Wir denken von Anfang an mit. Saubere Code-Strukturen, schnelle Ladezeiten und klare Inhalte sorgen dafür, dass Ihre Website besser gefunden wird und langfristig erfolgreich bleibt.',
        },
      ]),
      await accordion(ctx, 'So arbeiten wir', [
        {
          title: 'Analye & Ziele',
          html: '<p>Zum Start prüfen wir Ihre aktuelle Website und analysieren Ihre Wettbewerber. Daraus entsteht eine klare Strategie, die Struktur, Inhalte und technische Anforderungen definiert.</p>',
        },
        {
          title: 'Designkonzeption',
          html: '<p>Auf Grundlage Ihrer Marke und Zielgruppe entwickeln wir ein einzigartiges Design. Modern, funktional und auf Ihre Nutzer:innen abgestimmt. Ihr Feedback fließt in jede Phase ein.</p>',
        },
        {
          title: 'Testing & Launch',
          html: '<p>Bevor Ihre Website online geht, testen wir sie auf Herz und Nieren: Funktionalität, Darstellung, Ladezeit. Erst wenn alles reibungslos funktioniert, geht Ihr Projekt live.</p>',
        },
        {
          title: 'Entwicklung & Programmierung',
          html: '<p>Wir setzen Ihr Design technisch präzise um – mit modernen Frameworks und Content-Management-Systemen wie WordPress. Dabei achten wir auf Performance, Sicherheit und Zukunftsfähigkeit.</p>',
        },
        {
          title: 'Wartung & Support',
          html: '<p>Auch nach dem Launch bleiben wir an Ihrer Seite. Mit regelmäßigen Updates, Backups und technischer Betreuung sorgen wir dafür, dass Ihre Website dauerhaft stabil, sicher und aktuell bleibt.</p>',
        },
      ]),
      await advantage(ctx, SERVICE_PAGE_ADVANTAGE),
    ],
  },

  {
    path: '/strategie-beratung',
    title: 'Strategie & Beratung',
    layout: async (ctx) => [
      await hero(ctx, 'Strategische Beratung mit Weitblick', {
        columns: [
          'Wir helfen Unternehmen, die richtige Richtung zu finden, bevor in Gestaltung, Technik oder Kampagnen investiert wird. Mit Klarheit, Struktur und einer realistischen Perspektive für die Umsetzung schaffen wir die Grundlage, auf der die nächsten Schritte wirklich tragen.',
          '„Wo soll es hingehen?“ bleibt die Frage aller Fragen in der langfristigen Kommunikationsarbeit.',
          'Oft beginnt ein Projekt mit einer einfachen Beobachtung: „Unsere Webseite passt nicht mehr zu uns.“, „Wir brauchen einen klareren Auftritt.“, ... Viele Unternehmen erreichen einen Punkt, an dem Gestaltung oder Technik allein nicht weiterführen. Es fehlt an Struktur, Prioritäten und einer klaren Richtung. Genau dort beginnt strategische Beratung.',
        ],
      }),
      await features(ctx, 'Themen, bei denen wir Unternehmen begleiten', [
        {
          title: 'Kommunikation & Marke',
          text: 'Markenauftritt & Kommunikationsstruktur, Strukturierung von Kommunikationsmaßnahmen',
        },
        {
          title: 'Webseite & Sichtbarkeit',
          text: 'Webseitenstrategie & Konzeption, Überarbeitung bestehender Webseiten, SEO- & Sichtbarkeitsstrategie, Inhalte & Nutzerführung',
        },
        {
          title: 'Volle Kontrolle',
          text: 'Digitale Prozesse und Automatisierung, strategische Vorbereitung digitaler Projekte',
        },
      ]),
      await accordion(ctx, 'Der Prozess', [
        {
          title: 'Strategie, die Orientierung schafft',
          html: '<p>Wir unterstützen Unternehmen dabei, Klarheit über ihren Außenauftritt, ihre Kommunikation und digitale Maßnahmen zu gewinnen.</p><p>Dabei geht es nicht um theoretische Konzepte, sondern um eine realistische und umsetzbare Grundlage für die nächsten Schritte.</p><p>Gemeinsam analysieren wir:</p><ul><li>bestehende Kommunikation und Inhalte</li><li>Zielgruppen und Positionierung</li><li>Webseiten und digitale Sichtbarkeit</li><li>Strukturen, Prioritäten und Potenziale</li></ul><p>Daraus entstehen:</p><ul><li>klare Handlungsempfehlungen</li><li>sinnvolle Prioritäten</li><li>strategische Konzepte</li><li>fundierte Entscheidungsgrundlagen für die Umsetzung</li></ul>',
        },
        {
          title: 'Struktur vor Umsetzung',
          html: '<p>Unsere Projekte beginnen in der Regel mit einem gemeinsamen Erstgespräch. Ziel ist es, Herausforderungen, Ziele und Potenziale besser zu verstehen.</p><p>Darauf aufbauend entwickeln wir – je nach Projekt – einen strukturierten Beratungs- und Konzeptionsprozess. Dieser kann beispielsweise Workshops, Analysen, Strukturentwicklung, Inhaltsplanung oder strategische Priorisierung beinhalten.</p><p>Erst auf dieser Grundlage entstehen Gestaltung, technische Umsetzung und konkrete Maßnahmen.</p><p>Denn gute Lösungen entstehen selten spontan – sondern durch Verständnis, Erfahrung und klare Entscheidungen.</p>',
        },
        {
          title: 'Strategische Beratung mit unternehmerischem Blick',
          html: '<p>Achtender verbindet strategische Kommunikation, digitale Lösungen und wirtschaftliches Denken.</p><p>Die Beratung basiert dabei nicht nur auf gestalterischer und technischer Erfahrung, sondern auch auf unternehmerischer Perspektive, strukturiertem Vorgehen und langjähriger Projekterfahrung in Kommunikation, Markenauftritt und digitalen Lösungen.</p><p>Mit Daniel Kientz als Diplom-Wirtschaftsingenieur (FH), MBA fließen zusätzlich wirtschaftliche, strategische und organisatorische Aspekte in die Beratung und Konzeption ein.</p><p>Achtender steht dabei für einen kooperativen, menschlichen und verlässlichen Umgang auf Augenhöhe – mit klarer Kommunikation und langfristiger Perspektive.</p>',
        },
        {
          title: 'Fördermöglichkeiten für strategische Beratung',
          html: '<p>Nach der Implementierung der SEO-Maßnahmen überwachen wir kontinuierlich die Performance Ihrer Website. Wir analysieren die Daten, erstellen regelmäßige Reports und informieren Sie über die Fortschritte und Erfolge. Durch regelmäßiges Monitoring können wir schnell auf Veränderungen reagieren und unsere Strategien anpassen.</p>',
        },
      ]),
      {
        blockType: 'contactPerson',
        heading: 'Ansprechpartner',
        people: [
          {
            name: 'Daniel Kientz',
            role: 'Diplom-Wirtschaftsingenieur (FH), MBA',
            image: await ctx.img(
              `${UPLOADS}/2026/10/ae-daniel-kientz.avif`,
              'Porträt von Daniel Kientz',
            ),
            phone: '07171 876 22 99',
            email: 'support@achtender.com',
          },
        ],
      },
    ],
  },

  {
    path: '/agentur',
    title: 'Agentur',
    layout: async (ctx) => [
      await hero(
        ctx,
        'Lichtdurchflutete Räume, hohe Decken und Platz zur Entfaltung. In unserem Studio über den Dächern von Gmünd entstehen neue Ideen, dürfen sich Projekte entwickeln und Strategien behaupten, Workshops abgehalten und Bilder ausgestellt werden. Wir verstehen unser Studio als offenen Raum, zum Austausch und Entwicklung, Kooperation, aber auch einfach um bei uns mal durchzuatmen. Einfach melden oder vorbeischaun.',
        { variant: 'excerpt' },
      ),
      await gallery(ctx, 'pairs', [
        `${UPLOADS}/2026/09/AE-Agentur-00.avif`,
        `${UPLOADS}/2026/09/AE-Agentur-01.avif`,
        `${UPLOADS}/2026/09/AE-Agentur-03.avif`,
        `${UPLOADS}/2026/09/AE-Agentur-02.avif`,
      ]),
      await gallery(ctx, 'single', [`${UPLOADS}/2026/09/AE-Agentur-04.avif`], {
        label: 'Unser Team',
        anchor: 'unser-team',
      }),
      await text(ctx, {
        layout: 'sideLabel',
        heading: 'Platz für Kreativität',
        columns: [
          '<p>Unsere Agentur bietet flexible Arbeitsplätze für alle, die kreativ denken und konzentriert arbeiten wollen. Ob Freelancer, Studierende oder kleine Teams, hier gibt es Raum für Ideen, Austausch und produktive Tage. Ob einzelne Arbeitsplätze als Hot Desk, Team-Meetings oder Veranstaltungen, die Räume können flexibel und unkompliziert gemietet werden. Und das zeitlich völlig flexibel.</p>',
          '<p>Eine moderne Ausstattung, ruhige Atmosphäre und ein inspirierendes Umfeld sorgen dafür, dass Arbeit leichtfällt und gute Gespräche ganz selbstverständlich entstehen. Einfach fragen, Platz nehmen und loslegen. Wir freuen uns!</p>',
        ],
      }),
      await gallery(
        ctx,
        'pairs',
        [`${UPLOADS}/2026/09/AE-Agentur-06.avif`, `${UPLOADS}/2026/09/AE-Agentur-05.avif`],
        { label: 'Räume mieten', labelLink: ['/kontakt', 'Anfragen'] },
      ),
    ],
  },

  {
    path: '/kunden',
    title: 'Kunden',
    layout: async (ctx) => [
      await hero(ctx, ['Für wen wir', 'arbeiten'], {
        columns: [
          'Unsere Kunden sind so vielseitig wie deren Bedürfnisse an Kommunikation. Branchenübergreifend arbeiten wir für Freiberufler und Soloselbstständige ebenso wie für große mittelständische Unternehmen. Dabei spielt es keine Rolle, ob es um ein einzelnes Projekt oder eine langfristige Zusammenarbeit geht.',
          'Unsere Kunden haben alle eines gemeinsam: Sie erkennen den Wert professioneller Unterstützung, um ihre Kommunikation gezielt zu verbessern. Mit unserer individuellen Betreuung sorgen wir dafür, dass jede Idee und jedes Ziel erfolgreich umgesetzt wird – pragmatisch und effektiv.',
        ],
      }),
      {
        blockType: 'collectionFeed',
        source: 'customers',
        populateBy: 'latest',
        shuffle: true,
        headingStyle: 'none',
      },
    ],
  },

  {
    path: '/referenzen',
    title: 'Projekte',
    layout: async (ctx) => [await hero(ctx, 'Projekte'), await projectFeed(ctx, { label: false })],
  },

  {
    path: '/aktuelles',
    title: 'Aktuelles',
    layout: async (ctx) => [
      await hero(ctx, ['Neues von', 'Achtender']),
      await postFeed(ctx, {
        categories: ['/aktuelles/news'],
        heading: 'Agenturnews',
        headingStyle: 'label',
        layout: 'carousel',
        limit: 6,
        link: ['/aktuelles/news', 'Mehr'],
      }),
      await postFeed(ctx, {
        categories: ['/aktuelles/blog'],
        heading: 'Aktuelles Designwissen',
        headingStyle: 'heading',
        layout: 'featured',
        limit: 7,
        link: ['/aktuelles/blog', 'Mehr'],
      }),
    ],
  },

  {
    path: '/jobs',
    title: 'Jobs',
    meta: { noindex: true },
    layout: async (ctx) => [
      await hero(ctx, 'Werbeagentur Jobs in Schwäbisch Gmünd', {
        columns: [
          'Achtender sucht Dich! Wir suchen Menschen, die mit Empathie und Leidenschaft an Herausforderungen herangehen, gutes Design und Kommunikation kennen und können und das große Ganze in Form von Strategien umsetzen.',
          'Bei uns findest du nicht nur einen Job, sondern eine inspirierende Umgebung, in der deine Ideen und deine Persönlichkeit geschätzt werden. Wir pflegen eine offene Unternehmenskultur, die von gegenseitigem Respekt geprägt ist und sich im Umgang mit Kunden und im allgemeinen Miteinander widerspiegelt.',
        ],
      }),
      await accordion(ctx, 'Offene Stellen', [
        {
          title: 'Praktikum User Interface/User Experience',
          meta: 'Vollzeit | Schwäbisch Gmünd',
          html: '<p>Das Praktikum Interaktionsgestaltung bietet dir Einblicke in nutzerzentrierte Gestaltung, digitale Markenkommunikation und Webentwicklung. Du unterstützt das Team bei der Konzeption, dem Prototyping und der visuellen Umsetzung digitaler Anwendungen und lernst, wie Design, Strategie und Technologie im Agenturalltag zusammenwirken.</p>',
          links: [['/kontakt', 'Jetzt bewerben']],
        },
        {
          title: 'Praktikum Kommunikations-/Grafikdesign',
          meta: 'Vollzeit | Schwäbisch Gmünd',
          html: '<p>Im Praktikum Kommunikationsdesign erwarten dich Einblicke in Markenentwicklung, Kampagnengestaltung und Corporate Design. Du unterstützt das Designteam bei der visuellen Ausarbeitung von Konzepten und lernst, wie strategisches Denken und Gestaltung in Kundenprojekten zusammenwirken.</p>',
          links: [['/kontakt', 'Jetzt bewerben']],
        },
      ]),
      await gallery(ctx, 'row', [
        `${UPLOADS}/2026/09/AE-Jobs-00.avif`,
        `${UPLOADS}/2026/09/AE-Jobs-01.avif`,
        `${UPLOADS}/2026/09/AE-Jobs-02.avif`,
      ]),
    ],
  },

  {
    path: '/linsen-mit-spatzle',
    title: 'Linsen mit Spätzle',
    showProjectCta: false,
    layout: async (ctx) => [
      await hero(ctx, 'Linsen mit Spätzle, oifach guad.', {
        badge: false,
        columns: [
          '„Linsen mit Spätzle“ steht bei Achtender für das, was uns wichtig ist: Austausch, Authentizität und gemeinsames Denken. Unser regelmäßiges Kochevent „Linsen mit Spätzle“ ist mehr als ein gemeinsames Essen, es ist ein Stück gelebte Agenturkultur. Hier treffen sich Kunden, Partner und Freunde zum Austausch, zum Lachen und zum Vernetzen. Gute Gespräche, neue Impulse und echtes Miteinander – das ist unser Rezept für gelungene Zusammenarbeit.',
          'Mehrmals im Jahr laden wir zu einem neuen Linsenessen in unsere Agentur ein. Bei hausgemachten Linsen mit Spätzle wird gegessen, erzählt und gelacht – ganz ohne steife Programmpunkte, aber mit viel echtem Austausch. Die Teilnahme ist offen für alle, die Lust auf gute Gespräche, neue Kontakte und einen Nachmittag in entspannter Atmosphäre haben.',
        ],
      }),
      {
        blockType: 'eventCard',
        heading: 'Nächstes Linsenessen – sei dabei!',
        dates:
          'Mittwoch, 02. Dezember 2026\nMittwoch, 24. Februar 2027\nDienstag, 06. April 2027\nMittwoch, 12. Mai 2027\nStart: 12:00 Uhr',
        text: 'Die neuen Termine stehen fest: wir öffnen wieder unsere Türen und Töpfe. Die Teilnehmerzahl ist begrenzt, daher gilt: früh anmelden lohnt sich. Wir freuen uns auf bekannte Gesichter und neue Gäste am Tisch.',
        highlight: '15',
        highlightText: 'Plätze sind jeweils frei.\nJetzt deinen Platz sichern!',
        link: await ctx.link('/linsen-mit-spatzle/anmeldung', 'Zur Anmeldung'),
        image: await ctx.img(
          `${UPLOADS}/2026/09/ae-backdrop-linsen-2026.avif`,
          'Illustration Linsen mit Spätzle',
        ),
      },
      await postFeed(ctx, {
        categories: ['/linsen-mit-spatzle'],
        heading: 'Bisherige Linsenmenüs',
        headingStyle: 'heading',
        layout: 'carousel',
        aspect: 'square',
        limit: 12,
      }),
    ],
  },

  {
    path: '/linsen-mit-spatzle/anmeldung',
    title: 'Linsen Anmeldung',
    wpSlug: 'anmeldung',
    showProjectCta: false,
    layout: async (ctx) => [
      await hero(ctx, ['Linsen mit Spätzle,', 'Termine 2026/2027'], {
        badge: false,
        background: 'mint',
      }),
      { blockType: 'formBlock', form: ctx.form('linsenessen-anmeldung'), appearance: 'plain' },
    ],
  },

  {
    path: '/linsen-mit-spatzle/after-work-edition',
    title: 'Linsen After-Work',
    wpSlug: 'after-work-edition',
    showProjectCta: false,
    // Placeholder page on the live site ("intentionally left blank for this tech demo").
    status: 'draft',
    layout: async (ctx) => [
      await hero(ctx, 'Linsen mit Spätzle – After-Work-Edition', { badge: false }),
    ],
  },

  {
    path: '/kontakt',
    title: 'Kontakt',
    showProjectCta: false,
    layout: async (ctx) => [
      await hero(ctx, 'Sag hallo.', { badge: false, aside: ADDRESS }),
      { blockType: 'formBlock', form: ctx.form('kontakt'), appearance: 'plain' },
    ],
  },

  {
    path: '/projekt-starten',
    title: 'Projektanfrage',
    showProjectCta: false,
    layout: async (ctx) => [
      await hero(ctx, 'Wie können wir helfen?', { badge: false, aside: ADDRESS }),
      { blockType: 'formBlock', form: ctx.form('projekt-anfrage'), appearance: 'plain' },
    ],
  },
]

/** Legal pages: the text comes from the WordPress editor content. */
export const legalPages = [
  { path: '/impressum', title: 'Impressum', wpSlug: 'impressum' },
  { path: '/datenschutz', title: 'Datenschutzerklärung', wpSlug: 'datenschutz' },
  { path: '/agb', title: 'Allgemeine Geschäftsbedingungen (AGB)', wpSlug: 'agb' },
]
