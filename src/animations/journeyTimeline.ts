import { gsap, ScrollTrigger } from '../lib/gsap'
import type { ParticleState } from '../components/journey/ParticleField'
import { sceneTheme } from './sceneTheme'

/** Timeline units per scene. Each scene = hold (copy readable) + transition into the next. */
export const UNITS_PER_SCENE = 10
export const SCENE_COUNT = 5
/** Timeline time at which scene i is fully composed with its copy readable. */
export const sceneHoldTime = (i: number) => (i === 0 ? 0 : i * UNITS_PER_SCENE)
const TOTAL = (SCENE_COUNT - 1) * UNITS_PER_SCENE + 6

interface BuildOptions {
  root: HTMLElement
  particles: ParticleState
  mobile: boolean
  onSceneChange: (index: number) => void
}

/**
 * Builds the pinned, scrubbed master timeline for the cinematic event journey.
 * Only transforms, opacity and a few CSS variables are animated, so it stays GPU-friendly.
 */
export function buildJourneyTimeline({ root, particles, mobile, onSceneChange }: BuildOptions) {
  const q = gsap.utils.selector(root)
  const stage = q('.j-stage')[0]
  const pin = q('.j-pin')[0]
  const copies = q('.j-copy')
  const bgs = q('.j-bg')
  const photos = q('.j-photo')
  const camera = q('.j-camera')[0]
  const camera2 = q('.j-camera-2')[0]
  const vh = () => window.innerHeight
  const unitPx = mobile ? 0.2 : 0.27
  // Horizontal centre of the art box (matches .stage-art { left } in journey.css)
  const artX = mobile ? '50%' : '60%'

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root,
      pin,
      start: 'top top',
      end: () => `+=${vh() * TOTAL * unitPx}`,
      scrub: mobile ? 0.6 : 1,
      invalidateOnRefresh: true,
      anticipatePin: 1,
      onUpdate: (self) => {
        const t = self.progress * TOTAL
        const idx = Math.min(SCENE_COUNT - 1, Math.max(0, Math.floor((t + 3.5) / UNITS_PER_SCENE)))
        onSceneChange(idx)
      },
    },
  })

  // Pause ambient loops & particles when the journey is off-screen.
  ScrollTrigger.create({
    trigger: root,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => {
      particles.active = self.isActive
      root.classList.toggle('is-inview', self.isActive)
    },
  })

  // ——— Initial states ———
  gsap.set(stage, sceneTheme[0])
  gsap.set(copies.slice(1), { autoAlpha: 0 })
  gsap.set(bgs.slice(1), { autoAlpha: 0 })
  gsap.set(photos.slice(1), { autoAlpha: 0 })
  gsap.set(q('.scene-art:not(.scene-art--wedding), .j-led'), { autoAlpha: 0 })
  gsap.set(q('.j-family-layer'), { clipPath: `circle(0% at ${artX} 42%)`, autoAlpha: 0 })

  const S = (i: number) => i * UNITS_PER_SCENE
  const lines = (i: number) => copies[i].querySelectorAll('.line-inner')
  const copyIn = (i: number, at: number) => {
    tl.fromTo(copies[i], { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 1.6, ease: 'power2.out' }, at)
    tl.fromTo(lines(i), { yPercent: 115 }, { yPercent: 0, duration: 1.4, stagger: 0.18, ease: 'power3.out' }, at)
    tl.fromTo(copies[i].querySelectorAll('.j-copy-fade'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.15 }, at + 0.6)
  }
  const copyOut = (i: number, at: number) => {
    tl.to(lines(i), { yPercent: -110, duration: 1.2, stagger: 0.08, ease: 'power2.in' }, at)
    tl.to(copies[i], { autoAlpha: 0, y: -40, duration: 1.4, ease: 'power2.in' }, at + 0.2)
  }
  const bgSwap = (from: number, to: number, at: number, dur = 2.5) => {
    tl.to(bgs[to], { autoAlpha: 1, duration: dur }, at)
    tl.to(bgs[from], { autoAlpha: 0, duration: dur }, at + dur * 0.4)
    tl.to(stage, { ...sceneTheme[to], duration: dur }, at)
    tl.to(particles, { scene: to, duration: dur }, at)
    if (photos[to]) tl.to(photos[to], { autoAlpha: 1, duration: dur }, at)
    if (photos[from]) tl.to(photos[from], { autoAlpha: 0, duration: dur }, at + dur * 0.3)
  }
  const gust = (at: number, dur: number) => {
    tl.to(particles, { gust: 1, duration: dur * 0.4, ease: 'power2.in' }, at)
    tl.to(particles, { gust: 0, duration: dur * 0.6, ease: 'power2.out' }, at + dur * 0.4)
  }
  const camHold = (target: Element, at: number, s = 1.05) => tl.to(target, { scale: s, yPercent: -1, duration: 4.5 }, at)
  const camReset = (target: Element, at: number) => tl.to(target, { scale: 1, yPercent: 0, duration: 3, ease: 'power1.inOut' }, at)

  // ——— SCENE 1 · WEDDING (hold) ———
  tl.to(q('.j-scroll-cue'), { autoAlpha: 0, duration: 0.8 }, 0.2)
  camHold(camera, 0)
  copyOut(0, 3.8)

  // ——— TRANSITION 1 · WEDDING → BIRTHDAY ———
  {
    const t = S(0) + 5
    camReset(camera, t)
    gust(t + 0.2, 3)
    // flower strands & swags lift away like the décor being raised from the mandapam
    tl.to(q('.j-w-strand'), { yPercent: -160, y: -120, duration: 2.2, stagger: { each: 0.12, from: 'center' }, ease: 'power2.in' }, t)
    tl.to(q('.j-w-swags'), { y: -380, autoAlpha: 0, duration: 2.2, ease: 'power2.in' }, t + 0.3)
    tl.to(q('.j-w-roof'), { yPercent: -120, duration: 2.4, ease: 'power2.in' }, t + 0.6)
    tl.to(q('.j-w-pillar-l'), { xPercent: -260, rotate: -4, autoAlpha: 0, duration: 2.6, ease: 'power2.inOut' }, t + 0.8)
    tl.to(q('.j-w-pillar-r'), { xPercent: 260, rotate: 4, autoAlpha: 0, duration: 2.6, ease: 'power2.inOut' }, t + 0.8)
    tl.to(q('.j-w-pillars-back'), { scaleX: 1.35, autoAlpha: 0, duration: 2.2 }, t + 0.8)
    tl.to(q('.j-w-lamp-l, .j-w-lamp-r'), { yPercent: 70, autoAlpha: 0, duration: 1.8, ease: 'power2.in' }, t + 0.5)
    tl.to(q('.j-w-seats svg, .j-w-urns svg'), { yPercent: 105, duration: 1.8, ease: 'power2.in' }, t + 0.9)
    tl.to(q('.j-w-backdrop'), { scale: 0.7, autoAlpha: 0, duration: 2.4, ease: 'power2.inOut' }, t + 1)
    bgSwap(0, 1, t + 1)
    // birthday builds itself on the very same stage
    tl.set(q('.scene-art--birthday'), { autoAlpha: 1 }, t + 1.4)
    tl.fromTo(q('.j-b-hoop'), { scale: 0.6, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 2.2, ease: 'power3.out' }, t + 2)
    tl.fromTo(q('.j-b-ring'), { strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2 }, t + 2)
    tl.fromTo(q('.j-b-cake svg'), { yPercent: 102 }, { yPercent: 0, duration: 2.2, ease: 'power3.out' }, t + 2.2)
    tl.fromTo(q('.j-b-gifts svg'), { yPercent: 102 }, { yPercent: 0, duration: 1.8, ease: 'power3.out' }, t + 2.6)
    tl.fromTo(q('.j-b-balloons-l'), { yPercent: 90, xPercent: -30, autoAlpha: 0 }, { yPercent: 0, xPercent: 0, autoAlpha: 1, duration: 2.6, ease: 'power3.out' }, t + 1.6)
    tl.fromTo(q('.j-b-balloons-r'), { yPercent: 90, xPercent: 30, autoAlpha: 0 }, { yPercent: 0, xPercent: 0, autoAlpha: 1, duration: 2.6, ease: 'power3.out' }, t + 1.7)
    tl.fromTo(q('.j-b-float'), { y: () => vh() * 0.9, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 2.8, stagger: 0.15, ease: 'power2.out' }, t + 1.8)
    tl.fromTo(q('.j-b-lights'), { yPercent: -100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 2, ease: 'power2.out' }, t + 2.4)
    copyIn(1, t + 3.6)
  }

  // ——— SCENE 2 · BIRTHDAY (hold) ———
  camHold(camera, S(1))
  copyOut(1, S(1) + 3.8)

  // ——— TRANSITION 2 · BIRTHDAY → CORPORATE ———
  {
    const t = S(1) + 5
    camReset(camera, t)
    gust(t, 2.6)
    // balloons drift up and out of frame
    tl.to(q('.j-b-float'), { y: () => -vh() * 1.1, x: (i) => (i % 2 ? 80 : -80), duration: 2.4, stagger: 0.1, ease: 'power1.in' }, t)
    tl.to(q('.j-b-balloons-l'), { yPercent: -130, xPercent: -20, duration: 2.6, ease: 'power1.in' }, t + 0.2)
    tl.to(q('.j-b-balloons-r'), { yPercent: -130, xPercent: 20, duration: 2.6, ease: 'power1.in' }, t + 0.3)
    tl.to(q('.j-b-lights'), { yPercent: -110, autoAlpha: 0, duration: 1.8, ease: 'power2.in' }, t + 0.2)
    tl.to(q('.j-b-hoop'), { scale: 0.4, autoAlpha: 0, duration: 1.6, ease: 'power2.inOut' }, t + 0.3)
    tl.to(q('.j-b-cake svg, .j-b-gifts svg'), { yPercent: 102, duration: 1.6, ease: 'power2.inOut' }, t + 0.4)
    bgSwap(1, 2, t + 1)
    // the décor is replaced by a professional set — LED tiles flip up into place
    tl.set(q('.scene-art--corporate, .j-led'), { autoAlpha: 1 }, t + 1.8)
    tl.fromTo(
      q('.j-tile'),
      { rotateX: -92, autoAlpha: 0 },
      { rotateX: 0, autoAlpha: 1, duration: 1.6, stagger: { grid: [4, 8], from: 'center', amount: 1.2 }, ease: 'power3.out' },
      t + 2,
    )
    tl.fromTo(q('.j-led-glow'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 2 }, t + 2.4)
    tl.fromTo(q('.j-c-truss'), { yPercent: -140 }, { yPercent: 0, duration: 2.2, ease: 'power3.out' }, t + 1.6)
    tl.fromTo(q('.j-c-side-l, .j-c-side-r'), { scaleY: 0, transformOrigin: '50% 100%' }, { scaleY: 1, duration: 1.8, ease: 'power3.out' }, t + 2.2)
    tl.fromTo(q('.j-c-podium'), { xPercent: 160, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 2, ease: 'power3.out' }, t + 2.4)
    tl.fromTo(q('.j-c-table svg'), { yPercent: 102 }, { yPercent: 0, duration: 1.6, ease: 'power3.out' }, t + 2.8)
    copyIn(2, t + 3.6)
  }

  // ——— SCENE 3 · CORPORATE (hold) ———
  camHold(camera, S(2), 1.04)
  copyOut(2, S(2) + 3.8)

  // ——— TRANSITION 3 · CORPORATE → CULTURAL ———
  {
    const t = S(2) + 5
    camReset(camera, t)
    tl.to(q('.j-c-truss'), { yPercent: -150, duration: 2, ease: 'power2.in' }, t)
    tl.to(q('.j-c-podium'), { xPercent: 170, autoAlpha: 0, duration: 1.8, ease: 'power2.in' }, t + 0.2)
    tl.to(q('.j-c-side-l, .j-c-side-r'), { scaleY: 0, duration: 1.6, ease: 'power2.in' }, t + 0.3)
    tl.to(q('.j-c-table svg'), { yPercent: 102, duration: 1.4, ease: 'power2.in' }, t + 0.3)
    bgSwap(2, 3, t + 0.8)
    // the LED screens turn — and become a traditional temple backdrop
    tl.to(q('.j-tile-inner'), { rotateY: 180, duration: 1.8, stagger: { grid: [4, 8], from: 'center', amount: 1.6 }, ease: 'power2.inOut' }, t + 0.8)
    tl.set(q('.scene-art--cultural'), { autoAlpha: 1 }, t + 1.6)
    tl.fromTo(q('.j-k-thoranam'), { yPercent: -160, rotate: -2 }, { yPercent: 0, rotate: 0, duration: 2, ease: 'back.out(1.4)' }, t + 2.2)
    tl.fromTo(q('.j-k-banana-l'), { xPercent: -120, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 2.2, ease: 'power3.out' }, t + 1.9)
    tl.fromTo(q('.j-k-banana-r'), { xPercent: 120, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 2.2, ease: 'power3.out' }, t + 1.9)
    tl.fromTo(q('.j-k-lamp-l, .j-k-lamp-r'), { yPercent: 90, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 2, stagger: 0.15, ease: 'power3.out' }, t + 2.2)
    tl.fromTo(q('.j-k-lamp-l .flame-wrap, .j-k-lamp-r .flame-wrap'), { scale: 0, transformOrigin: '50% 100%' }, { scale: 1, duration: 0.8, stagger: 0.08, ease: 'back.out(2)' }, t + 3.4)
    tl.fromTo(q('.j-k-pongal svg'), { yPercent: 102 }, { yPercent: 0, duration: 2, ease: 'power3.out' }, t + 2.6)
    tl.fromTo(q('.j-k-kolam .j-draw'), { strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.4, stagger: 0.25 }, t + 2.4)
    tl.fromTo(q('.j-k-dot'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, stagger: 0.04 }, t + 2.8)
    tl.to(q('.j-led-glow'), { autoAlpha: 0.6, duration: 1.5 }, t + 2)
    copyIn(3, t + 3.6)
  }

  // ——— SCENE 4 · CULTURAL (hold) ———
  camHold(camera, S(3), 1.05)
  copyOut(3, S(3) + 3.8)

  // ——— TRANSITION 4 · CULTURAL → FAMILY: camera pushes through the mandala into a home ———
  {
    const t = S(3) + 5
    tl.to(camera, { scale: mobile ? 3.2 : 2.6, yPercent: 4, duration: 3.2, ease: 'power2.in' }, t)
    tl.to(q('.j-k-lamp-l, .j-k-banana-l'), { xPercent: -80, duration: 2.6, ease: 'power2.in' }, t)
    tl.to(q('.j-k-lamp-r, .j-k-banana-r'), { xPercent: 80, duration: 2.6, ease: 'power2.in' }, t)
    tl.set(q('.j-family-layer, .scene-art--family'), { autoAlpha: 1 }, t + 1)
    tl.to(q('.j-family-layer'), { clipPath: `circle(110% at ${artX} 42%)`, duration: 2.6, ease: 'power2.inOut' }, t + 1.2)
    tl.fromTo(camera2, { scale: 1.3 }, { scale: 1, duration: 3.2, ease: 'power2.out' }, t + 1.2)
    tl.to(stage, { ...sceneTheme[4], duration: 2 }, t + 1.2)
    tl.to(particles, { scene: 4, duration: 2 }, t + 1.2)
    if (photos[4]) tl.to(photos[4], { autoAlpha: 1, duration: 2 }, t + 1.2)
    if (photos[3]) tl.to(photos[3], { autoAlpha: 0, duration: 2 }, t + 1.6)
    tl.fromTo(q('.j-f-lantern'), { y: (i) => -220 - i * 30 }, { y: 0, duration: 2.6, stagger: 0.12, ease: 'power3.out' }, t + 1.6)
    tl.fromTo(q('.j-f-cradle svg'), { yPercent: 102 }, { yPercent: 0, duration: 2, ease: 'power3.out' }, t + 2.4)
    tl.fromTo(q('.j-f-diyas'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.4 }, t + 2.8)
    copyIn(4, t + 3.6)
  }

  // ——— SCENE 5 · FAMILY (hold, then gentle hand-off to the rest of the site) ———
  camHold(camera2, S(4), 1.04)
  tl.to({}, { duration: 1 }, TOTAL - 1)

  return tl
}

/** Scroll position (px) at which a given scene is fully composed. */
export function scrollForScene(tl: gsap.core.Timeline, index: number) {
  const st = tl.scrollTrigger as ScrollTrigger | undefined
  if (!st) return 0
  const t = index === 0 ? 0 : sceneHoldTime(index) + 0.4
  return st.start + (st.end - st.start) * (t / tl.duration())
}
