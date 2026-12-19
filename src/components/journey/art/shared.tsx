import type { CSSProperties, ReactNode } from 'react'

/** Stage coordinate system: every scene is drawn in a 1600 × 1000 space. */
export const STAGE_W = 1600
export const STAGE_H = 1000

interface PropProps {
  x: number
  y: number
  w: number
  h: number
  className?: string
  children: ReactNode
  /** Clip children to the box (used for props that rise out of the stage floor). */
  clip?: boolean
  style?: CSSProperties
}

/**
 * A positioned, independently-composited piece of scenery. Drawing happens in global
 * stage coordinates; the SVG's viewBox crops to the prop's own box, so each prop is its
 * own small GPU layer that GSAP can transform cheaply.
 */
export function Prop({ x, y, w, h, className = '', children, clip, style }: PropProps) {
  return (
    <div
      className={`prop ${clip ? 'prop--clip' : ''} ${className}`}
      style={{
        left: `${(x / STAGE_W) * 100}%`,
        top: `${(y / STAGE_H) * 100}%`,
        width: `${(w / STAGE_W) * 100}%`,
        height: `${(h / STAGE_H) * 100}%`,
        ...style,
      }}
      aria-hidden="true"
    >
      <svg viewBox={`${x} ${y} ${w} ${h}`} preserveAspectRatio="none" overflow="visible">
        {children}
      </svg>
    </div>
  )
}

/** Gradients shared by every scene. Rendered once inside the stage. */
export function StageDefs() {
  return (
    <svg className="stage-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g-brass" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#6b4c25" />
          <stop offset="0.35" stopColor="#d9b874" />
          <stop offset="0.55" stopColor="#f1dca6" />
          <stop offset="0.75" stopColor="#b88d45" />
          <stop offset="1" stopColor="#5e421f" />
        </linearGradient>
        <linearGradient id="g-brass-v" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#efd9a3" />
          <stop offset="0.45" stopColor="#c5a05a" />
          <stop offset="1" stopColor="#6b4c25" />
        </linearGradient>
        <linearGradient id="g-maroon" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7a2a3d" />
          <stop offset="1" stopColor="#3a111e" />
        </linearGradient>
        <linearGradient id="g-maroon-h" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#3a111e" />
          <stop offset="0.5" stopColor="#6e2638" />
          <stop offset="1" stopColor="#3a111e" />
        </linearGradient>
        <radialGradient id="g-flame" cx="0.5" cy="0.7" r="0.6">
          <stop offset="0" stopColor="#fff8e2" />
          <stop offset="0.35" stopColor="#ffd98a" />
          <stop offset="0.75" stopColor="#e9963f" />
          <stop offset="1" stopColor="#c0602a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd99a" stopOpacity="0.75" />
          <stop offset="0.4" stopColor="#f0b866" stopOpacity="0.25" />
          <stop offset="1" stopColor="#f0b866" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-glow-soft" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe2b0" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffe2b0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-glow-cool" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#dfe8ff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#9fb2d8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-ivory" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#d9c7a4" />
          <stop offset="0.3" stopColor="#fbf6ec" />
          <stop offset="0.7" stopColor="#f3e8d3" />
          <stop offset="1" stopColor="#c8b38c" />
        </linearGradient>
        <linearGradient id="g-blush" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#b88579" />
          <stop offset="0.35" stopColor="#ecc9bd" />
          <stop offset="0.7" stopColor="#dfb2a5" />
          <stop offset="1" stopColor="#a8746a" />
        </linearGradient>
        <linearGradient id="g-wood" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#3b2216" />
          <stop offset="0.5" stopColor="#6d4128" />
          <stop offset="1" stopColor="#3b2216" />
        </linearGradient>
        <linearGradient id="g-clay" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#6e3424" />
          <stop offset="0.45" stopColor="#c27a55" />
          <stop offset="1" stopColor="#5a2a1d" />
        </linearGradient>
        <linearGradient id="g-screen" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2b3550" />
          <stop offset="1" stopColor="#141a29" />
        </linearGradient>
        <linearGradient id="g-leaf" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#7c8a42" />
          <stop offset="1" stopColor="#3f4a1f" />
        </linearGradient>
        <linearGradient id="g-steel" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5b5f68" />
          <stop offset="1" stopColor="#2a2c31" />
        </linearGradient>
        {balloonColors.map((c, i) => (
          <radialGradient key={i} id={`g-balloon-${i}`} cx="0.35" cy="0.3" r="0.75">
            <stop offset="0" stopColor="#fff7ec" stopOpacity="0.95" />
            <stop offset="0.18" stopColor={c[0]} />
            <stop offset="1" stopColor={c[1]} />
          </radialGradient>
        ))}
      </defs>
    </svg>
  )
}

