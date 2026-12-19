import { useEffect, useRef } from 'react'
import { gsap } from '../../lib/gsap'

export type ParticleKind = 'petal' | 'confetti' | 'dust' | 'ember' | 'firefly' | 'spark'

/** Particle mood per scene, in scene order. */
export const sceneParticles: ParticleKind[] = ['petal', 'confetti', 'dust', 'ember', 'firefly']

/** Shared, mutable state the scroll timeline writes into and the canvas reads each frame. */
export interface ParticleState {
  /** Continuous scene position: 0 = wedding, 1 = birthday … 4 = family */
  scene: number
  /** Extra upward/sideways gust during transitions (0–1) */
  gust: number
  active: boolean
}

interface P {
  x: number
  y: number
  vx: number
  vy: number
  r: number
  rot: number
  vr: number
  life: number
  max: number
  kind: ParticleKind
  color: string
  phase: number
}

const palette: Record<ParticleKind, string[]> = {
  petal: ['#d9852f', '#e6a945', '#f6f0e2', '#9e2a3a', '#f6f0e2'],
  confetti: ['#e8d8b8', '#c5a05a', '#e3b3a6', '#c98266', '#a9b6c6', '#b5bfa2'],
  dust: ['#e9eefc', '#c9d4ef'],
  ember: ['#ffcf85', '#f0a050', '#ffe2b0'],
  firefly: ['#ffe4b0', '#ffd28a'],
  spark: ['#f3dcae', '#ffffff', '#e8a07c'],
}

export function ParticleField({ state, density }: { state: ParticleState; density: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let w = 0
    let h = 0
    let dpr = 1
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const parts: P[] = []
    const pickKind = (): ParticleKind => {
      const s = Math.max(0, Math.min(sceneParticles.length - 1, state.scene))
      const a = Math.floor(s)
      const t = s - a
      const idx = Math.random() < t ? Math.min(sceneParticles.length - 1, a + 1) : a
      return sceneParticles[idx]
    }
    const spawn = (initial: boolean): P => {
      const kind = pickKind()
      const colors = palette[kind]
      const p: P = {
        x: Math.random() * w,
        y: 0,
        vx: 0,
        vy: 0,
        r: 1,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.05,
        life: 0,
        max: 400 + Math.random() * 400,
        kind,
        color: colors[(Math.random() * colors.length) | 0],
        phase: Math.random() * Math.PI * 2,
      }
      switch (kind) {
        case 'petal':
          p.y = initial ? Math.random() * h : -20
          p.vx = (Math.random() - 0.3) * 0.4
          p.vy = 0.35 + Math.random() * 0.5
          p.r = 3 + Math.random() * 4
          break
        case 'confetti':
          p.y = initial ? Math.random() * h : -20
          p.vx = (Math.random() - 0.5) * 0.6
          p.vy = 0.6 + Math.random() * 0.6
          p.r = 2.5 + Math.random() * 3
          p.vr = (Math.random() - 0.5) * 0.2
          break
        case 'dust':
          p.y = initial ? Math.random() * h : h * (0.3 + Math.random() * 0.7)
          p.vx = (Math.random() - 0.5) * 0.12
          p.vy = -0.05 - Math.random() * 0.12
          p.r = 0.6 + Math.random() * 1.4
          break
        case 'ember':
          p.x = w * (0.3 + Math.random() * 0.4)
          p.y = initial ? Math.random() * h : h * (0.7 + Math.random() * 0.2)
          p.vx = (Math.random() - 0.5) * 0.4
          p.vy = -0.4 - Math.random() * 0.7
          p.r = 0.8 + Math.random() * 1.6
          p.max = 160 + Math.random() * 200
          break
        case 'firefly':
          p.y = initial ? Math.random() * h : h * Math.random()
          p.vx = (Math.random() - 0.5) * 0.2
          p.vy = (Math.random() - 0.5) * 0.2
          p.r = 1.2 + Math.random() * 2
          break
        case 'spark':
          p.x = w * (0.35 + Math.random() * 0.3)
          p.y = initial ? Math.random() * h : h * 0.72
          p.vx = (Math.random() - 0.5) * 2.2
          p.vy = -1 - Math.random() * 2.2
          p.r = 0.8 + Math.random() * 1.4
          p.max = 90 + Math.random() * 120
          break
      }
      return p
    }

    const tick = () => {
      if (!state.active) return
      const target = density
      while (parts.length < target) parts.push(spawn(parts.length < target * 0.8))
      ctx.clearRect(0, 0, w, h)
      const gust = state.gust
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i]
        p.life++
        // retire particles that belong to a previous scene a little faster
        if (p.kind !== sceneParticles[Math.round(state.scene)] && p.life > 60 && p.life < p.max - 60) p.life += 3
        p.phase += 0.02
        let vx = p.vx
        let vy = p.vy
        if (p.kind === 'petal' || p.kind === 'confetti') vx += Math.sin(p.phase) * 0.35
        if (p.kind === 'firefly') {
          vx += Math.cos(p.phase * 0.7) * 0.25
          vy += Math.sin(p.phase) * 0.25
        }
        if (p.kind === 'spark') p.vy += 0.025
        // transition gust lifts everything up and outward
        vy -= gust * 3.2
        vx += gust * (p.x > w / 2 ? 1.6 : -1.6)
        p.x += vx
        p.y += vy
        p.rot += p.vr + gust * 0.1

        const fadeIn = Math.min(1, p.life / 40)
        const fadeOut = Math.min(1, (p.max - p.life) / 60)
        const alpha = Math.max(0, Math.min(fadeIn, fadeOut))
        ctx.globalAlpha = alpha * (p.kind === 'dust' ? 0.5 : 0.85)
        ctx.fillStyle = p.color
        if (p.kind === 'petal') {
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rot)
          ctx.beginPath()
          ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        } else if (p.kind === 'confetti') {
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rot)
          ctx.fillRect(-p.r, -p.r * 0.4 * Math.abs(Math.cos(p.phase * 3)), p.r * 2, p.r * 0.8 * Math.abs(Math.cos(p.phase * 3)) + 0.4)
          ctx.restore()
        } else {
          const glow = p.kind === 'firefly' || p.kind === 'ember'
          if (glow) {
            ctx.globalAlpha = alpha * 0.18 * (0.6 + 0.4 * Math.sin(p.phase * 3))
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2)
            ctx.fill()
            ctx.globalAlpha = alpha * 0.9
          }
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
          ctx.fill()
        }
        if (p.life > p.max || p.y > h + 30 || p.y < -60 || p.x < -60 || p.x > w + 60) {
          parts[i] = spawn(false)
        }
      }
      ctx.globalAlpha = 1
    }
    gsap.ticker.add(tick)
    return () => {
      gsap.ticker.remove(tick)
      ro.disconnect()
    }
  }, [state, density])

  return <canvas ref={ref} className="journey__particles" aria-hidden="true" />
}
