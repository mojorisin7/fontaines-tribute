// Structured data (schema.org JSON-LD) that tells search engines who the band is and where it plays.
// The band entry links the site to the socials; the gig entries can show in Google's event listings.
import { site } from '../config';
import type { Gig } from './gigs';

// The live address, from `site` in astro.config.mjs.
const SITE_URL = import.meta.env.SITE.replace(/\/$/, '');

export function band() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MusicGroup',
    '@id': `${SITE_URL}/#band`,
    name: site.bandName,
    description: site.description,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}${site.logo.image}`,
    image: `${SITE_URL}/photos/band.jpg`,
    genre: ['Post-punk', 'Tribute band'],
    email: site.bookingEmail,
    sameAs: site.socials.flatMap((s) => (s.href ? [s.href] : [])),
  };
}

const eventStatus = {
  live: 'https://schema.org/EventScheduled',
  'sold-out': 'https://schema.org/EventScheduled',
  cancelled: 'https://schema.org/EventCancelled',
};

export function gigEvents(gigs: Gig[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': gigs.map((g) => ({
      '@type': 'MusicEvent',
      name: `${site.bandName}: Fontaines D.C. tribute at ${g.venue}, ${g.city}`,
      startDate: g.date,
      eventStatus: eventStatus[g.status],
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: {
        '@type': 'Place',
        name: g.venue,
        address: {
          '@type': 'PostalAddress',
          addressLocality: g.city,
          ...(g.postcode && { postalCode: g.postcode }),
          addressCountry: g.country || 'GB',
        },
        geo: { '@type': 'GeoCoordinates', latitude: g.lat, longitude: g.lng },
      },
      performer: { '@type': 'MusicGroup', '@id': `${SITE_URL}/#band`, name: site.bandName },
      image: `${SITE_URL}/photos/band.jpg`,
      ...(g.ticketUrl && {
        offers: {
          '@type': 'Offer',
          url: g.ticketUrl,
          availability: g.status === 'sold-out' ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
        },
      }),
    })),
  };
}
