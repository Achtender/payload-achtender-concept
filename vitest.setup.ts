import fs from 'fs'

// Vitest runs with NODE_ENV=test, in which Next.js' env loading skips `.env.local`.
// Load the development env files explicitly, so tests use the local development
// database (see docker-compose.yml). Existing variables are not overwritten, so the
// more specific file comes first.
for (const file of ['.env.test.local', '.env.development.local', '.env.local', '.env']) {
  if (fs.existsSync(file)) process.loadEnvFile(file)
}
