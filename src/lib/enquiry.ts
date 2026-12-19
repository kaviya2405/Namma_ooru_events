import { site } from '../content/site'

export interface EnquiryData {
  name: string
  phone: string
  email: string
  eventType: string
  eventDate: string
  location: string
  guests: string
  budget: string
  message: string
}

export type EnquiryErrors = Partial<Record<keyof EnquiryData, string>>

export const emptyEnquiry: EnquiryData = {
  name: '',
  phone: '',
  email: '',
  eventType: '',
  eventDate: '',
  location: '',
  guests: '',
  budget: '',
  message: '',
}

export function validateEnquiry(d: EnquiryData): EnquiryErrors {
  const e: EnquiryErrors = {}
  if (d.name.trim().length < 2) e.name = 'Please enter your name.'
  const digits = d.phone.replace(/[^\d]/g, '')
  if (!digits) e.phone = 'Please enter a phone number.'
  else if (digits.length < 10 || digits.length > 13) e.phone = 'Enter a valid phone number (10 digits, with or without +91).'
  if (!d.email.trim()) e.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = 'Enter a valid email address.'
  if (!d.eventType) e.eventType = 'Choose the type of event.'
  if (!d.eventDate) e.eventDate = 'Choose your event date.'
  else {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (new Date(d.eventDate + 'T00:00:00') < today) e.eventDate = 'The event date can’t be in the past.'
  }
  if (d.location.trim().length < 2) e.location = 'Where will the event take place?'
  if (d.guests && (!/^\d+$/.test(d.guests) || Number(d.guests) < 1 || Number(d.guests) > 100000))
    e.guests = 'Enter an approximate number of guests.'
  if (d.message.length > 1500) e.message = 'Please keep this under 1500 characters.'
  return e
}

/**
 * FRONT-END ONLY — there is no backend. On submit, the form opens WhatsApp (or email)
 * with every detail pre-filled; the visitor sends the message from their own app.
 */
export function enquiryText(d: EnquiryData): string {
  const lines = [
    `Hello ${site.name}, I'd like to enquire about an event.`,
    '',
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    `Email: ${d.email}`,
    `Event type: ${d.eventType}`,
    `Event date: ${d.eventDate}`,
    `Location: ${d.location}`,
    d.guests ? `Expected guests: ${d.guests}` : null,
    d.budget ? `Estimated budget: ${d.budget}` : null,
    d.message ? `Requirements: ${d.message}` : null,
  ]
  return lines.filter((l): l is string => typeof l === 'string').join('\n')
}

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const mailtoLink = (d: EnquiryData) =>
  `mailto:${site.email}?subject=${encodeURIComponent(`Event enquiry — ${d.eventType || 'Nama Ooru Events'}`)}&body=${encodeURIComponent(enquiryText(d))}`
