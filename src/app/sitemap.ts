import type { MetadataRoute } from 'next'
import { siteUrl } from '@/config/site'
import { destinations } from '@/data/destinations'
import { notes } from '@/data/journal'
import { traditions } from '@/data/traditions'
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    ...[
      '/',
      '/services',
      '/packages',
      '/stories',
      '/destinations',
      '/india',
      '/contact',
      '/partners',
      '/about',
      '/engagements',
      '/process',
      '/luxury',
      '/journal',
      '/terms-of-service',
      '/privacy-policy',
    ],
    ...destinations.map((d) => '/destinations/' + d.slug),
    ...notes.map((n) => '/journal/' + n.slug),
    ...traditions.map((t) => '/india/' + t.slug),
  ]
  return routes.map((route) => ({ url: new URL(route, siteUrl).href }))
}
