import { Prop, Lamp, Leaf, marigold } from './shared'

function BananaTree({ x, flip }: { x: number; flip?: boolean }) {
  const d = flip ? -1 : 1
  return (
    <g>
      <path d={`M${x - 12} 810 Q${x - 6} 560 ${x + d * 4} 400 L${x + d * 16} 400 Q${x + 8} 560 ${x + 14} 810 Z`} fill="#5d6a2c" />
      <path d={`M${x - 4} 800 Q${x} 600 ${x + d * 8} 420`} stroke="#8d9a52" strokeWidth={3} fill="none" opacity={0.6} />
      {[
        [400, -70, 150],
        [410, 60, 160],
        [440, -120, 130],
        [455, 110, 135],
        [380, -20, 120],
      ].map(([y, ang, len], i) => (
        <path
          key={i}
          transform={`rotate(${d * ang} ${x + d * 8} ${y})`}
          d={`M${x + d * 8} ${y} q-26 ${-len * 0.45} 0 ${-len} q30 ${len * 0.5} 0 ${len} z`}
          fill="url(#g-leaf)"
          stroke="#2f3815"
          strokeWidth={0.6}
        />
      ))}
      {/* banana bunch */}
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${x + d * (16 + (i % 3) * 7)} ${468 + Math.floor(i / 3) * 14} q${d * 14} 4 ${d * 18} -10`} stroke="#c9a640" strokeWidth={6} strokeLinecap="round" fill="none" />
      ))}
    </g>
  )
}

function PongalPot() {
  return (
    <g>
      {/* sugarcane */}
      <g stroke="#6b4a2a" strokeWidth={10} strokeLinecap="round">
        <line x1={712} y1={798} x2={760} y2={560} />
        <line x1={888} y1={798} x2={840} y2={560} />
      </g>
      {[0.25, 0.5, 0.75].map((k) => (
        <g key={k} stroke="#3e2a18" strokeWidth={2}>
          <line x1={712 + 48 * k - 6} y1={798 - 238 * k} x2={712 + 48 * k + 6} y2={798 - 238 * k} />
          <line x1={888 - 48 * k - 6} y1={798 - 238 * k} x2={888 - 48 * k + 6} y2={798 - 238 * k} />
        </g>
      ))}
      <Leaf x={760} y={560} len={70} angle={160} />
      <Leaf x={760} y={560} len={60} angle={-150} />
      <Leaf x={840} y={560} len={70} angle={-160} />
      <Leaf x={840} y={560} len={60} angle={150} />
      {/* pot */}
      <ellipse cx={800} cy={796} rx={70} ry={8} fill="#00000055" />
      <path d="M742 700 Q712 750 752 792 L848 792 Q888 750 858 700 Z" fill="url(#g-clay)" />
      <path d="M752 700 Q800 690 848 700 L842 684 L758 684 Z" fill="url(#g-clay)" />
      <path d="M748 730 Q800 742 852 730" stroke="#e8d8b8" strokeWidth={3} fill="none" />
      {Array.from({ length: 7 }, (_, i) => (
        <circle key={i} cx={760 + i * 13.5} cy={746 + Math.sin(i) * 1.5} r={2.6} fill="#e8d8b8" />
      ))}
      <path d="M748 756 Q800 768 852 756" stroke="#c5a05a" strokeWidth={2} fill="none" />
      {/* turmeric plant tied at neck */}
      <path d="M770 690 q-24 -30 -14 -64 M778 690 q-6 -30 6 -58" stroke="#5d6a2c" strokeWidth={3} fill="none" />
      <Leaf x={756} y={626} len={34} angle={-160} />
      <Leaf x={784} y={632} len={30} angle={170} />
      {/* overflowing pongal */}
      <path className="boil" d="M756 686 q8 -26 22 -14 q10 -20 24 -4 q14 -18 24 0 q14 -6 18 18 q-4 14 -10 24 q-6 -12 -10 -14 q-40 6 -72 0 q-4 -6 4 -10 z" fill="#f6efe2" />
    </g>
  )
}

/** Scene 4 — Tamil cultural celebration. The LED wall's flipped tiles become the backdrop. */
export function CulturalArt() {
  const leafXs = Array.from({ length: 23 }, (_, i) => 400 + i * 36)
  return (
    <div className="scene-art scene-art--cultural">
      <Prop x={370} y={150} w={860} h={110} className="j-k-thoranam">
        <path d="M380 170 Q800 186 1220 170" stroke="#8a6531" strokeWidth={2} fill="none" />
        {leafXs.map((x, i) => {
          const y = 170 + Math.sin(((x - 380) / 840) * Math.PI) * 8
          return i % 2 ? (
            <Leaf key={x} x={x} y={y} len={64} fill={i % 4 === 1 ? 'url(#g-leaf)' : '#6f7c36'} />
          ) : (
            <g key={x}>
              <circle cx={x} cy={y + 10} r={10} fill={marigold[(i / 2) % 3]} />
              <circle cx={x} cy={y + 28} r={7} fill={marigold[(i / 2 + 1) % 3]} />
              <circle cx={x} cy={y + 41} r={4} fill="#f6f0e2" />
            </g>
          )
        })}
      </Prop>

      <Prop x={160} y={330} w={260} h={485} className="j-k-banana-l">
        <BananaTree x={290} />
      </Prop>
      <Prop x={1180} y={330} w={260} h={485} className="j-k-banana-r">
        <BananaTree x={1310} flip />
      </Prop>

      <Prop x={400} y={360} w={150} h={460} className="j-k-lamp-l">
        <Lamp x={475} base={812} h={420} s={1.3} />
      </Prop>
      <Prop x={1050} y={360} w={150} h={460} className="j-k-lamp-r">
        <Lamp x={1125} base={812} h={420} s={1.3} />
      </Prop>

      <Prop x={660} y={480} w={280} h={318} className="j-k-pongal" clip>
        <PongalPot />
      </Prop>

      <Prop x={240} y={800} w={1120} h={60} className="j-k-kolam">
        <g fill="none" stroke="#f6efe2" strokeWidth={1.3} opacity={0.85}>
          <ellipse className="j-draw" cx={800} cy={822} rx={260} ry={18} pathLength={1} />
          <ellipse className="j-draw" cx={800} cy={822} rx={190} ry={12} pathLength={1} />
          <path className="j-draw" pathLength={1} d={Array.from({ length: 24 }, (_, i) => {
            const a = (i / 24) * Math.PI * 2
            const x = 800 + Math.cos(a) * 225
            const y = 822 + Math.sin(a) * 15
            return `M${x - 8} ${y} q8 -6 16 0 q-8 6 -16 0`
          }).join(' ')} />
        </g>
        {Array.from({ length: 30 }, (_, i) => {
          const a = (i / 30) * Math.PI * 2
          return <circle key={i} cx={800 + Math.cos(a) * 290} cy={822 + Math.sin(a) * 20} r={2} fill="#e6a945" className="j-k-dot" />
        })}
      </Prop>
    </div>
  )
}
