import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'
import { navLinks, site } from '../content/site'
import { scrollToTarget, lockScroll } from '../lib/smoothScroll'
import { Logo } from './ui/Logo'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const ids = ['about', 'services', 'contact']
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(`#${e.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    const journey = document.getElementById('events')
    const jo = new IntersectionObserver(([e]) => e.isIntersecting && setCurrent(window.scrollY < 80 ? '#home' : '#events'), {
      rootMargin: '-45% 0px -50% 0px',
    })
    if (journey) jo.observe(journey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
      jo.disconnect()
    }
  }, [])

  useEffect(() => {
    lockScroll(open)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    lockScroll(false) // release before scrolling so the smooth-scroll engine isn't stopped
    if (href === '#home') scrollToTarget(0)
    else if (href === '#events') scrollToTarget(window.innerHeight * 0.9)
    else scrollToTarget(href, { offset: -10 })
  }

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="site-nav__inner">
        <a href="#home" className="site-nav__logo" onClick={go('#home')} aria-label={`${site.name} — home`}>
          <Logo />
        </a>
        <nav aria-label="Primary" className="site-nav__links">
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={go(l.href)} aria-current={current === l.href ? 'true' : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contact" className="site-nav__cta" onClick={go('#contact')}>
          Plan your event
        </a>
        <button
          type="button"
          className="site-nav__toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <ul>
          {navLinks.map((l, i) => (
            <li key={l.href} style={{ transitionDelay: `${0.05 + i * 0.05}s` }}>
              <a href={l.href} onClick={go(l.href)}>
                <span className="mobile-menu__num">0{i + 1}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="mobile-menu__phone" href={site.phoneHref}>
          <Phone aria-hidden /> {site.phoneDisplay}
        </a>
      </div>
    </header>
  )
}
