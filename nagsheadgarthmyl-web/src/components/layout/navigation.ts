const NAVIGATION = [
  { name: 'Home', href: '/' },
  { name: 'Accommodation', href: '/accommodation' },
  { name: 'Restaurant', href: '/restaurant' },
  { name: 'Menus', href: '/menus' },
  { name: 'Specials', href: '/specials' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Explore', href: '/explore' },
  { name: 'Contact', href: '/contact' },
]

/** The menu links. Specials is only there while the venue has one. */
export function getNavigation(hasSpecials: boolean) {
  return NAVIGATION.filter((item) => hasSpecials || item.href !== '/specials')
}
