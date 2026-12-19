import { Prop, Garland, Strand, Lamp, Rose, Mandala, Leaf } from './shared'

const strandXs = [515, 590, 665, 740, 860, 935, 1010, 1085]
const strandLens = [330, 270, 205, 150, 150, 205, 270, 330]

function Pillar({ x, top, base, w }: { x: number; top: number; base: number; w: number }) {
  const h = base - top
  return (
    <g>
      <rect x={x - w * 0.75} y={base - 34} width={w * 1.5} height={34} fill="url(#g-brass)" />
      <rect x={x - w * 0.62} y={base - 50} width={w * 1.24} height={18} fill="url(#g-brass)" />
      <rect x={x - w / 2} y={top + 40} width={w} height={h - 88} fill="url(#g-brass)" />
      {[0.18, 0.4, 0.62, 0.82].map((k) => (
        <g key={k}>
          <rect x={x - w * 0.6} y={top + h * k} width={w * 1.2} height={9} fill="url(#g-brass)" />
          <rect x={x - w * 0.6} y={top + h * k + 9} width={w * 1.2} height={2} fill="#5e421f" />
        </g>
      ))}
      {/* jasmine wrap */}
      {Array.from({ length: 22 }, (_, i) => {
        const yy = top + 60 + i * ((h - 120) / 22)
        const xx = x + Math.sin(i * 0.9) * w * 0.45
        return <circle key={i} cx={xx} cy={yy} r={3.2} fill="#f6f0e2" opacity={0.95} />
      })}
      <path d={`M${x - w * 0.8} ${top + 42} L${x + w * 0.8} ${top + 42} L${x + w * 0.55} ${top} L${x - w * 0.55} ${top} Z`} fill="url(#g-brass)" />
      <rect x={x - w * 0.9} y={top - 10} width={w * 1.8} height={12} fill="url(#g-brass)" />
    </g>
  )
}