/** Muted, premium balloon palette — champagne, blush, terracotta, sage, dusty blue, ivory, gold. */
export const balloonColors: [string, string][] = [
  ['#ead9b9', '#b99c6a'],
  ['#e3b3a6', '#a7675b'],
  ['#c98266', '#7d3d2a'],
  ['#b5bfa2', '#6c7a5a'],
  ['#a9b6c6', '#5f6f86'],
  ['#f6efe2', '#cdbb98'],
  ['#d8b773', '#8d6a30'],
]

export function Flame({ x, y, s = 1, glow = true }: { x: number; y: number; s?: number; glow?: boolean }) {
  return (
    <g className="flame-wrap">
      {glow && <circle cx={x} cy={y - 6 * s} r={46 * s} fill="url(#g-glow)" className="flame-glow" />}
      <path
        className="flame"
        d={`M${x} ${y} c${-7 * s} ${-3 * s} ${-9 * s} ${-12 * s} ${-4 * s} ${-20 * s} c${2 * s} ${-4 * s} ${3 * s} ${-8 * s} ${4 * s} ${-12 * s} c${1 * s} ${4 * s} ${2 * s} ${8 * s} ${4 * s} ${12 * s} c${5 * s} ${8 * s} ${3 * s} ${17 * s} ${-4 * s} ${20 * s} z`}
        fill="url(#g-flame)"
      />
    </g>
  )
}

/** Kuthuvilakku — traditional South Indian brass standing lamp. */
export function Lamp({ x, base, h, s = 1 }: { x: number; base: number; h: number; s?: number }) {
  const top = base - h
  const bowlY = top + 40 * s
  return (
    <g>
      <ellipse cx={x} cy={base} rx={46 * s} ry={9 * s} fill="#00000055" />
      <path
        d={`M${x - 42 * s} ${base} q${42 * s} ${-22 * s} ${84 * s} 0 z M${x - 30 * s} ${base - 9 * s} q${30 * s} ${-26 * s} ${60 * s} 0 z`}
        fill="url(#g-brass)"
      />
      <rect x={x - 5 * s} y={bowlY} width={10 * s} height={base - bowlY - 12 * s} fill="url(#g-brass)" />
      {[0.25, 0.48, 0.7].map((k) => (
        <ellipse key={k} cx={x} cy={bowlY + (base - bowlY) * k} rx={11 * s} ry={5 * s} fill="url(#g-brass)" />
      ))}
      <path
        d={`M${x - 38 * s} ${bowlY} q${38 * s} ${30 * s} ${76 * s} 0 z`}
        fill="url(#g-brass)"
        stroke="#5e421f"
        strokeWidth={0.6}
      />
      <ellipse cx={x} cy={bowlY} rx={38 * s} ry={5 * s} fill="#8a6531" />
      <path
        d={`M${x - 7 * s} ${bowlY - 2 * s} q${7 * s} ${-46 * s} ${7 * s} ${-58 * s} q${0} ${12 * s} ${7 * s} ${58 * s} z`}
        fill="url(#g-brass)"
      />
      <circle cx={x} cy={bowlY - 62 * s} r={5 * s} fill="#e9cf8f" />
      {[-30, -15, 15, 30].map((dx) => (
        <Flame key={dx} x={x + dx * s} y={bowlY - 3 * s} s={0.85 * s} glow={dx === -30 || dx === 30} />
      ))}
    </g>
  )
}

/** Points along a quadratic sag curve between two points. */
export function sagPoints(x1: number, y1: number, x2: number, y2: number, sag: number, n: number) {
  const pts: [number, number][] = []
  const cx = (x1 + x2) / 2
  const cy = (y1 + y2) / 2 + sag * 2
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2
    pts.push([x, y])
  }
  return pts
}

export const marigold = ['#d9852f', '#e6a945', '#c9692a']

