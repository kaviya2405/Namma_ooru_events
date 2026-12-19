import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'
import { prefersReducedMotion } from './motion'

let lenis: Lenis | null = null
let tick: ((time: number) => void) | null = null

/** Starts Lenis smooth scrolling, synced with GSAP's ticker and ScrollTrigger. */
export function initSmoothScroll(): () => void {
  if (prefersReducedMotion()) return () => {}
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    syncTouch: false, // keep native momentum on touch devices
  })
  lenis.on('scroll', ScrollTrigger.update)
  tick = (time) => lenis?.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    if (tick) gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop()
  else lenis?.start()
  document.body.classList.toggle('is-locked', locked)
}

/** Scrolls to an element, selector or absolute y position. */
export function scrollToTarget(target: string | number | HTMLElement, opts: { offset?: number; immediate?: boolean } = {}) {
  const offset = opts.offset ?? 0
  if (lenis) {
    lenis.scrollTo(target, { offset, immediate: opts.immediate, duration: 1.6 })
    return
  }
  let y: number
  if (typeof target === 'number') y = target
  else {
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
    if (!el) return
    y = el.getBoundingClientRect().top + window.scrollY
  }
  window.scrollTo({ top: y + offset, behavior: opts.immediate || prefersReducedMotion() ? 'auto' : 'smooth' })
}
