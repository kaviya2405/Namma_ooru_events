import { Prop, Rose, Leaf, Flame, sagPoints } from './shared'

function Balloon({ x, y, r, c }: { x: number; y: number; r: number; c: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={`url(#g-balloon-${c})`} />
      <ellipse cx={x - r * 0.35} cy={y - r * 0.4} rx={r * 0.18} ry={r * 0.1} fill="#fff" opacity={0.5} transform={`rotate(-35 ${x - r * 0.35} ${y - r * 0.4})`} />
    </g>
  )
}

/** Organic balloon garland following a curve, dense like a real installation. */
function BalloonArch({ pts, seed }: { pts: [number, number][]; seed: number }) {
  const balls: { x: number; y: number; r: number; c: number }[] = []
  let s = seed
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280)
  pts.forEach(([x, y], i) => {
    const count = 3
    for (let k = 0; k < count; k++) {
      balls.push({ x: x + (rnd() - 0.5) * 70, y: y + (rnd() - 0.5) * 60, r: 14 + rnd() * 26, c: Math.floor(rnd() * 7) })
    }
    if (i % 4 === 0) balls.push({ x: x + (rnd() - 0.5) * 40, y: y + (rnd() - 0.5) * 40, r: 8 + rnd() * 6, c: 6 })
  })
  balls.sort((a, b) => b.r - a.r)
  return (
    <g>
      {balls.map((b, i) => (
        <Balloon key={i} {...b} />
      ))}
    </g>
  )
}

function Floater({ x, y, r, c, string = 200 }: { x: number; y: number; r: number; c: number; string?: number }) {
  return (
    <g>
      <path d={`M${x} ${y + r} q-14 ${string * 0.3} 6 ${string * 0.6} t-4 ${string * 0.4}`} stroke="#e8d8b8" strokeOpacity={0.6} fill="none" strokeWidth={1} />
      <path d={`M${x - 4} ${y + r + 4} l4 -6 l4 6 z`} fill="#8a6531" />
      <ellipse cx={x} cy={y} rx={r * 0.9} ry={r} fill={`url(#g-balloon-${c})`} />
    </g>
  )
}

const floaters = [
  { x: 470, y: 180, r: 30, c: 1 },
  { x: 1130, y: 160, r: 32, c: 0 },
  { x: 610, y: 120, r: 24, c: 4 },
  { x: 1000, y: 110, r: 26, c: 3 },
  { x: 380, y: 330, r: 22, c: 6 },
  { x: 1225, y: 300, r: 24, c: 2 },
]

