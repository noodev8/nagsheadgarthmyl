import type { OpeningHours, VenueInfo } from '@/types'
import { SITE_URL } from '@/lib/site'

/**
 * Details for search engines (JSON-LD): name, address, phone and opening hours.
 * Built from Venue Manager data, so it stays right when the team changes something.
 */
export function venueJsonLd(venue: VenueInfo, hours: OpeningHours, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': ['BarOrPub', 'Restaurant', 'LodgingBusiness'],
    '@id': `${SITE_URL}/#venue`,
    name: venue.name,
    description,
    url: SITE_URL,
    image: `${SITE_URL}/images/hero-1.jpg`,
    telephone: venue.contact.phone,
    email: venue.contact.email,
    hasMenu: `${SITE_URL}/menus`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: [venue.address.line1, venue.address.line2].filter(Boolean).join(', '),
      addressLocality: venue.address.town,
      addressRegion: venue.address.county,
      postalCode: venue.address.postcode,
      addressCountry: 'GB',
    },
    openingHoursSpecification: hours.regular
      .filter((day) => !day.isClosed)
      .flatMap((day) =>
        (day.periods || []).map((period) => ({
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: day.day[0].toUpperCase() + day.day.slice(1),
          opens: period.open,
          closes: period.close,
        }))
      ),
    sameAs: [venue.social.facebook, venue.social.instagram].filter(Boolean),
  }
}