/** Marigold & jasmine garland along a sag curve. */
export function Garland({
  x1,
  y1,
  x2,
  y2,
  sag,
  r = 9,
  jasmine = true,
}: {
  x1: number
  y1: number
  x2: number
  y2: number
  sag: number
  r?: number
  jasmine?: boolean
}) {
  const n = Math.max(6, Math.round(Math.hypot(x2 - x1, y2 - y1) / (r * 1.55)))
  const pts = sagPoints(x1, y1, x2, y2, sag, n)
  return (
    <g>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={r * (i % 3 === 1 ? 0.92 : 1)} fill={marigold[i % 3]} />
      ))}
      {jasmine &&
        pts.map(([x, y], i) =>
          i % 2 ? <circle key={`j${i}`} cx={x} cy={y + r * 1.05} r={r * 0.42} fill="#f6f0e2" /> : null,
        )}
    </g>
  )
}

/** Vertical hanging string of flowers. */
export function Strand({ x, y, len, r = 7 }: { x: number; y: number; len: number; r?: number }) {
  const n = Math.round(len / (r * 1.7))
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={y + len} stroke="#8a6531" strokeWidth={0.8} />
      {Array.from({ length: n }, (_, i) => {
        const cy = y + 6 + i * r * 1.7
        const jas = i % 3 === 2
        return <circle key={i} cx={x} cy={cy} r={jas ? r * 0.62 : r} fill={jas ? '#f6f0e2' : marigold[i % 2]} />
      })}
      <circle cx={x} cy={y + len + r * 1.4} r={r * 1.3} fill="#9e2a3a" />
      <circle cx={x - 2} cy={y + len + r} r={r * 0.5} fill="#c24a55" />
      <path d={`M${x} ${y + len + r * 2.6} l-3 10 l3 -2 l3 2 z`} fill="#c5a05a" />
    </g>
  )
}

/** Simple rose bloom built from layered petals. */
export function Rose({ x, y, r, c = '#9e2a3a' }: { x: number; y: number; r: number; c?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={c} />
      <circle cx={x - r * 0.15} cy={y - r * 0.1} r={r * 0.68} fill="#00000022" />
      <path
        d={`M${x - r * 0.55} ${y} a${r * 0.55} ${r * 0.55} 0 1 1 ${r * 0.9} ${r * 0.3}`}
        fill="none"
        stroke="#ffffff30"
        strokeWidth={r * 0.14}
      />
      <circle cx={x + r * 0.05} cy={y - r * 0.05} r={r * 0.22} fill="#00000033" />
    </g>
  )
}

/** Pointed leaf (mango / generic). */
export function Leaf({ x, y, len, angle = 0, fill = 'url(#g-leaf)' }: { x: number; y: number; len: number; angle?: number; fill?: string }) {
  return (
    <path
      transform={`rotate(${angle} ${x} ${y})`}
      d={`M${x} ${y} q${len * 0.32} ${len * 0.4} 0 ${len} q${-len * 0.32} ${-len * 0.6} 0 ${-len} z`}
      fill={fill}
    />
  )
}

/** A concentric kolam / mandala ornament in thin gold line. */
export function Mandala({ cx, cy, r, stroke = '#c5a05a', opacity = 1, petals = 16 }: { cx: number; cy: number; r: number; stroke?: string; opacity?: number; petals?: number }) {
  return (
    <g fill="none" stroke={stroke} opacity={opacity}>
      <circle cx={cx} cy={cy} r={r} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={r * 0.94} strokeWidth={0.6} strokeDasharray="2 6" />
      <circle cx={cx} cy={cy} r={r * 0.62} strokeWidth={1} />
      <circle cx={cx} cy={cy} r={r * 0.3} strokeWidth={1} />
      <circle cx={cx} cy={cy} r={r * 0.12} strokeWidth={1.2} />
      {Array.from({ length: petals }, (_, i) => {
        const a = (i / petals) * Math.PI * 2
        const a2 = ((i + 0.5) / petals) * Math.PI * 2
        const p = (k: number, ang: number) => `${cx + Math.cos(ang) * r * k} ${cy + Math.sin(ang) * r * k}`
        return (
          <g key={i}>
            <path d={`M${p(0.62, a - 0.16)} Q${p(0.98, a)} ${p(0.62, a + 0.16)}`} strokeWidth={1} />
            <path d={`M${p(0.3, a2 - 0.2)} Q${p(0.6, a2)} ${p(0.3, a2 + 0.2)}`} strokeWidth={0.9} />
            <circle cx={cx + Math.cos(a2) * r * 0.8} cy={cy + Math.sin(a2) * r * 0.8} r={2} fill={stroke} stroke="none" />
          </g>
        )
      })}
    </g>
  )
}
