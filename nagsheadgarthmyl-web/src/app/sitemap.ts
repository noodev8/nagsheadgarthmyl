import type { MetadataRoute } from 'next'
import { getSpecials } from '@/lib/services/venue'
import { SITE_URL } from '@/lib/site'

// Add new pages here so Google finds them. Events is left out while it has no link in the menu.
// Specials is added below, only while the venue has one.
const PAGES = ['/', '/accommodation', '/restaurant', '/menus', '/gallery', '/explore', '/contact']

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const specials = await getSpecials()
  const pages = specials.length > 0 ? [...PAGES, '/specials'] : PAGES
  return pages.map((path) => ({ url: `${SITE_URL}${path}` }))
}
