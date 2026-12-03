// Band-wide settings. Change these once and every page picks them up.
export const site = {
  bandName: 'Fontaines C.D.',
  // Header logo. If `image` is set it is used; otherwise a wordmark is drawn from main/suffix/tag.
  // Black on transparent; the CSS inverts it to white over dark backgrounds.
  logo: { image: '/logo/fontaines-cd-logo.png', main: 'Fontaines', suffix: 'C.D.', tag: 'Tribute' },
  tagline: 'Tribute band tagline goes here. Replace with the client\'s own wording.',
  description: 'Fontaines C.D., a Fontaines D.C. tribute band. Live dates, music, videos and booking for venues, festivals and events.',
  // Home page title in Google and browser tabs; other pages use "<page> | <bandName>".
  homeTitle: 'Fontaines C.D. | Fontaines D.C. Tribute Band',
  bookingEmail: 'bookings@fontainestributeband.com',
  // Footer icons, shown in this order. The email icon uses bookingEmail. Set each href to the
  // band's own profile; remove a line to hide that icon.
  socials: [
    { icon: 'email', label: 'Email' },
    { icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/FontainesCD' },
    { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/fontainesdctributeuk/' },
    { icon: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/channel/UCVBDWfxvtr8x57rf7_1J1mA' },
    { icon: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@fontainestributeband' },
  ],
};

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/live', label: 'Live' },
  { href: '/music', label: 'Music' },
  { href: '/videos', label: 'Videos' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/book', label: 'Book The Band', cta: true },
];

// Home page slider: one entry per slide, shown in order. `position` sets which part of
// the image stays in view when it is cropped (CSS object-position).
// eyebrow: 'next-gig' shows "Next stop: <city>, <date>" with a pin, from the next gig in gigs.json.
// mobileImage (optional) is a tall version of the photo for phones (up to 760px wide), e.g.
// 1080x2160, with the subject in the top half since the text covers the bottom.
export const slides = [
  {
    image: '/photos/hero/slide-4.jpg',
    mobileImage: '/photos/hero/slide-4-mobile.jpg',
    position: 'center',
    eyebrow: 'next-gig',
    title: '#1 Fontaines D.C. Tribute Act',
    actions: [
      { label: 'Live dates', href: '/live', primary: true },
      { label: 'Book the band', href: '/book' },
    ],
  },
  {
    image: '/photos/hero/slide-2-no-text.jpg',
    position: '35% center',
    eyebrow: 'On tour',
    title: 'Live dates',
    actions: [{ label: 'See all dates', href: '/live', primary: true }],
  },
  {
    image: '/photos/hero/slide-3-no-text.jpg',
    position: '30% center',
    eyebrow: 'Music',
    title: 'The set',
    actions: [
      { label: 'See the set', href: '/music', primary: true },
      { label: 'Watch videos', href: '/videos' },
    ],
  },
  {
    image: '/photos/hero/slide-1-no-text.jpg',
    position: 'center',
    eyebrow: 'Bookings',
    title: 'Book the band',
    actions: [{ label: 'Book the band', href: '/book', primary: true }],
  },
];