/** Scene 2 — a luxury birthday on the same stage. */
export function BirthdayArt() {
  const archL = sagPoints(340, 800, 520, 220, -10, 11)
  const archR = sagPoints(1260, 800, 1080, 220, -10, 11)
  return (
    <div className="scene-art scene-art--birthday">
      <Prop x={0} y={30} w={1600} h={220} className="j-b-lights">
        {[[180, 70, 760, 40], [840, 40, 1420, 70], [360, 130, 1240, 130]].map(([x1, y1, x2, y2], j) => {
          const pts = sagPoints(x1, y1, x2, y2, j === 2 ? 40 : 30, 26)
          return (
            <g key={j}>
              <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#e8d8b8" strokeOpacity={0.35} strokeWidth={0.8} />
              {pts.map(([x, y], i) =>
                j === 2 ? (
                  <path key={i} d={`M${x - 11} ${y} L${x + 11} ${y} L${x} ${y + 26} Z`} fill={['#e8d8b8', '#c98266', '#e3b3a6', '#c5a05a'][i % 4]} opacity={0.9} />
                ) : (
                  <g key={i}>
                    <circle cx={x} cy={y + 4} r={9} fill="url(#g-glow)" opacity={0.6} />
                    <circle cx={x} cy={y + 4} r={2.6} fill="#fff2cf" className={i % 3 === 0 ? 'twinkle' : undefined} />
                  </g>
                ),
              )}
            </g>
          )
        })}
      </Prop>

      <Prop x={540} y={150} w={520} h={520} className="j-b-hoop">
        <circle cx={800} cy={410} r={230} fill="#e8d8b8" opacity={0.08} />
        <circle className="j-b-ring" cx={800} cy={410} r={230} fill="none" stroke="url(#g-brass)" strokeWidth={7} pathLength={1} />
        <circle cx={800} cy={410} r={214} fill="none" stroke="#c5a05a" strokeWidth={0.8} opacity={0.6} />
        <text x={800} y={330} textAnchor="middle" fontFamily="var(--font-serif)" fontStyle="italic" fontSize={56} fill="#f1dca6">
          Happy
        </text>
        <text x={800} y={382} textAnchor="middle" fontFamily="var(--font-sans)" fontSize={22} letterSpacing={12} fill="#e8d8b8">
          BIRTHDAY
        </text>
        {[[612, 520, 22], [636, 552, 18], [590, 490, 16], [660, 575, 14], [600, 545, 12], [988, 300, 20], [1004, 330, 16], [966, 270, 15], [1012, 270, 11]].map(([x, y, r], i) => (
          <Rose key={i} x={x} y={y} r={r} c={['#e3b3a6', '#f6efe2', '#c98266', '#9e2a3a'][i % 4]} />
        ))}
        <Leaf x={570} y={520} len={44} angle={-110} />
        <Leaf x={680} y={590} len={40} angle={-20} />
        <Leaf x={1020} y={290} len={40} angle={70} />
        <Leaf x={960} y={250} len={36} angle={170} />
      </Prop>

      <Prop x={250} y={180} w={330} h={640} className="j-b-balloons-l">
        <BalloonArch pts={archL} seed={7} />
      </Prop>
      <Prop x={1020} y={180} w={330} h={640} className="j-b-balloons-r">
        <BalloonArch pts={archR} seed={19} />
      </Prop>

      {floaters.map((f, i) => (
        <Prop key={i} x={f.x - 40} y={f.y - 40} w={80} h={f.r + 260} className="j-b-float">
          <g className={`bob bob--${i % 3}`}>
            <Floater {...f} />
          </g>
        </Prop>
      ))}

      <Prop x={640} y={400} w={320} h={398} className="j-b-cake" clip>
        <g>
          {/* stand */}
          <ellipse cx={800} cy={792} rx={110} ry={8} fill="#00000050" />
          <path d="M760 792 L775 742 L825 742 L840 792 Z" fill="url(#g-brass)" />
          <ellipse cx={800} cy={740} rx={120} ry={10} fill="url(#g-brass)" />
          {/* tiers */}
          <rect x={700} y={650} width={200} height={88} rx={6} fill="url(#g-ivory)" />
          <path d="M700 660 q12 18 25 0 q12 22 25 0 q12 16 25 0 q12 24 25 0 q12 18 25 0 q12 20 25 0 q12 16 25 0 q12 20 25 0 L900 650 L700 650 Z" fill="#c5a05a" opacity={0.9} />
          <rect x={700} y={714} width={200} height={3} fill="#c5a05a" />
          <rect x={724} y={566} width={152} height={86} rx={6} fill="url(#g-blush)" />
          <rect x={724} y={566} width={152} height={6} fill="#f6efe2" opacity={0.8} />
          {Array.from({ length: 8 }, (_, i) => (
            <circle key={i} cx={734 + i * 19} cy={636} r={3.2} fill="#f6efe2" />
          ))}
          <rect x={748} y={500} width={104} height={68} rx={6} fill="url(#g-ivory)" />
          <path d="M748 506 q8 14 17 0 q9 16 17 0 q9 12 18 0 q9 18 17 0 q9 14 18 0 q9 12 17 0 L852 500 L748 500 Z" fill="#c5a05a" opacity={0.9} />
          <Rose x={770} y={500} r={15} c="#9e2a3a" />
          <Rose x={792} y={494} r={12} c="#e3b3a6" />
          <Leaf x={758} y={498} len={22} angle={-100} />
          <Rose x={872} y={652} r={13} c="#c98266" />
          <Rose x={888} y={666} r={9} c="#f6efe2" />
          {/* candles */}
          {[812, 828, 844].map((x, i) => (
            <g key={x}>
              <rect x={x - 3} y={466 - i * 4} width={6} height={36 + i * 4} rx={2} fill={['#e8d8b8', '#e3b3a6', '#e8d8b8'][i]} />
              <Flame x={x} y={464 - i * 4} s={0.7} />
            </g>
          ))}
        </g>
      </Prop>

      <Prop x={380} y={640} w={840} h={158} className="j-b-gifts" clip>
        <g>
          {[[440, 712, 84, 84, '#581c2b'], [520, 742, 56, 54, '#e8d8b8'], [1080, 724, 74, 72, '#a65f45'], [1150, 748, 50, 48, '#581c2b']].map(([x, y, w, h, c], i) => (
            <g key={i}>
              <rect x={+x} y={+y} width={+w} height={+h} fill={String(c)} />
              <rect x={+x + +w / 2 - 4} y={+y} width={8} height={+h} fill="#c5a05a" />
              <rect x={+x} y={+y + +h / 2 - 4} width={+w} height={8} fill="#c5a05a" opacity={0.8} />
              <path d={`M${+x + +w / 2} ${+y} q-22 -26 -26 -4 z M${+x + +w / 2} ${+y} q22 -26 26 -4 z`} fill="#c5a05a" />
            </g>
          ))}
        </g>
      </Prop>
    </div>
  )
}
