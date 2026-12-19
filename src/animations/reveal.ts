import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import { REDUCED_MOTION_QUERY } from '../lib/motion'

/**
 * Declarative scroll reveals for the content sections:
 *  [data-reveal]        fade + rise
 *  [data-reveal-lines]  headline lines rise from a mask (expects .reveal-line > .line-inner)
 *  [data-reveal-img]    image unveiled with a clip-path wipe
 *  [data-parallax="n"]  gentle vertical parallax (n = strength in %)
 *  [data-spin]          slow scroll-linked rotation
 */
export function useRevealAnimations() {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add(`not ${REDUCED_MOTION_QUERY}`, () => {
      gsap.set('[data-reveal]', { autoAlpha: 0 })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) =>
          gsap.fromTo(els, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09, ease: 'power3.out', overwrite: true }),
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal-lines]').forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll('.line-inner'),
          { yPercent: 115 },
          { yPercent: 0, duration: 1.2, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal-img]').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } },
        )
      })

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amt = Number(el.dataset.parallax || 10)
        gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      })

      gsap.utils.toArray<HTMLElement>('[data-spin]').forEach((el) => {
        gsap.to(el, { rotate: 90, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      })
    })
    // Pinning in the journey changes page height; recalc after layout settles.
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => {
      window.clearTimeout(id)
      mm.revert()
    }
  }, [])
}
