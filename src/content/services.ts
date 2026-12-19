import type { EventType } from './site'
import type { VignetteKind } from '../components/ui/Vignette'

export interface Service {
  title: string
  description: string
  vignette: VignetteKind
  /** Optional real photo, e.g. '/media/services/wedding-planning.webp' — replaces the illustration */
  image?: string
  eventType: EventType
}

export const services: Service[] = [
  {
    title: 'Wedding Planning',
    description: 'Muhurtham to reception — rituals, vendors, guests and timelines handled end to end.',
    vignette: 'mandapam',
    eventType: 'Wedding',
  },
  {
    title: 'Stage Decoration',
    description: 'Mandapams, floral backdrops and bespoke stages designed around your story.',
    vignette: 'stage',
    eventType: 'Wedding',
  },
  {
    title: 'Birthday Celebrations',
    description: 'Themed first birthdays to elegant milestone soirées, styled down to the cake table.',
    vignette: 'cake',
    eventType: 'Birthday Celebration',
  },
  {
    title: 'Corporate Event Management',
    description: 'Conferences, launches, award nights and annual days delivered with polish.',
    vignette: 'podium',
    eventType: 'Corporate Event',
  },
  {
    title: 'Photography & Videography',
    description: 'Candid photography, cinematic films and drone coverage that keep every moment.',
    vignette: 'camera',
    eventType: 'Wedding',
  },
  {
    title: 'Catering Services',
    description: 'Traditional banana-leaf feasts to contemporary live counters, curated by taste.',
    vignette: 'catering',
    eventType: 'Other',
  },
  {
    title: 'Sound & Lighting',
    description: 'Crystal-clear audio, intelligent lighting and LED walls tuned to the venue.',
    vignette: 'sound',
    eventType: 'Other',
  },
  {
    title: 'Cultural Event Management',
    description: 'Pongal festivals, temple utsavams, dance and music programs, honoured with care.',
    vignette: 'lamp',
    eventType: 'Cultural / Traditional Event',
  },
  {
    title: 'Private & Family Functions',
    description: 'Seemantham, housewarming, naming ceremonies and anniversaries with warmth.',
    vignette: 'cradle',
    eventType: 'Baby Shower / Seemantham',
  },
]
