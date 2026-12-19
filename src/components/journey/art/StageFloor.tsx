import { Prop } from './shared'

/**
 * The one stage that every celebration is built on — the visual thread that keeps the
 * whole journey connected. Its colours are driven by CSS variables tweened per scene.
 */
export function StageFloor() {
  return (
    <>
      <Prop x={0} y={760} w={1600} h={240} className="j-floor">
        <defs>
          <linearGradient id="g-floor" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--floor-a)' }} />
            <stop offset="1" style={{ stopColor: 'var(--floor-b)' }} />
          </linearGradient>
          <radialGradient id="g-floor-light" cx="0.5" cy="0" r="0.6">
            <stop offset="0" style={{ stopColor: 'var(--beam)' }} stopOpacity="0.4" />
            <stop offset="1" style={{ stopColor: 'var(--beam)' }} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x={-2400} y={800} width={6400} height={300} fill="url(#g-floor)" />
        <ellipse cx={800} cy={880} rx={760} ry={130} fill="url(#g-floor-light)" />
        {/* platform top */}
        <path d="M330 795 L1270 795 L1350 848 L250 848 Z" style={{ fill: 'var(--platform-top)' }} />
        <path d="M330 795 L1270 795" style={{ stroke: 'var(--trim)' }} strokeWidth={1.2} />
        {/* platform front */}
        <rect x={250} y={848} width={1100} height={46} style={{ fill: 'var(--platform-front)' }} />
        <rect x={250} y={848} width={1100} height={3} style={{ fill: 'var(--trim)' }} />
        <rect x={250} y={889} width={1100} height={1.2} style={{ fill: 'var(--trim)' }} opacity={0.6} />
        {Array.from({ length: 22 }, (_, i) => (
          <path
            key={i}
            d={`M${275 + i * 50} 870 l8 -8 l8 8 l-8 8 z`}
            fill="none"
            style={{ stroke: 'var(--trim)' }}
            strokeWidth={0.8}
            opacity={0.55}
          />
        ))}
        {/* steps */}
        <rect x={620} y={894} width={360} height={24} style={{ fill: 'var(--platform-front)' }} />
        <rect x={620} y={894} width={360} height={1.5} style={{ fill: 'var(--trim)' }} />
        <rect x={580} y={918} width={440} height={26} style={{ fill: 'var(--platform-front)' }} opacity={0.85} />
        <rect x={580} y={918} width={440} height={1.5} style={{ fill: 'var(--trim)' }} opacity={0.8} />
        {/* reflection */}
        <rect x={250} y={946} width={1100} height={40} fill="url(#g-floor-light)" opacity={0.5} />
      </Prop>
    </>
  )
}
