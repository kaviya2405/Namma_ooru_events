import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { MessageCircle, Mail, CheckCircle2 } from 'lucide-react'
import { eventTypes, type EventType } from '../content/site'
import {
  emptyEnquiry,
  enquiryText,
  mailtoLink,
  validateEnquiry,
  whatsappLink,
  type EnquiryData,
  type EnquiryErrors,
} from '../lib/enquiry'

const budgets = ['Under ₹1 lakh', '₹1 – 3 lakh', '₹3 – 5 lakh', '₹5 – 10 lakh', '₹10 – 25 lakh', '₹25 lakh +', 'Not sure yet']

type Status = { kind: 'idle' } | { kind: 'ready' }

export function EnquiryForm() {
  const [data, setData] = useState<EnquiryData>(emptyEnquiry)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryData, boolean>>>({})
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const formRef = useRef<HTMLFormElement>(null)
  const statusRef = useRef<HTMLDivElement>(null)
  const today = new Date().toISOString().slice(0, 10)

  useEffect(() => {
    const onEnquire = (e: Event) => {
      const t = (e as CustomEvent<{ eventType?: EventType }>).detail?.eventType
      if (t) setData((d) => ({ ...d, eventType: t }))
      window.setTimeout(() => formRef.current?.querySelector<HTMLInputElement>('#f-name')?.focus({ preventScroll: true }), 1600)
    }
    window.addEventListener('nama:enquire', onEnquire)
    return () => window.removeEventListener('nama:enquire', onEnquire)
  }, [])

  const update = (k: keyof EnquiryData) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...data, [k]: e.target.value }
    setData(next)
    if (touched[k]) setErrors(validateEnquiry(next))
    if (status.kind !== 'idle') setStatus({ kind: 'idle' })
  }
  const blur = (k: keyof EnquiryData) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validateEnquiry(data))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const errs = validateEnquiry(data)
    setErrors(errs)
    setTouched(Object.fromEntries(Object.keys(data).map((k) => [k, true])))
    const firstBad = Object.keys(errs)[0]
    if (firstBad) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus()
      return
    }
    // No backend: hand the enquiry to WhatsApp with every detail pre-filled.
    window.open(whatsappLink(enquiryText(data)), '_blank', 'noopener,noreferrer')
    setStatus({ kind: 'ready' })
    window.setTimeout(() => statusRef.current?.focus(), 50)
  }

  const field = (k: keyof EnquiryData) => ({
    id: `f-${k}`,
    name: k,
    value: data[k],
    onChange: update(k),
    onBlur: blur(k),
    'aria-invalid': touched[k] && errors[k] ? true : undefined,
    'aria-describedby': touched[k] && errors[k] ? `f-${k}-err` : undefined,
  })
  const err = (k: keyof EnquiryData) =>
    touched[k] && errors[k] ? (
      <span className="field__error" id={`f-${k}-err`}>
        {errors[k]}
      </span>
    ) : null

  return (
    <form ref={formRef} className="enquiry" onSubmit={onSubmit} noValidate aria-labelledby="enquiry-title">
      <h3 id="enquiry-title" className="enquiry__title">
        Event enquiry
      </h3>
      <p className="enquiry__hint">Fields marked * are required.</p>

      <div className="enquiry__grid">
        <div className="field field--full">
          <label htmlFor="f-name">Your name *</label>
          <input {...field('name')} type="text" autoComplete="name" required />
          {err('name')}
        </div>
        <div className="field">
          <label htmlFor="f-phone">Phone number *</label>
          <input {...field('phone')} type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" required />
          {err('phone')}
        </div>
        <div className="field">
          <label htmlFor="f-email">Email address *</label>
          <input {...field('email')} type="email" autoComplete="email" required />
          {err('email')}
        </div>
        <div className="field">
          <label htmlFor="f-eventType">Event type *</label>
          <select {...field('eventType')} required>
            <option value="">Select an event</option>
            {eventTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {err('eventType')}
        </div>
        <div className="field">
          <label htmlFor="f-eventDate">Event date *</label>
          <input {...field('eventDate')} type="date" min={today} required />
          {err('eventDate')}
        </div>
        <div className="field">
          <label htmlFor="f-location">Event location *</label>
          <input {...field('location')} type="text" autoComplete="address-level2" placeholder="City / venue" required />
          {err('location')}
        </div>
        <div className="field">
          <label htmlFor="f-guests">Expected guest count</label>
          <input {...field('guests')} type="number" min={1} inputMode="numeric" placeholder="e.g. 250" />
          {err('guests')}
        </div>
        <div className="field field--full">
          <label htmlFor="f-budget">Estimated budget</label>
          <select {...field('budget')}>
            <option value="">Select a range</option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div className="field field--full">
          <label htmlFor="f-message">Additional requirements</label>
          <textarea {...field('message')} rows={4} placeholder="Theme, rituals, services you need, timings…" />
          {err('message')}
        </div>
      </div>

      <button type="submit" className="btn enquiry__submit">
        Send on WhatsApp <MessageCircle aria-hidden />
      </button>

      <div className="enquiry__status" ref={statusRef} tabIndex={-1} role="status" aria-live="polite">
        {status.kind === 'ready' && (
          <div className="notice notice--ok">
            <CheckCircle2 aria-hidden />
            <div>
              <p>
                <strong>Almost done.</strong> WhatsApp has opened with your details filled in — just press send. If it didn’t open, or
                you’d rather use email, use the buttons below.
              </p>
              <FallbackActions data={data} />
              <details>
                <summary>Preview message</summary>
                <pre>{enquiryText(data)}</pre>
              </details>
            </div>
          </div>
        )}
      </div>
      {status.kind === 'idle' && (
        <p className="enquiry__fineprint">Your enquiry is sent from your own WhatsApp (or email), with all the details above filled in for you.</p>
      )}
    </form>
  )
}

function FallbackActions({ data }: { data: EnquiryData }) {
  return (
    <p className="notice__actions">
      <a className="btn btn--gold" href={whatsappLink(enquiryText(data))} target="_blank" rel="noopener noreferrer">
        <MessageCircle aria-hidden /> Send on WhatsApp
      </a>
      <a className="btn btn--ghost-dark" href={mailtoLink(data)}>
        <Mail aria-hidden /> Send by email
      </a>
    </p>
  )
}
