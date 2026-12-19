import { ArrowUpRight } from 'lucide-react'
import { services } from '../content/services'
import { enquireAbout } from '../lib/enquiryIntent'
import { SplitTitle } from './ui/SplitTitle'
import { Vignette } from './ui/Vignette'

export function ServicesSection() {
  return (
    <section id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="eyebrow" data-reveal>
              Our Services
            </p>
            <SplitTitle id="services-title" lines={['Everything your', 'celebration *needs.*']} />
          </div>
          <p className="lead" data-reveal>
            One team for the entire event — design, décor, production, food and coordination — so every element feels like part of the
            same beautiful story.
          </p>
        </header>

        <ul className="services__grid">
          {services.map((s, i) => (
            <li key={s.title} className={`service-card service-card--${i}`} data-reveal>
              <div className="service-card__media">
                {s.image ? <img src={s.image} alt={s.title} loading="lazy" decoding="async" /> : <Vignette kind={s.vignette} tone={i % 3} />}
              </div>
              <div className="service-card__body">
                <span className="service-card__num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
                <button type="button" className="service-card__link link-underline" onClick={() => enquireAbout(s.eventType)}>
                  Enquire <span className="sr-only">about {s.title}</span>
                  <ArrowUpRight aria-hidden />
                </button>
              </div>
            </li>
          ))}
        </ul>
        <p className="services__note">Illustrations are placeholders — they will be replaced with Nama Ooru Events’ own photography.</p>
      </div>
    </section>
  )
}
