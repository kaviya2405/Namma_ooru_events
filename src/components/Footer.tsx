import { ArrowUp } from 'lucide-react'
import { InstagramIcon, FacebookIcon, YoutubeIcon } from './ui/SocialIcons'
import { navLinks, site } from '../content/site'
import { scrollToTarget } from '../lib/smoothScroll'
import { enquireAbout } from '../lib/enquiryIntent'
import type { EventType } from '../content/site'

const celebrations: { label: string; eventType: EventType }[] = [
  { label: 'Weddings', eventType: 'Wedding' },
  { label: 'Birthdays', eventType: 'Birthday Celebration' },
  { label: 'Corporate Events', eventType: 'Corporate Event' },
  { label: 'Cultural & Traditional', eventType: 'Cultural / Traditional Event' },
  { label: 'Family Functions', eventType: 'Baby Shower / Seemantham' },
]
import { Logo } from './ui/Logo'
import { Ornament } from './ui/Ornament'

export function Footer() {
  const year = new Date().getFullYear()
  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    if (href === '#home') scrollToTarget(0)
    else scrollToTarget(href, { offset: -10 })
  }
  return (
    <footer className="footer">
      <div className="footer__word" aria-hidden="true">
        <span data-parallax="8">Nama Ooru</span>
      </div>
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>
            Weddings, birthdays, corporate events, cultural festivals, and family functions — planned with the warmth
            of home and the polish of a professional production.
          </p>
          <ul className="footer__social" aria-label="Social media">
            <li>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon />
              </a>
            </li>
            <li>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FacebookIcon />
              </a>
            </li>
            <li>
              <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <YoutubeIcon />
              </a>
            </li>
          </ul>
        </div>
        <nav aria-label="Footer">
          <h3>Explore</h3>
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={go(l.href)} className="link-underline">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h3>Celebrations</h3>
          <ul>
            {celebrations.map((c) => (
              <li key={c.label}>
                <a
                  href="#contact"
                  className="link-underline"
                  onClick={(e) => {
                    e.preventDefault()
                    enquireAbout(c.eventType)
                  }}
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Contact</h3>
          <ul>
            <li>
              <a href={site.phoneHref} className="link-underline">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="link-underline">
                {site.email}
              </a>
            </li>
            <li>
              <address>{site.address.slice(0, 2).join(', ')}</address>
            </li>
          </ul>
        </div>
      </div>
      <div className="container">
        <Ornament className="footer__ornament" />
        <div className="footer__bottom">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <button type="button" onClick={() => scrollToTarget(0)} className="footer__top">
            Back to top <ArrowUp aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  )
}
