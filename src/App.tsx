import { useEffect } from 'react'
import { initSmoothScroll } from './lib/smoothScroll'
import { Navbar } from './components/Navbar'
import { CinematicEventExperience } from './components/journey/CinematicEventExperience'
import { AboutSection } from './components/AboutSection'
import { ServicesSection } from './components/ServicesSection'
import { WhyChooseUs } from './components/WhyChooseUs'
import { TestimonialsSection } from './components/TestimonialsSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { useRevealAnimations } from './animations/reveal'
import './styles/nav.css'
import './styles/journey.css'
import './styles/sections.css'

export default function App() {
  useEffect(() => initSmoothScroll(), [])
  useRevealAnimations()

  return (
    <>
      <a className="skip-link" href="#about">
        Skip the intro
      </a>
      <Navbar />
      <main>
        <CinematicEventExperience />
        <AboutSection />
        <ServicesSection />
        <WhyChooseUs />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
