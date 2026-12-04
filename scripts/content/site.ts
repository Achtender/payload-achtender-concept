/**
 * Structure of the site: categories, forms, header, footer and company data.
 */
import type { ContentContext } from '../lib/context'

/** Categories, parents first. `wpSlug` maps WordPress categories to these. */
export const categories = [
  {
    slug: 'aktuelles',
    title: 'Aktuelles',
    archiveTitle: 'Neues von Achtender',
    wpSlug: 'aktuelles',
  },
  {
    slug: 'blog',
    title: 'Designwissen',
    parent: 'aktuelles',
    description: 'Designwissen von Achtender: Beiträge zu Marke, Design, Web und Sichtbarkeit.',
    wpSlug: 'blog',
  },
  {
    slug: 'news',
    title: 'Neues von Achtender',
    archiveTitle: 'Agenturnews',
    parent: 'aktuelles',
    description: 'Neuigkeiten aus der Agentur Achtender in Schwäbisch Gmünd.',
    wpSlug: 'news',
  },
  {
    slug: 'linsen-mit-spatzle',
    title: 'Linsen mit Spätzle',
    archiveTitle: 'Bisherige Linsenmenüs',
    wpSlug: 'linsen-mit-spatzle',
  },
] as const

const privacyMessage = (ctx: ContentContext) =>
  ctx.rt(
    '<p>Informationen zur Verarbeitung Ihrer Daten finden Sie in unserer <a href="/datenschutz/">Datenschutzerklärung</a>.</p>',
    'simple',
  )

const privacyCheckbox = {
  blockType: 'checkbox',
  name: 'datenschutz',
  label: 'Ich habe die Datenschutzbestimmungen gelesen und akzeptiere diese.',
  required: true,
  width: 100,
}

const confirmation = (ctx: ContentContext, text: string) => ctx.rt(`<p>${text}</p>`, 'simple')

