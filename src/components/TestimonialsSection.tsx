import { useLayoutEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { gsap } from '../lib/gsap'
import { testimonials, testimonialsArePlaceholders } from '../content/testimonials'
import { prefersReducedMotion } from '../lib/motion'
import { SplitTitle } from './ui/SplitTitle'
import { Ornament } from './ui/Ornament'

export function TestimonialsSection() {
  const [i, setI] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const t = testimonials[i]
  const go = (d: number) => setI((v) => (v + d + testimonials.length) % testimonials.length)

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !ref.current) return
    gsap.fromTo(ref.current.children, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' })
  }, [i])

  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container testimonials__inner">
        <p className="eyebrow" data-reveal>
          Kind Words
        </p>
        <SplitTitle id="testimonials-title" lines={['Stories from our', '*celebrations.*']} className="section-title testimonials__title" />
        {testimonialsArePlaceholders && (
          <p className="testimonials__notice" data-reveal>
            <span className="placeholder-badge">Placeholder</span> Sample testimonials — to be replaced with genuine client reviews.
          </p>
        )}
        <Ornament className="testimonials__ornament" />
        <div className="testimonials__stage" aria-live="polite">
          <Quote className="testimonials__mark" aria-hidden />
          <div ref={ref} className="testimonials__slide">
            <blockquote>{t.quote}</blockquote>
            <p className="testimonials__who">
              <strong>{t.name}</strong>
              <span>{t.event}</span>
            </p>
          </div>
        </div>
        <div className="testimonials__controls">
          <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial">
            <ChevronLeft />
          </button>
          <ol className="testimonials__dots">
            {testimonials.map((_, k) => (
              <li key={k}>
                <button type="button" className={k === i ? 'is-active' : ''} onClick={() => setI(k)} aria-label={`Show testimonial ${k + 1}`} aria-current={k === i} />
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => go(1)} aria-label="Next testimonial">
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  )
}
