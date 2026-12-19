/**
 * BUSINESS DETAILS — every value marked PLACEHOLDER must be replaced
 * with the client's real information before launch.
 */
export const site = {
  name: 'Nama Ooru Events',
  shortName: 'Nama Ooru',
  tagline: 'Celebrations rooted in our hometown',
  phoneDisplay: '+91 84380 58512',
  phoneHref: 'tel:+918438058512',
  // WhatsApp number in international format, digits only (assumed same as the phone number)
  whatsappNumber: '918438058512',
  // PLACEHOLDER — replace with real email
  email: 'hello@namaoorevents.example',
  address: ['23, Rose Garden', 'Jothi Nagar, Pollachi', 'Tamil Nadu, India'],
  // PLACEHOLDER — paste a Google Maps "Embed a map" iframe src here to enable the live map
  googleMapsEmbedUrl: '',
  // PLACEHOLDER — link to the business on Google Maps
  googleMapsLink: 'https://maps.google.com/?q=23+Rose+Garden,+Jothi+Nagar,+Pollachi,+Tamil+Nadu',
  hours: 'Mon – Sat, 9:30 AM – 7:30 PM',
  // PLACEHOLDER — replace with real social profile URLs
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    youtube: 'https://youtube.com/',
  },
  /** true while email / socials above are still placeholders; shows a small notice in the contact section */
  detailsArePlaceholders: true,
} as const

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Events', href: '#events' },
  { label: 'Our Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
] as const

export const eventTypes = [
  'Wedding',
  'Engagement / Reception',
  'Birthday Celebration',
  'Corporate Event',
  'Cultural / Traditional Event',
  'Baby Shower / Seemantham',
  'Housewarming',
  'Naming Ceremony',
  'Wedding Anniversary',
  'Fashion Show / Exhibition',
  'Other',
] as const

export type EventType = (typeof eventTypes)[number]
