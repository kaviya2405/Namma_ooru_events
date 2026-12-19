import { Sparkles, ClipboardCheck, Gem, Landmark, Workflow, Heart } from 'lucide-react'
import { SplitTitle } from './ui/SplitTitle'
import { Mandala } from './journey/art/shared'

const reasons = [
  { icon: Sparkles, title: 'Creative Event Concepts', text: 'Original themes and stage designs crafted for your story — never copy-paste décor.' },
  { icon: ClipboardCheck, title: 'Professional Execution', text: 'Run-sheets, rehearsals and an on-site crew that keeps every moment on cue.' },
  { icon: Gem, title: 'Attention to Detail', text: 'From the kolam at the entrance to the last garland, nothing is left to chance.' },
  { icon: Landmark, title: 'Traditional & Modern Designs', text: 'Authentic rituals and heritage aesthetics, styled with a contemporary eye.' },
  { icon: Workflow, title: 'Complete Event Coordination', text: 'Venue, décor, catering, sound, photography and guests — one team, one plan.' },
  { icon: Heart, title: 'Memorable Experiences', text: 'Celebrations your family and guests will talk about long after the lights dim.' },
]

export function WhyChooseUs() {
  return (
    <section className="section why" aria-labelledby="why-title">
      <svg className="why__mandala" viewBox="0 0 600 600" aria-hidden="true" data-spin>
        <Mandala cx={300} cy={300} r={290} petals={28} opacity={0.5} />
        <Mandala cx={300} cy={300} r={170} petals={16} opacity={0.4} />
      </svg>
      <div className="container">
        <header className="section-head section-head--light">
          <div>
            <p className="eyebrow" data-reveal>
              Why Choose Us
            </p>
            <SplitTitle id="why-title" lines={['Celebrations planned', 'with *heart* and', 'held with precision.']} />
          </div>
        </header>
        <ul className="why__grid">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="why__item" data-reveal>
              <span className="why__icon" aria-hidden="true">
                <Icon strokeWidth={1.3} />
              </span>
              <span className="why__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