function Seat({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 52} 790 L${x - 52} 690 Q${x - 52} 610 ${x} 600 Q${x + 52} 610 ${x + 52} 690 L${x + 52} 790 Z`} fill="url(#g-brass)" />
      <path d={`M${x - 42} 770 L${x - 42} 694 Q${x - 42} 624 ${x} 616 Q${x + 42} 624 ${x + 42} 694 L${x + 42} 770 Z`} fill="url(#g-maroon)" />
      <path d={`M${x - 30} 700 Q${x} 660 ${x + 30} 700`} stroke="#c5a05a" strokeWidth={1} fill="none" opacity={0.7} />
      <circle cx={x} cy={604} r={7} fill="#e9cf8f" />
      <rect x={x - 60} y={745} width={120} height={22} rx={4} fill="url(#g-maroon-h)" stroke="#c5a05a" strokeWidth={1} />
      <rect x={x - 58} y={767} width={8} height={28} fill="url(#g-brass)" />
      <rect x={x + 50} y={767} width={8} height={28} fill="url(#g-brass)" />
    </g>
  )
}

function Urn({ x }: { x: number }) {
  return (
    <g>
      <path d={`M${x - 26} 798 q-10 -38 6 -58 h40 q16 20 6 58 z`} fill="url(#g-brass)" />
      <ellipse cx={x} cy={740} rx={24} ry={5} fill="#8a6531" />
      {[[-34, 715, 14], [-14, 698, 16], [10, 694, 17], [30, 712, 14], [-22, 726, 12], [22, 728, 12], [0, 716, 13]].map(([dx, yy, r], i) => (
        <Rose key={i} x={x + dx} y={yy} r={r} c={i % 3 === 0 ? '#9e2a3a' : i % 3 === 1 ? '#b8434f' : '#e6a945'} />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={x - 40 + i * 7.2} cy={690 + Math.abs(i - 5.5) * 4.5} r={3} fill="#f6f0e2" />
      ))}
      <Leaf x={x - 40} y={724} len={26} angle={60} />
      <Leaf x={x + 40} y={724} len={26} angle={-60} />
    </g>
  )
}

/** Scene 1 — the grand mandapam. */
export function WeddingArt() {
  return (
    <div className="scene-art scene-art--wedding">
      <Prop x={360} y={110} w={880} h={700} className="j-w-backdrop">
        <ellipse cx={800} cy={520} rx={420} ry={330} fill="url(#g-glow)" opacity={0.65} />
        <path d="M430 800 L430 330 Q430 150 800 140 Q1170 150 1170 330 L1170 800 Z" fill="url(#g-maroon)" opacity={0.92} />
        <path d="M455 800 L455 335 Q455 175 800 166 Q1145 175 1145 335 L1145 800" fill="none" stroke="#c5a05a" strokeWidth={1.4} opacity={0.75} />
        <path d="M470 800 L470 340 Q470 190 800 182 Q1130 190 1130 340 L1130 800" fill="none" stroke="#c5a05a" strokeWidth={0.6} strokeDasharray="2 7" opacity={0.7} />
        {Array.from({ length: 13 }, (_, i) => (
          <line key={i} x1={500 + i * 50} y1={300} x2={500 + i * 50} y2={800} stroke="#000" strokeOpacity={0.12} strokeWidth={14} />
        ))}
        <Mandala cx={800} cy={470} r={170} opacity={0.55} petals={20} />
        <circle cx={800} cy={470} r={140} fill="url(#g-glow-soft)" />
      </Prop>

      <Prop x={600} y={580} w={400} h={225} className="j-w-seats" clip>
        <Seat x={735} />
        <Seat x={865} />
        <path d="M640 800 Q800 770 960 800" fill="none" stroke="#f6f0e2" strokeWidth={5} strokeDasharray="0.1 9" strokeLinecap="round" />
      </Prop>

      <Prop x={570} y={300} w={460} h={505} className="j-w-pillars-back">
        <Pillar x={612} top={330} base={800} w={30} />
        <Pillar x={988} top={330} base={800} w={30} />
      </Prop>

      <Prop x={540} y={630} w={520} h={175} className="j-w-urns" clip>
        <Urn x={590} />
        <Urn x={1010} />
      </Prop>

      <Prop x={420} y={235} w={140} h={575} className="j-w-pillar-l">
        <Pillar x={490} top={270} base={808} w={46} />
      </Prop>
      <Prop x={1040} y={235} w={140} h={575} className="j-w-pillar-r">
        <Pillar x={1110} top={270} base={808} w={46} />
      </Prop>

      <Prop x={380} y={40} w={840} h={270} className="j-w-roof">
        <path d="M400 268 L1200 268 L1200 248 L400 248 Z" fill="url(#g-brass)" />
        <path d="M420 248 Q800 150 1180 248 Z" fill="url(#g-maroon)" />
        <path d="M420 248 Q800 150 1180 248" fill="none" stroke="#c5a05a" strokeWidth={2} />
        <path d="M470 236 Q800 168 1130 236" fill="none" stroke="#c5a05a" strokeWidth={0.8} strokeDasharray="3 6" />
        {Array.from({ length: 27 }, (_, i) => (
          <path key={i} d={`M${404 + i * 29.6} 268 q14.8 22 29.6 0`} fill="url(#g-brass)" opacity={0.95} />
        ))}
        {[[600, 0.75], [800, 1], [1000, 0.75]].map(([x, s]) => (
          <g key={x}>
            <path d={`M${x - 20 * s} ${222 - 10 * (1 - s) * 6} q${20 * s} ${-44 * s} ${40 * s} 0 z`} fill="url(#g-brass)" transform={`translate(0 ${x === 800 ? -14 : 8})`} />
            <ellipse cx={x} cy={x === 800 ? 152 : 178} rx={14 * s} ry={18 * s} fill="url(#g-brass)" />
            <path d={`M${x} ${x === 800 ? 92 : 132} l${6 * s} ${44 * s} h${-12 * s} z`} fill="url(#g-brass)" />
          </g>
        ))}
        <Garland x1={420} y1={250} x2={1180} y2={250} sag={10} r={7} />
      </Prop>

      <Prop x={440} y={250} w={720} h={140} className="j-w-swags">
        <Garland x1={490} y1={276} x2={690} y2={276} sag={40} r={8.5} />
        <Garland x1={690} y1={276} x2={910} y2={276} sag={46} r={8.5} />
        <Garland x1={910} y1={276} x2={1110} y2={276} sag={40} r={8.5} />
        {[490, 690, 910, 1110].map((x) => (
          <Rose key={x} x={x} y={280} r={13} />
        ))}
      </Prop>

      {strandXs.map((x, i) => (
        <Prop key={x} x={x - 14} y={270} w={28} h={strandLens[i] + 40} className="j-w-strand">
          <Strand x={x} y={276} len={strandLens[i]} r={6.5} />
        </Prop>
      ))}

      <Prop x={250} y={470} w={140} h={360} className="j-w-lamp-l">
        <Lamp x={320} base={820} h={330} s={1.05} />
      </Prop>
      <Prop x={1210} y={470} w={140} h={360} className="j-w-lamp-r">
        <Lamp x={1280} base={820} h={330} s={1.05} />
      </Prop>
    </div>
  )
}
