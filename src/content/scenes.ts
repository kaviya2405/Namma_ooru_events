import type { EventType } from './site'
import { media } from './media'

export type SceneId = 'wedding' | 'birthday' | 'corporate' | 'cultural' | 'family'

export interface SceneContent {
  id: SceneId
  label: string
  eyebrow: string
  /** Headline split into lines; wrap a word in *asterisks* to render it in gold italic */
  headline: string[]
  body: string
  cta: { label: string; action: 'next' | 'enquire'; eventType?: EventType }
  highlights: string[]
  photo?: string
}

export const scenes: SceneContent[] = [
  {
    id: 'wedding',
    label: 'Weddings',
    eyebrow: 'Chapter I · Weddings',
    headline: ['Every Celebration', 'Deserves a *Grand*', 'Beginning.'],
    body: 'From timeless traditions to unforgettable celebrations, we bring your special moments to life.',
    cta: { label: 'Explore Our Celebrations', action: 'next' },
    highlights: ['Mandapam design', 'Muhurtham rituals', 'Receptions'],
    photo: media.scenes.wedding,
  },
  {
    id: 'birthday',
    label: 'Birthdays',
    eyebrow: 'Chapter II · Birthdays',
    headline: ['Little Moments.', '*Big* Celebrations.'],
    body: 'From magical first birthdays to unforgettable milestone celebrations, we make every birthday extraordinary.',
    cta: { label: 'Plan a Birthday Celebration', action: 'enquire', eventType: 'Birthday Celebration' },
    highlights: ['First birthdays', 'Themed kids parties', 'Milestone soirées'],
    photo: media.scenes.birthday,
  },
  {
    id: 'corporate',
    label: 'Corporate',
    eyebrow: 'Chapter III · Corporate Events',
    headline: ['Creating Experiences', '*Beyond* Expectations.'],
    body: 'Professional event experiences designed to inspire, connect and celebrate success.',
    cta: { label: 'Plan a Corporate Event', action: 'enquire', eventType: 'Corporate Event' },
    highlights: ['Conferences', 'Product launches', 'Award nights', 'Annual days'],
    photo: media.scenes.corporate,
  },
  {
    id: 'cultural',
    label: 'Cultural',
    eyebrow: 'Chapter IV · Cultural & Traditional',
    headline: ['Rooted in Tradition.', 'Celebrated with *Pride.*'],
    body: 'Bringing our culture, traditions and communities together through unforgettable celebrations.',
    cta: { label: 'Celebrate With Us', action: 'enquire', eventType: 'Cultural / Traditional Event' },
    highlights: ['Pongal festivals', 'Temple festivals', 'Dance & music programs'],
    photo: media.scenes.cultural,
  },
  {
    id: 'family',
    label: 'Family',
    eyebrow: 'Chapter V · Private & Family',
    headline: ['Every Family Moment', 'Becomes a Beautiful', '*Memory.*'],
    body: 'Baby showers, seemantham, housewarmings, naming ceremonies and anniversaries — planned with warmth, held with care.',
    cta: { label: 'Plan a Family Function', action: 'enquire', eventType: 'Baby Shower / Seemantham' },
    highlights: ['Seemantham', 'Housewarming', 'Naming ceremony', 'Anniversaries'],
    photo: media.scenes.family,
  },
]
