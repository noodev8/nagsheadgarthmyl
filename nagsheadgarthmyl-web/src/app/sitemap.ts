import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site'

// Add new pages here so Google finds them. Events is left out while it has no link in the menu.
const PAGES = ['/', '/accommodation', '/restaurant', '/menus', '/gallery', '/explore', '/contact']

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: `${SITE_URL}${path}` }))
}
