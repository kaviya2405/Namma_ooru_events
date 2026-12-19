import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink } from 'lucide-react'
import { site } from '../content/site'
import { whatsappLink } from '../lib/enquiry'
import { SplitTitle } from './ui/SplitTitle'
import { EnquiryForm } from './EnquiryForm'

export function ContactSection() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__info">
          <p className="eyebrow" data-reveal>
            Contact & Enquiry
          </p>
          <SplitTitle id="contact-title" lines={['Let’s Create', 'Something', '*Unforgettable.*']} className="section-title contact__title" />
          <p className="contact__lead" data-reveal>
            Tell us about your celebration. A planner will get back to you with ideas, availability and an estimate.
          </p>

          <a className="btn btn--gold contact__wa" href={whatsappLink('Hello Nama Ooru Events, I would like to plan an event.')} target="_blank" rel="noopener noreferrer" data-reveal>
            <MessageCircle aria-hidden /> Enquire on WhatsApp
          </a>

          <ul className="contact__list" data-reveal>
            <li>
              <Phone aria-hidden />
              <a href={site.phoneHref}>{site.phoneDisplay}</a>
            </li>
            <li>
              <Mail aria-hidden />
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <MapPin aria-hidden />
              <address>
                {site.address.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </address>
            </li>
            <li>
              <Clock aria-hidden />
              <span>{site.hours}</span>
            </li>
          </ul>
          {site.detailsArePlaceholders && (
            <p className="contact__placeholder">
              <span className="placeholder-badge">Placeholder</span> Email and social links are sample details until the client confirms them.
            </p>
          )}

          <div className="contact__map" data-reveal>
            {site.googleMapsEmbedUrl ? (
              <iframe title={`${site.name} location on Google Maps`} src={site.googleMapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            ) : (
              <div className="contact__map-placeholder">
                <svg viewBox="0 0 400 200" aria-hidden="true">
                  {Array.from({ length: 9 }, (_, i) => (
                    <line key={`h${i}`} x1={0} y1={i * 25} x2={400} y2={i * 25 + 20} />
                  ))}
                  {Array.from({ length: 12 }, (_, i) => (
                    <line key={`v${i}`} x1={i * 36} y1={0} x2={i * 36 - 30} y2={200} />
                  ))}
                  <path d="M0 140 Q120 90 220 120 T400 80" className="river" />
                </svg>
                <span className="contact__pin" aria-hidden="true">
                  <MapPin />
                </span>
                <p>
                  <span className="placeholder-badge">Map placeholder</span>
                  <a href={site.googleMapsLink} target="_blank" rel="noopener noreferrer" className="link-underline">
                    Open in Google Maps <ExternalLink aria-hidden />
                  </a>
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="contact__form-wrap" data-reveal>
          <EnquiryForm />
        </div>
      </div>
    </section>
  )
}
