import { Prop, Flame, Leaf, Rose, marigold } from './shared'

export const lanterns = [
  { x: 360, chain: 150, s: 1 },
  { x: 470, chain: 250, s: 0.82 },
  { x: 1130, chain: 250, s: 0.82 },
  { x: 1240, chain: 150, s: 1 },
  { x: 560, chain: 90, s: 0.7 },
  { x: 1040, chain: 90, s: 0.7 },
]

function Lantern({ x, chain, s }: { x: number; chain: number; s: number }) {
  const y = chain
  return (
    <g>
      <line x1={x} y1={0} x2={x} y2={y} stroke="#8a6531" strokeWidth={1.4} strokeDasharray="4 3" />
      <circle cx={x} cy={y + 50 * s} r={90 * s} fill="url(#g-glow)" className="lantern-glow" />
      <path d={`M${x - 10 * s} ${y} h${20 * s} l${8 * s} ${14 * s} h${-36 * s} z`} fill="url(#g-brass)" />
      <path d={`M${x - 26 * s} ${y + 14 * s} Q${x - 34 * s} ${y + 50 * s} ${x - 18 * s} ${y + 82 * s} L${x + 18 * s} ${y + 82 * s} Q${x + 34 * s} ${y + 50 * s} ${x + 26 * s} ${y + 14 * s} Z`} fill="#3d1a10" stroke="url(#g-brass)" strokeWidth={3 * s} />
      {[-12, 0, 12].map((dx) => (
        <line key={dx} x1={x + dx * s} y1={y + 16 * s} x2={x + dx * s * 0.8} y2={y + 80 * s} stroke="#c5a05a" strokeWidth={1.5 * s} opacity={0.8} />
      ))}
      <ellipse cx={x} cy={y + 48 * s} rx={18 * s} ry={26 * s} fill="#ffcf85" opacity={0.55} />
      <Flame x={x} y={y + 60 * s} s={0.9 * s} glow={false} />
      <path d={`M${x - 18 * s} ${y + 82 * s} h${36 * s} l${-8 * s} ${12 * s} h${-20 * s} z`} fill="url(#g-brass)" />
      <path d={`M${x} ${y + 94 * s} l${-4 * s} ${16 * s} l${4 * s} ${-3 * s} l${4 * s} ${3 * s} z`} fill="#c5a05a" />
    </g>
  )
}

/** Scene 5 — an intimate family celebration at home. */
export function FamilyArt() {
  return (
    <div className="scene-art scene-art--family">
      <Prop x={260} y={0} w={1080} h={640} className="j-f-curtain">
        {Array.from({ length: 26 }, (_, i) => {
          const x = 280 + i * 41.6
          const len = 420 + ((i * 37) % 160)
          return (
            <g key={i}>
              <line x1={x} y1={0} x2={x} y2={len} stroke="#e8d8b8" strokeOpacity={0.18} strokeWidth={0.6} />
              {Array.from({ length: Math.floor(len / 46) }, (_, k) => (
                <circle key={k} cx={x} cy={20 + k * 46 + (i % 2) * 20} r={2.2} fill="#ffe4b0" className={(i + k) % 4 === 0 ? 'twinkle' : undefined} />
              ))}
            </g>
          )
        })}
      </Prop>

      <Prop x={540} y={150} w={520} h={655} className="j-f-door">
        <rect x={600} y={260} width={400} height={540} fill="#ffcf85" opacity={0.12} />
        <path d="M612 800 L612 300 Q612 210 800 200 Q988 210 988 300 L988 800" fill="#1d0f0b" opacity={0.55} />
        <ellipse cx={800} cy={520} rx={150} ry={230} fill="url(#g-glow)" opacity={0.6} />
        <path d="M570 800 L570 290 Q570 175 800 165 Q1030 175 1030 290 L1030 800 L1000 800 L1000 296 Q1000 200 800 192 Q600 200 600 296 L600 800 Z" fill="url(#g-wood)" />
        <path d="M585 800 L585 292 Q585 188 800 179 Q1015 188 1015 292 L1015 800" fill="none" stroke="#c5a05a" strokeWidth={1.2} opacity={0.8} />
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={585} cy={330 + i * 52} r={4} fill="#c5a05a" />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={1015} cy={330 + i * 52} r={4} fill="#c5a05a" />
        ))}
        {/* thoranam over the doorway */}
        {Array.from({ length: 13 }, (_, i) => {
          const x = 620 + i * 30
          return i % 2 ? (
            <Leaf key={i} x={x} y={208 + Math.sin((i / 12) * Math.PI) * -10 + 12} len={48} />
          ) : (
            <circle key={i} cx={x} cy={226 + Math.sin((i / 12) * Math.PI) * -10} r={8} fill={marigold[i % 3]} />
          )
        })}
      </Prop>

      <Prop x={660} y={420} w={280} h={385} className="j-f-cradle" clip>
        <g>
          <path d="M690 800 L720 440 M910 800 L880 440" stroke="url(#g-wood)" strokeWidth={10} />
          <line x1={712} y1={444} x2={888} y2={444} stroke="#6d4128" strokeWidth={10} />
          <line x1={760} y1={444} x2={748} y2={610} stroke="#c5a05a" strokeWidth={1.5} />
          <line x1={840} y1={444} x2={852} y2={610} stroke="#c5a05a" strokeWidth={1.5} />
          <path d="M728 612 Q800 700 872 612 Z" fill="url(#g-maroon)" stroke="#c5a05a" strokeWidth={2} />
          <path d="M732 618 Q800 690 868 618" fill="none" stroke="#e8d8b8" strokeWidth={1} strokeDasharray="2 4" />
          <path d="M720 446 Q800 520 880 446" fill="none" stroke="#f6f0e2" strokeWidth={5} strokeDasharray="0.1 9" strokeLinecap="round" />
          {[[720, 444], [880, 444], [800, 470]].map(([x, y], i) => (
            <Rose key={i} x={x} y={y} r={11} c={i === 2 ? '#e3b3a6' : '#9e2a3a'} />
          ))}
          {[[740, 785], [860, 785]].map(([x, y]) => (
            <g key={x}>
              <path d={`M${x - 16} ${y} q16 14 32 0 z`} fill="url(#g-clay)" />
              <Flame x={x} y={y - 2} s={0.6} />
            </g>
          ))}
        </g>
      </Prop>

      <Prop x={250} y={760} w={1100} h={48} className="j-f-diyas">
        {Array.from({ length: 18 }, (_, i) => {
          const x = 345 + i * 53
          if (x > 620 && x < 980) return null
          return (
            <g key={i}>
              <path d={`M${x - 12} 796 q12 10 24 0 z`} fill="url(#g-clay)" />
              <Flame x={x} y={794} s={0.55} />
            </g>
          )
        })}
      </Prop>

      {lanterns.map((l, i) => (
        <Prop key={i} x={l.x - 60} y={0} w={120} h={l.chain + 140} className="j-f-lantern">
          <g className={`sway sway--${i % 3}`} style={{ transformOrigin: `${l.x}px 0px` }}>
            <Lantern {...l} />
          </g>
        </Prop>
      ))}
    </div>
  )
}
