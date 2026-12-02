# achtender.com on Payload

The Achtender website (Werbeagentur in Schwäbisch Gmünd) built with
[Payload 3](https://payloadcms.com) and Next.js 16, hosted on Vercel with a Neon
Postgres database and a private Vercel Blob store.

It replaces the WordPress/Bricks site at https://achtender.com. The design is ported
from the previous Next.js prototype (`achtender-concept`), the content was migrated
from the live site.

## Local development

Requirements: Node.js 22+, pnpm, Docker.

```bash
pnpm install
pnpm db:up                 # Postgres in Docker on 127.0.0.1:54329
pnpm dev                   # http://localhost:3000, admin at /admin
pnpm migrate:wordpress     # import the content of achtender.com (optional, re-runnable)
```

Environment variables:

| File                     | Purpose                                                                    |
| ------------------------ | -------------------------------------------------------------------------- |
| `.env.local`             | Pulled from Vercel (`vercel env pull`): secrets, Neon and Blob credentials |
| `.env.development.local` | Optional local overrides loaded after `.env.local` in development          |
| `.env.test.local`        | Test overrides: local Docker database, no Blob, local server URL           |

Without `.env.development.local` overrides, `pnpm dev` connects to the same Neon database as
the deployment. That is useful for editing production content, but keep schema push disabled
there (see below). To work on an isolated copy instead, set the Docker database in
`.env.development.local` (see `.env.example`) and leave `BLOB_READ_WRITE_TOKEN` empty so
uploads go to `public/media`.

Tests never use the shared database: `.env.test.local` points them at the Docker database
and the Playwright web server is started with those overrides. `pnpm test:e2e` therefore
needs port 3000 to be free; an already running `pnpm dev` is not reused.

Schema push is enabled automatically for local database hosts and disabled for remote
databases such as Neon. Use `PAYLOAD_DB_PUSH=true` to opt in for a remote database, or
`PAYLOAD_DB_PUSH=false` to disable it for the local database.

On first start, open `/admin` and create the first user.

### Useful scripts

| Script                               |                                                               |
| ------------------------------------ | ------------------------------------------------------------- |
| `pnpm generate:types`                | Regenerate `src/payload-types.ts` after schema changes        |
| `pnpm generate:importmap`            | Regenerate the admin import map after adding admin components |
| `pnpm payload migrate:create <name>` | Create a migration after schema changes (see Deployment)      |
| `pnpm test:int`                      | Vitest: utilities and content paths (uses the local database) |
| `pnpm test:e2e`                      | Playwright against `pnpm dev` (expects migrated content)      |
| `pnpm lint`                          | ESLint                                                        |

## Content model

| Collection                                                 | URL                        | Notes                                                                                                            |
| ---------------------------------------------------------- | -------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Seiten (`pages`)                                           | `/<parent>/<slug>/`        | Nested pages built from blocks. `home` is `/`.                                                                   |
| Beiträge (`posts`)                                         | `/<category path>/<slug>/` | One category per post, e.g. `/aktuelles/blog/…`                                                                  |
| Kategorien (`categories`)                                  | `/<path>/`                 | Nested. Without a page at the same path an archive is generated (`/aktuelles/blog/`, `/aktuelles/blog/page/2/`). |
| Projekte (`projects`)                                      | `/referenzen/<slug>/`      | Case studies, order by drag and drop                                                                             |
| Kunden (`customers`)                                       | –                          | Logos, order by drag and drop                                                                                    |
| Schlagwörter, Medien, Benutzer, Formulare, Weiterleitungen | –                          |                                                                                                                  |

Globals: **Kopfbereich** (navigation), **Fußbereich** (social links, newsletter form,
navigation, legal links), **Unternehmensdaten** (address, phone, e-mail and the texts of the
"Bereit für den nächsten Schritt?" section).

Every page, post, category and project stores its full URL in the read-only `path` field
(`src/hooks/setPath.ts`). A single catch-all route (`src/app/(frontend)/[[...segments]]`)
resolves a path to a page, project, post or category archive, in that order.

### Blocks

Pages are built from the blocks in `src/blocks` (config and component per folder, typed
registry in `RenderBlocks.tsx`):

| Block                             | Used for                                                                                          |
| --------------------------------- | ------------------------------------------------------------------------------------------------- |
| Seitenkopf (`hero`)               | Page header with breadcrumbs: large, compact, intro text or the home page header                  |
| Leitgedanke (`statement`)         | Large bold paragraph with a link                                                                  |
| Text (`text`)                     | Text in columns with four layouts (heading left, label left, split, stacked) and background tones |
| Fließtext (`prose`)               | Long texts such as the imprint                                                                    |
| Text mit Bild (`mediaText`)       |                                                                                                   |
| Aufklappliste (`accordion`)       | Services, process steps, FAQ (optional FAQ structured data), job offers                           |
| Kachelraster (`featureGrid`)      | 2 or 3 columns, plain or as cards                                                                 |
| Linkliste (`linkList`)            |                                                                                                   |
| Bilder (`gallery`)                | Staggered pairs, one large image, three in a row, scrollable strip                                |
| Übersicht (`collectionFeed`)      | Projects, posts or customers: latest, manual selection or random                                  |
| Projektanfrage (`callToAction`)   | Texts default to the company data                                                                 |
| Preistabelle (`pricing`)          |                                                                                                   |
| Veranstaltung (`eventCard`)       | "Nächstes Linsenessen"                                                                            |
| Formular (`formBlock`)            | Form-builder forms                                                                                |
| Ansprechpartner (`contactPerson`) |                                                                                                   |
| Projekt: Einführung / Ergebnis    | Project layouts (formerly the SCF flexible content)                                               |

The dark "Bereit für den nächsten Schritt?" band above the footer is shown on every page
unless "Projektanfrage über dem Fußbereich zeigen" is switched off in the page sidebar.

### Publishing and caching

Pages, posts and projects have drafts, autosave, live preview and scheduled publishing.
All public pages are pre-rendered. Any published change revalidates the whole site
(`src/hooks/revalidateSite.ts`), because projects, posts and customers appear on many pages.

Scheduled publishing runs through the Payload jobs queue. On Vercel it needs a cron job that
calls `/api/payload-jobs/run/` (with the trailing slash, the site uses `trailingSlash`) with `Authorization: Bearer $CRON_SECRET` (see Deployment).

## Forms

Forms are managed in **Formulare** (form-builder plugin): Kontakt, Projektanfrage,
Linsenessen Anmeldung, Newsletteranmeldung. A custom "Mehrfachauswahl" field allows several
checkboxes (e.g. the event dates).

**Submissions currently go to a placeholder endpoint** (`/next/form-submit/`), which validates
and logs them but neither stores nor emails them. Once SMTP is set up:

1. Add an email adapter to `src/payload.config.ts` (e.g. `@payloadcms/email-nodemailer`).
2. Set `FORM_SUBMIT_ENDPOINT` in `src/components/forms/config.ts` to `/api/form-submissions`.
3. Configure the notification e-mails on each form in the admin panel.
4. Decide where newsletter sign-ups should go (stored in Payload, or a newsletter service).

## Content migration from WordPress

`pnpm migrate:wordpress` (`scripts/migrate-wordpress.ts`) imports the live site:

- Posts, projects (`ae_reference`, SCF flexible content mapped to blocks), customers
  (`ae_customer`), categories, tags and the legal pages from the public REST API.
- The pages built with Bricks, whose content is not in the REST API, from
  `scripts/content/pages.ts`. Their text was taken from the rendered live pages.
- Forms, globals and redirects from `scripts/content/site.ts`.
- Uploads on demand, so only media in use are imported.

The script matches existing documents by path, slug or file name and updates them, so it can
be run again right before the launch. It runs against whatever `DATABASE_URL` and
`BLOB_READ_WRITE_TOKEN` are set; for production use the Vercel environment.

## Deployment (Vercel)

Vercel runs `pnpm vercel-build`, which applies the migrations in `src/migrations` and builds.
In development the schema is pushed automatically; after schema changes create a migration
with `pnpm payload migrate:create <name>` and commit it.

Before the first deployment:

1. The Neon database still contains the schema of the website template (created by schema
   push). Reset it or create a fresh Neon branch, so the initial migration can run.
2. Set `NEXT_PUBLIC_SERVER_URL` (e.g. `https://achtender.com`) and `PREVIEW_SECRET`.
3. Run `pnpm migrate:wordpress` against the production database and Blob store.
4. Create a cron job for scheduled publishing, e.g. in `vercel.json`:
   `{ "crons": [{ "path": "/api/payload-jobs/run/", "schedule": "0 * * * *" }] }`
   (more than one run per day requires a Vercel Pro plan).
5. After switching DNS, check the old URLs (see redirects below) and Google Search Console.

Redirects: structural redirects for WordPress URLs are in `redirects.ts`, all others are
managed in **Weiterleitungen** in the admin panel. `robots.txt` disallows indexing on
preview deployments.
