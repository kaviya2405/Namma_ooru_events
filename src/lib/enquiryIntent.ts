import type { EventType } from '../content/site'
import { scrollToTarget } from './smoothScroll'

/** Opens the enquiry form with an event type preselected. */
export function enquireAbout(eventType?: EventType) {
  window.dispatchEvent(new CustomEvent('nama:enquire', { detail: { eventType } }))
  scrollToTarget('#contact', { offset: -20 })
}
