import { gsap } from '../lib/gsap'
import { lockScroll } from '../lib/smoothScroll'

let completed = false

/** The opening reveal: emblem draws, curtains part, the mandapam lights up and the headline rises. */
export function playIntro(root: HTMLElement) {
  const q = gsap.utils.selector(root)
  const heroLines = q('.scene-copy--hero .line-inner')
  const heroFades = q('.scene-copy--hero .j-copy-fade')
  const nav = document.querySelector('.site-nav')

  if (completed) {
    gsap.set(q('.j-curtain, .j-intro-veil'), { autoAlpha: 0 })
    return () => {}
  }
  lockScroll(true)
  window.scrollTo(0, 0)

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => {
      completed = true
      lockScroll(false)
    } })
  tl.set(heroLines, { yPercent: 115 })
    .set(heroFades, { autoAlpha: 0, y: 18 })
    .set(q('.j-art'), { scale: 1.14 })
    .set(nav, { autoAlpha: 0, y: -20 })
    .fromTo(q('.j-curtain-ring'), { strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.3, stagger: 0.12, ease: 'power2.inOut' })
    .from(q('.curtain__word, .curtain__sub'), { autoAlpha: 0, y: 14, duration: 0.9, stagger: 0.1 }, 0.35)
    .to(q('.j-curtain-mark'), { autoAlpha: 0, scale: 0.96, duration: 0.6, ease: 'power2.in' }, 1.7)
    .to(q('.j-curtain-l'), { xPercent: -100, duration: 1.6, ease: 'expo.inOut' }, 1.9)
    .to(q('.j-curtain-r'), { xPercent: 100, duration: 1.6, ease: 'expo.inOut' }, 1.9)
    .set(q('.j-curtain'), { autoAlpha: 0 }, 3.5)
    .to(q('.j-intro-veil'), { autoAlpha: 0, duration: 2.4, ease: 'power2.out' }, 2.2)
    .to(q('.j-art'), { scale: 1, duration: 3.2, ease: 'power2.out' }, 1.9)
    .to(heroLines, { yPercent: 0, duration: 1.3, stagger: 0.14 }, 2.7)
    .to(heroFades, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.12 }, 3.1)
    .to(nav, { autoAlpha: 1, y: 0, duration: 1, clearProps: 'transform' }, 3.2)
    .fromTo(q('.j-scroll-cue'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1 }, 3.6)

  // clicking or pressing a key skips ahead
  const skip = () => tl.progress() < 0.95 && tl.timeScale(4)
  window.addEventListener('pointerdown', skip, { once: true })
  window.addEventListener('keydown', skip, { once: true })
  return () => {
    window.removeEventListener('pointerdown', skip)
    window.removeEventListener('keydown', skip)
    tl.kill()
    lockScroll(false)
  }
}
