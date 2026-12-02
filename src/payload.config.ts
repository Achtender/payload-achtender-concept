import { postgresAdapter } from '@payloadcms/db-postgres'
import { cloudStoragePlugin } from '@payloadcms/plugin-cloud-storage'
import { de } from '@payloadcms/translations/languages/de'
import { en } from '@payloadcms/translations/languages/en'
import sharp from 'sharp'
import path from 'path'
import { buildConfig, PayloadRequest } from 'payload'
import { fileURLToPath } from 'url'

import { collections } from './collections'
import { globals } from './globals'
import { plugins } from './plugins'
import { defaultLexical } from '@/fields/defaultLexical'
import { privateVercelBlobAdapter } from './storage/privateVercelBlob'
import { getServerSideURL } from './utilities/getURL'

const blobToken = process.env.BLOB_READ_WRITE_TOKEN
const databaseURL = process.env.DATABASE_URL || ''
const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Payload pushes schema changes automatically in development. That is useful for
// the local Docker database, but must never touch the shared Neon database.
// Push stays enabled for local hosts, unless PAYLOAD_DB_PUSH=false; remote
// databases such as Neon need an explicit PAYLOAD_DB_PUSH=true.
const isLocalDatabase = /(?:^|@)(?:localhost|127\.0\.0\.1|\[::1\])(?::|\/)/.test(databaseURL)
const pushOverride = process.env.PAYLOAD_DB_PUSH
const shouldPushSchema =
  process.env.NODE_ENV !== 'production' &&
  (pushOverride === 'true' || (pushOverride !== 'false' && isLocalDatabase))

export default buildConfig({
  admin: {
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' – Achtender',
      icons: [{ rel: 'icon', type: 'image/png', url: '/favicon.png' }],
    },
    user: 'users',
    livePreview: {
      breakpoints: [
        { label: 'Mobil', name: 'mobile', width: 375, height: 667 },
        { label: 'Tablet', name: 'tablet', width: 960, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  i18n: {
    supportedLanguages: { de, en },
    fallbackLanguage: 'de',
  },
  editor: defaultLexical,
  db: postgresAdapter({
    pool: {
      connectionString: databaseURL,
    },
    // Schema changes are pushed automatically for the local database only.
    // Production uses the migrations in src/migrations (`pnpm payload migrate`).
    push: shouldPushSchema,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  collections,
  globals,
  cors: [getServerSideURL()].filter(Boolean),
  plugins: [
    ...plugins,
    cloudStoragePlugin({
      enabled: Boolean(blobToken),
      alwaysInsertFields: true,
      useCompositePrefixes: true,
      collections: {
        media: blobToken
          ? {
              adapter: privateVercelBlobAdapter({ token: blobToken }),
            }
          : { adapter: null },
      },
    }),
  ],
  secret: process.env.PAYLOAD_SECRET,
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  jobs: {
    access: {
      run: ({ req }: { req: PayloadRequest }): boolean => {
        // Logged in users may run jobs, as may Vercel Cron with the CRON_SECRET bearer token.
        if (req.user) return true

        const secret = process.env.CRON_SECRET
        if (!secret) return false

        const authHeader = req.headers.get('authorization')
        return authHeader === `Bearer ${secret}`
      },
    },
    tasks: [],
  },
})