/** Forms that replace the Fluent Forms of the WordPress site. */
export const forms = async (ctx: ContentContext) => [
  {
    key: 'kontakt',
    title: 'Kontakt',
    submitButtonLabel: 'Senden',
    confirmationType: 'message',
    confirmationMessage: await confirmation(
      ctx,
      'Vielen Dank für Ihre Nachricht! Wir melden uns so schnell wie möglich bei Ihnen.',
    ),
    fields: [
      { blockType: 'text', name: 'unternehmen', label: 'Unternehmen', width: 100 },
      { blockType: 'text', name: 'name', label: 'Name', required: true, width: 50 },
      { blockType: 'email', name: 'email', label: 'E-Mail-Adresse', required: true, width: 50 },
      { blockType: 'text', name: 'telefon', label: 'Telefonnummer', required: true, width: 50 },
      { blockType: 'textarea', name: 'nachricht', label: 'Nachricht', required: true, width: 100 },
      { blockType: 'message', message: await privacyMessage(ctx) },
      privacyCheckbox,
    ],
  },
  {
    key: 'projekt-anfrage',
    title: 'Projektanfrage',
    submitButtonLabel: 'Senden',
    confirmationType: 'message',
    confirmationMessage: await confirmation(
      ctx,
      'Vielen Dank für Ihre Anfrage! Wir melden uns in Kürze, um ein unverbindliches Erstgespräch zu vereinbaren.',
    ),
    fields: [
      { blockType: 'text', name: 'unternehmen', label: 'Unternehmen', width: 100 },
      { blockType: 'text', name: 'name', label: 'Name', required: true, width: 50 },
      { blockType: 'email', name: 'email', label: 'E-Mail-Adresse', required: true, width: 50 },
      { blockType: 'text', name: 'telefon', label: 'Telefonnummer', required: true, width: 50 },
      { blockType: 'textarea', name: 'beschreibung', label: 'Kurze Beschreibung', width: 100 },
      {
        blockType: 'checkboxGroup',
        name: 'projektart',
        label: 'Welche Art von Projekt planen Sie?',
        required: true,
        options: [
          'Marke & Strategie',
          'Corporate Design',
          'Brand Design',
          'Web UX/UI',
          'Kampagne',
        ].map((label) => ({ label })),
      },
      {
        blockType: 'checkboxGroup',
        name: 'zeitraum',
        label: 'Wann soll das Projekt idealerweise umgesetzt werden?',
        required: true,
        options: [
          'Es ist dringend',
          'Normal, so in 2 - 6 Monaten',
          'Wir haben noch ca. 6 Monate Zeit',
        ].map((label) => ({ label })),
      },
      { blockType: 'message', message: await privacyMessage(ctx) },
      privacyCheckbox,
    ],
  },
  {
    key: 'linsenessen-anmeldung',
    title: 'Linsenessen Anmeldung',
    submitButtonLabel: 'Senden',
    confirmationType: 'message',
    confirmationMessage: await confirmation(
      ctx,
      'Danke für deine Anmeldung! Du erhältst in Kürze eine Bestätigung per E-Mail.',
    ),
    fields: [
      { blockType: 'text', name: 'unternehmen', label: 'Unternehmen', width: 50 },
      { blockType: 'email', name: 'email', label: 'E-Mail Adresse', required: true, width: 50 },
      { blockType: 'text', name: 'vorname', label: 'Vorname', required: true, width: 50 },
      { blockType: 'text', name: 'nachname', label: 'Nachname', required: true, width: 50 },
      {
        blockType: 'checkboxGroup',
        name: 'termine',
        label: 'Terminauswahl',
        required: true,
        options: [
          'Mittwoch, 02. Dezember 2026',
          'Mittwoch, 24. Februar 2027',
          'Dienstag, 06. April 2027',
          'Mittwoch, 12. Mai 2027',
        ].map((label) => ({ label })),
      },
      { blockType: 'textarea', name: 'anmerkungen', label: 'Sonstige Anmerkungen', width: 100 },
      { blockType: 'message', message: await privacyMessage(ctx) },
      privacyCheckbox,
      {
        blockType: 'message',
        message: await ctx.rt(
          '<p>Die Teilnahmeplätze sind begrenzt. Nach dem Absenden des Formulars erhältst du eine Bestätigung per E-Mail. Erst mit dieser Bestätigung ist deine Anmeldung verbindlich. Sollte es aufgrund unvorhergesehener Umstände (z. B. Krankheit) zu Änderungen oder Absagen kommen, informieren wir dich rechtzeitig. Gleiches gilt, falls ein Termin bereits ausgebucht ist oder nicht stattfinden kann.</p><p>Wir weisen darauf hin, dass während der Veranstaltung Foto- und Videoaufnahmen gemacht werden. Diese können in Zusammenhang mit der Berichterstattung über die Veranstaltung auf unserer Internetseite, auf Social Media-Kanälen und in der regionalen Presse veröffentlicht werden, um über diese Veranstaltung öffentlichkeitswirksam zu informieren. Wenn du nicht fotografiert oder gefilmt werden möchtest, sprich uns bitte vor oder während der Veranstaltung an, damit dein Wunsch berücksichtigt werden kann.</p>',
          'simple',
        ),
      },
    ],
  },
  {
    key: 'newsletter',
    title: 'Newsletteranmeldung',
    submitButtonLabel: 'Anmelden',
    confirmationType: 'message',
    confirmationMessage: await confirmation(
      ctx,
      'Vielen Dank! Bitte bestätigen Sie Ihre Anmeldung über den Link in der E-Mail, die wir Ihnen gerade geschickt haben.',
    ),
    // Consent and the privacy notice are part of the confirmation email (double opt-in).
    fields: [
      {
        blockType: 'message',
        message: await ctx.rt(
          '<p>Neuigkeiten aus der Agentur, Einblicke in aktuelle Projekte und die nächsten Termine für Linsen mit Spätzle – direkt in Ihr Postfach.</p>',
          'simple',
        ),
      },
      {
        blockType: 'email',
        name: 'email',
        label: 'E-Mail-Adresse',
        required: true,
        width: 100,
      },
      {
        blockType: 'checkboxGroup',
        name: 'themen',
        label: 'Themen',
        options: [{ label: 'Agentur-News' }, { label: 'Linsen mit Spätzle' }],
      },
    ],
  },
]

