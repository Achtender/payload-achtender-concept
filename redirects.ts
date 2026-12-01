import type { NextConfig } from 'next'

/**
 * Structural redirects for URLs of the previous WordPress site.
 * Content-specific redirects (single pages or posts) are managed by editors in
 * the "Weiterleitungen" collection in the admin panel instead.
 */
export const redirects: NextConfig['redirects'] = async () => [
  // WordPress admin and feeds
  { source: '/wp-admin/:path*', destination: '/admin/', permanent: false },
  { source: '/wp-login.php', destination: '/admin/', permanent: false },
  { source: '/feed/:path*', destination: '/aktuelles/', permanent: true },
  {
    source: '/aktuelles/:category/feed/:path*',
    destination: '/aktuelles/:category/',
    permanent: true,
  },
  // Customer entries had technical URLs in WordPress, customers are listed on /kunden/.
  { source: '/__customer__/:path*', destination: '/kunden/', permanent: true },
  // Attachment pages of WordPress media
  { source: '/:path*/attachment/:name', destination: '/:path*/', permanent: true },
]
