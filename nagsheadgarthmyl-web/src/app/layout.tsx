import type { Metadata } from 'next'
import { Playfair_Display, Source_Sans_3 } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { Header, Footer } from '@/components/layout'
import { getVenueInfo, getOpeningHours, getAccommodation, getSpecials } from '@/lib/services/venue'
import { SITE_URL } from '@/lib/site'
import { venueJsonLd } from '@/lib/structured-data'

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  display: 'swap',
})

const sourceSans = Source_Sans_3({
  variable: '--font-source-sans',
  subsets: ['latin'],
  display: 'swap',
})

const SITE_DESCRIPTION =
  'A Grade 2 listed former coaching inn offering award-winning dining and luxury 5-star accommodation in the heart of the Welsh countryside.'

export async function generateMetadata(): Promise<Metadata> {
  const venue = await getVenueInfo()
  return {
    metadataBase: new URL(SITE_URL),
    // Each page names its own address as the main one
    alternates: { canonical: './' },
    // Proves to Google Search Console that the site is ours. Keep it: Google rechecks.
    verification: { google: 'x4YvEn7gJKFtHYlyOnlCKw3hK-1InqsObb-8oUyl4CQ' },
    title: { default: `${venue.name} | Garthmyl, Montgomery`, template: `%s | ${venue.name}, Garthmyl` },
    description: SITE_DESCRIPTION,
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [venue, hours, accommodation, specials] = await Promise.all([
    getVenueInfo(),
    getOpeningHours(),
    getAccommodation(),
    getSpecials(),
  ])

  // '<' is escaped so text typed in the admin can't break out of the script tag
  const jsonLd = JSON.stringify(venueJsonLd(venue, hours, SITE_DESCRIPTION)).replace(/</g, '\\u003c')

  return (
    <html lang="en" className="overflow-x-hidden">
      <body
        className={`${playfair.variable} ${sourceSans.variable} font-sans antialiased bg-stone-50 text-stone-900 overflow-x-hidden`}
      >
        <div className="flex min-h-screen flex-col">
          <Header
            venueName={venue.name}
            bookingUrl={accommodation?.bookingUrl}
            transparent
            hasSpecials={specials.length > 0}
          />
          <main className="flex-grow">{children}</main>
          <Footer venue={venue} hours={hours} />
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        {/* Counts visits: totals only, no cookies. See VISITS.md in the Venue Manager docs. */}
        <Script src="https://venuemanager.noodev8.com/api/visits/count.js" />
      </body>
    </html>
  )
}