export const header = async (ctx: ContentContext) => ({
  mainNav: await ctx.links(
    ['/werbeagentur', 'Werbeagentur'],
    ['/digitale-loesungen', 'Digitale Lösungen'],
    ['/strategie-beratung', 'Strategie & Beratung'],
    ['/linsen-mit-spatzle', 'Linsen mit Spätzle'],
  ),
  menuNav: await ctx.links(
    ['/referenzen', 'Projekte'],
    ['/kunden', 'Kunden'],
    ['/agentur', 'Agentur'],
    ['/aktuelles', 'Aktuelles'],
    ['/jobs', 'Jobs'],
    ['/kontakt', 'Kontakt'],
  ),
  cta: await ctx.link('/projekt-starten', 'Erstgespräch vereinbaren'),
})

export const footer = async (ctx: ContentContext) => ({
  socialLinks: await ctx.links(
    ['https://www.linkedin.com/company/achtender-gmbh/', 'LinkedIn'],
    ['https://www.instagram.com/alleachtender/', 'Instagram'],
    ['https://www.facebook.com/einachtender/', 'Facebook'],
  ),
  newsletterForm: ctx.form('newsletter'),
  footerNav: await ctx.links(
    ['/werbeagentur', 'Werbeagentur'],
    ['/digitale-loesungen', 'Digitale Lösungen'],
    ['/strategie-beratung', 'Strategie & Beratung'],
    ['/linsen-mit-spatzle', 'Linsen mit Spätzle'],
  ),
  legalLinks: await ctx.links(
    ['/impressum', 'Impressum'],
    ['/datenschutz', 'Datenschutzerklärung'],
    ['/agb', 'AGB'],
  ),
})

export const settings = async (ctx: ContentContext) => ({
  companyName: 'Achtender GmbH',
  street: 'Taubentalstraße 4/1',
  postalCode: '73525',
  city: 'Schwäbisch Gmünd',
  phone: '07171 876 22 99',
  email: 'hallo@achtender.com',
  projectCta: {
    heading: 'Bereit für den nächsten Schritt?',
    text: await ctx.rt(
      '<p>Lassen Sie uns gemeinsam Ihr Unternehmen nach vorne bringen! Vereinbaren Sie ein unverbindliches und kostenfreies Erstgespräch – wir freuen uns auf Ihre Ideen und zeigen Ihnen, wie wir Ihre Marke gemeinsam stärken können.</p>',
      'simple',
    ),
    link: await ctx.link('/projekt-starten', 'Erstgespräch vereinbaren'),
  },
  projectBadgeLink: await ctx.link('/projekt-starten'),
})

/** Old URLs that are still linked or were used by the previous Next.js site. */
export const redirects: Array<{ from: string; to: string }> = [
  { from: '/digitale-loesungen/ki-sichtbarkeit/', to: '/digitale-loesungen/ki-sichtbarkeit-geo' },
  { from: '/erstgespraech/', to: '/projekt-starten' },
  { from: '/webseiten-audit/', to: '/projekt-starten' },
  { from: '/digitale-loesungen/webseiten-audit/', to: '/projekt-starten' },
  { from: '/digitale-loesungen/hosting/', to: '/digitale-loesungen/wordpress-hosting' },
  {
    from: '/digitale-loesungen/service-fuer-wordpress-webseiten/',
    to: '/digitale-loesungen/wordpress-service',
  },
  {
    from: '/digitale-loesungen/suchmaschinen-optimierung/',
    to: '/digitale-loesungen/suchmaschinenoptimierung',
  },
  {
    from: '/digitale-loesungen/webentwicklung-fuer-agenturen-und-freelancer/',
    to: '/digitale-loesungen/fuer-agenturen-und-freelancer',
  },
  { from: '/news/', to: '/aktuelles' },
  { from: '/blog/', to: '/aktuelles/blog' },
  { from: '/archiv/', to: '/aktuelles' },
  { from: '/projekte/', to: '/referenzen' },
]
