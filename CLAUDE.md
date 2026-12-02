# Claude Code

This project uses the Payload CMS skill at `.claude/skills/payload/`.
Start with `.claude/skills/payload/SKILL.md` for a quick reference, then see `.claude/skills/payload/reference/` for detailed docs.

Next.js 16 has breaking changes compared to older versions: read the guides in
`node_modules/next/dist/docs/` before changing routing, caching or images.

## Project notes

- See `README.md` for the content model, blocks, forms, migration and deployment.
- Admin labels and site content are German, code and docs are English.
- Local development uses the Neon database from `.env.local` by default; schema push is
  disabled for remote hosts. Use the Docker database (`pnpm db:up`) through
  `.env.development.local` for isolated work. Tests always use the Docker database from
  `.env.test.local`. Never run schema changes or the migration script against Neon by accident.
- After schema changes: `pnpm generate:types`, and `pnpm payload migrate:create <name>` for production.
- Every document stores its URL in `path` (`src/hooks/setPath.ts`); links resolve via that field.
- `trailingSlash` is on: Payload adds a slash after media file names, `getMediaUrl` removes it.
- Styles: Tailwind v4 with the design tokens and `wp-*`/`page-*` utilities in
  `src/app/(frontend)/globals.css`. UI primitives are Radix based (`src/components/ui`).
