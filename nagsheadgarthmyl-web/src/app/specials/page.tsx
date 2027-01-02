import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getSpecials, getVenueInfo } from '@/lib/services/venue'
import { HexagonPattern } from '@/components/ui'
import type { Special } from '@/types'

export async function generateMetadata(): Promise<Metadata> {
  const specials = await getSpecials()
  return {
    title: 'Specials',
    description: 'The current specials at The Nags Head Inn, Garthmyl, near Montgomery in Mid Wales.',
    // Nothing for Google to list while the page is empty
    ...(specials.length === 0 && { robots: { index: false, follow: true } }),
  }
}

export default async function SpecialsPage() {
  const [specials, venue] = await Promise.all([getSpecials(), getVenueInfo()])
  const phoneLink = `tel:${venue.contact.phone.replace(/\s/g, '')}`

  return (
    <div>
      {/* Hero: its top padding leaves room for the menu, which sits over it */}
      <section className="relative bg-stone-900 text-white pt-24 lg:pt-28">
        <Image
          src="/images/restaurant-header-1920x1080.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-stone-900/70" />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-4 sm:px-6 sm:pb-16 sm:pt-8 lg:px-8 lg:pb-20 text-center">
          <p className="text-white/80 text-base sm:text-lg mb-2">At {venue.name}</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white">Our Specials</h1>
        </div>
      </section>

      {specials.length > 0 ? (
        <section className="py-12 lg:py-20 overflow-hidden">
          <ul className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:space-y-24 lg:px-8">
            {specials.map((special, i) => (
              <li key={special.id}>
                <SpecialItem special={special} flip={i % 2 === 1} />
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section className="py-12 lg:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <Photo src="/images/restaurant.jpg" alt={`The restaurant at ${venue.name}`} className="aspect-[4/3]" />
            <div>
              <h2 className="text-3xl lg:text-4xl font-serif text-stone-900 mb-6">Ask us about today&apos;s specials</h2>
              <p className="text-stone-600 text-lg mb-8">
                There&apos;s nothing listed here just now. Give us a ring on{' '}
                <a href={phoneLink} className="whitespace-nowrap text-[#7A1B1B] hover:text-[#5C1414]">
                  {venue.contact.phone}
                </a>{' '}
                or ask when you visit.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/menus"
                  className="px-6 py-3 text-center bg-[#7A1B1B] text-white font-medium hover:bg-[#5C1414] transition-colors"
                >
                  View Our Menus
                </Link>
                {venue.social.facebook && (
                  <a
                    href={venue.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 text-center border border-stone-300 text-stone-700 font-medium hover:bg-stone-100 transition-colors"
                  >
                    Follow Us on Facebook
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contact Bar */}
      <section className="py-8 sm:py-12 bg-stone-800 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:gap-6 sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <p className="text-base sm:text-lg font-serif mb-1">Ready to book a table?</p>
            <p className="text-stone-400 text-sm sm:text-base">
              Call us on{' '}
              <a href={phoneLink} className="text-white hover:text-amber-400">
                {venue.contact.phone}
              </a>
            </p>
          </div>
          <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            {specials.length > 0 && (
              <Link
                href="/menus"
                className="px-6 py-3 text-center border border-white text-white font-medium hover:bg-white hover:text-stone-900 transition-colors"
              >
                View Our Menus
              </Link>
            )}
            <a
              href={phoneLink}
              className="px-6 py-3 text-center bg-[#7A1B1B] text-white font-medium hover:bg-[#5C1414] transition-colors"
            >
              Book a Table
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

/** One special. With photos, the sides swap on every other one (`flip`); without, it is centred. */
function SpecialItem({ special, flip }: { special: Special; flip: boolean }) {
  const [main, ...others] = special.images.slice(0, 3)

  return (
    <article
      className={
        main ? 'grid items-center gap-8 lg:grid-cols-2 lg:gap-16' : 'mx-auto max-w-3xl text-center'
      }
    >
      {main && (
        <div className={`relative ${flip ? 'lg:order-2' : ''}`}>
          <HexagonPattern
            className={`absolute -top-8 hidden h-32 w-32 opacity-40 lg:block ${flip ? '-right-8' : '-left-8'}`}
          />
          <div className="relative z-10 grid grid-cols-2 gap-3">
            <Photo src={main.imageUrl} alt={special.title} className="col-span-2 aspect-[4/3]" />
            {others.map((image, i) => (
              <Photo
                key={image.id}
                src={image.imageUrl}
                alt={`${special.title}, photo ${i + 2}`}
                className={others.length === 1 ? 'col-span-2 aspect-[2/1]' : 'aspect-square'}
              />
            ))}
          </div>
        </div>
      )}
      <div className="min-w-0 break-words">
        <h2 className="text-3xl lg:text-4xl font-serif text-stone-900">{special.title}</h2>
        {special.availability && <p className="mt-3 text-lg font-medium text-[#7A1B1B]">{special.availability}</p>}
        {special.description && (
          <p className="mt-5 whitespace-pre-line text-lg text-stone-600">{special.description}</p>
        )}
      </div>
    </article>
  )
}

function Photo({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div className={`relative bg-stone-200 ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
    </div>
  )
}
