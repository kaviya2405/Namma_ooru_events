import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { scenes, type SceneContent } from '../../content/scenes'
import { buildJourneyTimeline, scrollForScene } from '../../animations/journeyTimeline'
import { playIntro } from '../../animations/intro'
import { MOBILE_QUERY, REDUCED_MOTION_QUERY } from '../../lib/motion'
import { scrollToTarget } from '../../lib/smoothScroll'
import { enquireAbout } from '../../lib/enquiryIntent'
import { EventScene } from './EventScene'
import { ParticleField, type ParticleState } from './ParticleField'
import { HeroSection } from '../HeroSection'
import { StageDefs } from './art/shared'
import { StageFloor } from './art/StageFloor'
import { WeddingArt } from './art/WeddingArt'
import { BirthdayArt } from './art/BirthdayArt'
import { CorporateArt, LedWall } from './art/CorporateArt'
import { CulturalArt } from './art/CulturalArt'
import { FamilyArt } from './art/FamilyArt'

/**
 * The signature experience: one pinned stage that is re-dressed, scene by scene,
 * from a wedding mandapam to a family home as the visitor scrolls.
 */
export function CinematicEventExperience() {
  const rootRef = useRef<HTMLElement>(null)
  const tlRef = useRef<gsap.core.Timeline | null>(null)
  const [active, setActive] = useState(0)
  const [density, setDensity] = useState(0)
  const particles = useMemo<ParticleState>(() => ({ scene: 0, gust: 0, active: true }), [])
  const photoScenes = scenes.filter((s) => s.photo).map((s) => s.id)

  useLayoutEffect(() => {
    const root = rootRef.current!
    const mm = gsap.matchMedia()
    let last = -1
    const onSceneChange = (i: number) => {
      if (i === last) return
      last = i
      setActive(i)
      root.dataset.scene = scenes[i].id
    }
    mm.add({ mobile: MOBILE_QUERY, desktop: '(min-width: 821px)', reduce: REDUCED_MOTION_QUERY }, (ctx) => {
      const { mobile, reduce } = ctx.conditions as { mobile: boolean; reduce: boolean }
      setDensity(reduce ? 0 : mobile ? 34 : 80)
      particles.scene = 0
      particles.gust = 0
      tlRef.current = buildJourneyTimeline({ root, particles, mobile, onSceneChange })
      let stopIntro = () => {}
      if (!reduce) stopIntro = playIntro(root)
      else gsap.set(root.querySelectorAll('.j-curtain, .j-intro-veil'), { autoAlpha: 0 })
      return () => {
        stopIntro()
        tlRef.current = null
      }
    }, root)

    // Recalculate once fonts have loaded (headline metrics change).
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    return () => mm.revert()
  }, [particles])

  const goToScene = (i: number) => {
    const tl = tlRef.current
    if (!tl) return
    scrollToTarget(scrollForScene(tl, i))
  }

  const onCta = (scene: SceneContent) => {
    const i = scenes.indexOf(scene)
    if (scene.cta.action === 'next') goToScene(i + 1)
    else enquireAbout(scene.cta.eventType)
  }

  return (
    <section id="events" ref={rootRef} className="journey" aria-label="Our celebrations — a cinematic journey" data-scene="wedding">
      <div id="home" className="journey__anchor" />
      <div className="journey__pin j-pin">
        <div className="journey__stage j-stage">
          <div className="journey__bg j-bg journey__bg--wedding" />
          <div className="journey__bg j-bg journey__bg--birthday" />
          <div className="journey__bg j-bg journey__bg--corporate" />
          <div className="journey__bg j-bg journey__bg--cultural" />

          <div className="journey__beams j-beams" aria-hidden="true">
            <span className="beam beam--1" />
            <span className="beam beam--2" />
            <span className="beam beam--3" />
            <span className="beam beam--4" />
          </div>

          <div className={`stage-art j-art ${photoScenes.map((id) => `has-photo-${id}`).join(' ')}`}>
            <StageDefs />
            <div className="stage-camera j-camera">
              <StageFloor />
              <LedWall />
              <CulturalArt />
              <CorporateArt />
              <BirthdayArt />
              <WeddingArt />
            </div>
          </div>

          <div className="journey__family j-family-layer">
            <div className="journey__bg journey__bg--family j-fam-bg" />
            <div className="stage-art">
              <div className="stage-camera j-camera-2">
                <StageFloor />
                <FamilyArt />
              </div>
            </div>
          </div>

          {scenes.map((s) => (
            <div key={s.id} className="journey__photo j-photo" aria-hidden="true">
              {s.photo && <img src={s.photo} alt="" decoding="async" loading={s.id === 'wedding' ? 'eager' : 'lazy'} />}
            </div>
          ))}

          <ParticleField state={particles} density={density} />
          <div className="journey__vignette" aria-hidden="true" />
          <div className="journey__scrim" aria-hidden="true" />
          <div className="journey__intro-veil j-intro-veil" aria-hidden="true" />

          <div className="journey__copy">
            {scenes.map((s, i) => (
              <EventScene key={s.id} scene={s} index={i} total={scenes.length} onCta={onCta} />
            ))}
          </div>

          <nav className="journey__rail" aria-label="Celebration chapters">
            <ol>
              {scenes.map((s, i) => (
                <li key={s.id}>
                  <button type="button" className={i === active ? 'is-active' : ''} aria-current={i === active ? 'step' : undefined} onClick={() => goToScene(i)}>
                    <span className="journey__rail-label">{s.label}</span>
                    <span className="journey__rail-dot" />
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <HeroSection />
        </div>
      </div>
    </section>
  )
}
