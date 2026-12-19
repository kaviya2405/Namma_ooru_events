import { Lamp, Garland, Flame, Rose, Leaf, Mandala, Strand, balloonColors } from '../journey/art/shared'

export type VignetteKind =
  | 'mandapam'
  | 'stage'
  | 'cake'
  | 'podium'
  | 'camera'
  | 'catering'
  | 'sound'
  | 'lamp'
  | 'cradle'
  | 'concert'
  | 'balloons'
  | 'pongal'
  | 'kolam'
  | 'doorway'
  | 'runway'

const tones = [
  ['#5e1f2e', '#2a0e16'],
  ['#3a2a24', '#171010'],
  ['#7a3a2a', '#2c120c'],
]

function Art({ kind }: { kind: VignetteKind }) {
  switch (kind) {
    case 'mandapam':
      return (
        <g>
          <path d="M110 260 L110 120 Q110 60 200 56 Q290 60 290 120 L290 260 Z" fill="url(#g-maroon)" />
          <Mandala cx={200} cy={160} r={56} opacity={0.6} />
          {[110, 290].map((x) => (
            <rect key={x} x={x - 9} y={70} width={18} height={190} fill="url(#g-brass)" />
          ))}
          <rect x={92} y={62} width={216} height={10} fill="url(#g-brass)" />
          <Garland x1={110} y1={74} x2={200} y2={74} sag={14} r={5} />
          <Garland x1={200} y1={74} x2={290} y2={74} sag={14} r={5} />
          <Strand x={145} y={74} len={70} r={4.5} />
          <Strand x={255} y={74} len={70} r={4.5} />
          <rect x={60} y={258} width={280} height={8} fill="url(#g-brass)" opacity={0.8} />
        </g>
      )
    case 'stage':
      return (
        <g>
          <rect x={60} y={60} width={280} height={180} fill="url(#g-maroon)" />
          {Array.from({ length: 8 }, (_, i) => (
            <Strand key={i} x={80 + i * 34} y={60} len={60 + Math.abs(3.5 - i) * 22} r={4.5} />
          ))}
          <Garland x1={60} y1={62} x2={340} y2={62} sag={4} r={6} />
          {[[120, 228], [150, 214], [250, 214], [280, 228], [200, 220]].map(([x, y], i) => (
            <Rose key={i} x={x} y={y} r={13} c={i % 2 ? '#e6a945' : '#9e2a3a'} />
          ))}
          <rect x={40} y={240} width={320} height={12} fill="url(#g-brass)" />
        </g>
      )
    case 'cake':
      return (
        <g>
          <circle cx={200} cy={130} r={90} fill="none" stroke="url(#g-brass)" strokeWidth={4} />
          <rect x={140} y={184} width={120} height={56} rx={4} fill="url(#g-ivory)" />
          <rect x={156} y={134} width={88} height={52} rx={4} fill="url(#g-blush)" />
          <rect x={170} y={94} width={60} height={42} rx={4} fill="url(#g-ivory)" />
          <path d="M140 190 q10 12 20 0 q10 14 20 0 q10 10 20 0 q10 14 20 0 q10 12 20 0 q10 10 20 0 L260 184 L140 184 Z" fill="#c5a05a" />
          <Rose x={182} y={94} r={9} />
          <rect x={206} y={70} width={4} height={24} fill="#e8d8b8" />
          <Flame x={208} y={70} s={0.5} />
          <path d="M120 250 h160 l-20 -10 h-120 z" fill="url(#g-brass)" />
          <Leaf x={120} y={170} len={26} angle={-120} />
          <Rose x={130} y={190} r={10} c="#e3b3a6" />
        </g>
      )
    case 'balloons':
      return (
        <g>
          {[[110, 140, 40, 0], [160, 100, 34, 1], [140, 190, 30, 5], [250, 110, 38, 2], [290, 170, 32, 3], [220, 170, 26, 6], [200, 70, 22, 4], [90, 210, 24, 1], [310, 230, 22, 0]].map(([x, y, r, c], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={`url(#g-balloon-${c % balloonColors.length})`} />
          ))}
        </g>
      )
    case 'podium':
      return (
        <g>
          <rect x={70} y={50} width={260} height={140} fill="url(#g-screen)" stroke="#5b5f68" />
          <circle cx={200} cy={104} r={20} fill="none" stroke="#c5a05a" strokeWidth={2} />
          <rect x={130} y={140} width={140} height={2} fill="#e8d8b8" />
          <rect x={150} y={150} width={100} height={1.5} fill="#9fb2d8" />
          <path d="M240 196 h56 l-6 70 h-44 z" fill="#1d1c22" />
          <rect x={236} y={188} width={64} height={10} fill="#2c2b33" />
          <circle cx={268} cy={226} r={10} fill="none" stroke="#c5a05a" />
          <circle cx={200} cy={40} r={40} fill="url(#g-glow-cool)" />
        </g>
      )
    case 'camera':
      return (
        <g>
          <rect x={110} y={110} width={180} height={110} rx={10} fill="#1d1a1c" stroke="#c5a05a" strokeWidth={1.5} />
          <rect x={140} y={92} width={56} height={22} rx={4} fill="#1d1a1c" stroke="#c5a05a" strokeWidth={1.5} />
          <circle cx={200} cy={165} r={42} fill="#0c0b0c" stroke="url(#g-brass)" strokeWidth={6} />
          <circle cx={200} cy={165} r={24} fill="#1f2436" />
          <circle cx={190} cy={156} r={7} fill="#fff" opacity={0.35} />
          <circle cx={268} cy={128} r={6} fill="#e6a945" />
          <circle cx={300} cy={70} r={40} fill="url(#g-glow)" />
        </g>
      )
    case 'catering':
      return (
        <g>
          <ellipse cx={200} cy={190} rx={150} ry={46} fill="#3f4a1f" />
          <path d="M60 190 Q200 120 340 190 Q200 250 60 190 Z" fill="url(#g-leaf)" />
          <line x1={70} y1={190} x2={330} y2={190} stroke="#9aa85e" strokeWidth={1.5} />
          {[[130, 180, '#f6efe2', 20], [190, 172, '#e6a945', 14], [240, 182, '#a65f45', 15], [280, 196, '#f6efe2', 12], [160, 204, '#c9692a', 11], [215, 206, '#e8d8b8', 12]].map(([x, y, c, r], i) => (
            <circle key={i} cx={+x} cy={+y} r={+r} fill={String(c)} />
          ))}
          <path d="M100 100 q10 -20 0 -40 M200 90 q10 -20 0 -40 M300 100 q10 -20 0 -40" stroke="#e8d8b8" strokeOpacity={0.35} fill="none" strokeWidth={2} />
          {[100, 300].map((x) => (
            <g key={x}>
              <path d={`M${x - 26} 120 q26 30 52 0 z`} fill="url(#g-brass)" />
            </g>
          ))}
        </g>
      )
    case 'sound':
      return (
        <g>
          {[100, 300].map((x) => (
            <g key={x}>
              <rect x={x - 34} y={90} width={68} height={170} fill="#121014" stroke="#3a3740" />
              {[120, 170, 222].map((y, i) => (
                <circle key={y} cx={x} cy={y} r={i === 2 ? 26 : 18} fill="#1f1c22" stroke="#4a4652" />
              ))}
            </g>
          ))}
          {[160, 200, 240].map((x, i) => (
            <g key={x}>
              <path d={`M${x} 40 L${x - 50 + i * 10} 260 L${x + 50 - i * 10} 260 Z`} fill="#f6dfb2" opacity={0.08} />
              <rect x={x - 8} y={30} width={16} height={14} rx={4} fill="url(#g-steel)" />
            </g>
          ))}
        </g>
      )
    case 'lamp':
      return (
        <g>
          <Mandala cx={200} cy={150} r={110} opacity={0.35} petals={16} />
          <Lamp x={200} base={268} h={220} s={1.2} />
        </g>
      )
    case 'pongal':
      return (
        <g>
          <g stroke="#6b4a2a" strokeWidth={7} strokeLinecap="round">
            <line x1={150} y1={262} x2={185} y2={70} />
            <line x1={250} y1={262} x2={215} y2={70} />
          </g>
          <Leaf x={185} y={70} len={44} angle={160} />
          <Leaf x={215} y={70} len={44} angle={-160} />
          <path d="M160 160 Q130 210 165 258 L235 258 Q270 210 240 160 Z" fill="url(#g-clay)" />
          <path d="M165 190 Q200 198 235 190" stroke="#e8d8b8" strokeWidth={3} fill="none" />
          <path d="M162 156 q8 -24 22 -10 q10 -18 22 -2 q12 -16 22 2 q14 0 14 16 q-40 8 -80 -6 z" fill="#f6efe2" />
          <Flame x={120} y={262} s={0.7} />
          <Flame x={280} y={262} s={0.7} />
        </g>
      )
    case 'kolam':
      return (
        <g>
          <Mandala cx={200} cy={150} r={115} stroke="#f6efe2" opacity={0.8} petals={12} />
          <Mandala cx={200} cy={150} r={50} stroke="#e6a945" petals={8} />
          {[[70, 60], [330, 60], [70, 240], [330, 240]].map(([x, y]) => (
            <g key={x + '' + y}>
              <path d={`M${x - 10} ${y} q10 -9 20 0`} fill="#c9692a" />
              <Flame x={x} y={y - 2} s={0.5} />
            </g>
          ))}
        </g>
      )
    case 'cradle':
      return (
        <g>
          <path d="M120 260 L150 60 M280 260 L250 60" stroke="url(#g-wood)" strokeWidth={8} />
          <line x1={140} y1={62} x2={260} y2={62} stroke="#6d4128" strokeWidth={8} />
          <line x1={175} y1={62} x2={168} y2={170} stroke="#c5a05a" />
          <line x1={225} y1={62} x2={232} y2={170} stroke="#c5a05a" />
          <path d="M150 172 Q200 232 250 172 Z" fill="url(#g-maroon)" stroke="#c5a05a" strokeWidth={2} />
          <Garland x1={145} y1={66} x2={255} y2={66} sag={14} r={5} />
          <Rose x={150} y={66} r={8} />
          <Rose x={250} y={66} r={8} />
        </g>
      )
    case 'doorway':
      return (
        <g>
          <ellipse cx={200} cy={160} rx={80} ry={110} fill="url(#g-glow)" />
          <path d="M120 270 L120 100 Q120 40 200 36 Q280 40 280 100 L280 270 L262 270 L262 104 Q262 58 200 54 Q138 58 138 104 L138 270 Z" fill="url(#g-wood)" />
          {Array.from({ length: 9 }, (_, i) => (i % 2 ? <Leaf key={i} x={140 + i * 15} y={58} len={30} /> : <circle key={i} cx={140 + i * 15} cy={64} r={5} fill="#e6a945" />))}
          <Mandala cx={200} cy={282} r={40} stroke="#f6efe2" opacity={0.7} petals={8} />
        </g>
      )
    case 'concert':
      return (
        <g>
          {[-1, 1].map((d) => (
            <g key={d}>
              {Array.from({ length: 5 }, (_, i) => (
                <line key={i} x1={200 + d * 50} y1={40} x2={200 + d * (i * 60 - 60)} y2={260} stroke={d < 0 ? '#f0c987' : '#e8a07c'} opacity={0.5} />
              ))}
            </g>
          ))}
          <rect x={40} y={30} width={320} height={10} fill="none" stroke="#9aa0aa" />
          {Array.from({ length: 6 }, (_, i) => (
            <circle key={i} cx={70 + i * 52} cy={46} r={14} fill="url(#g-glow)" />
          ))}
          <path d="M0 300 L0 250 Q20 226 40 250 Q60 222 80 248 L88 200 L96 248 Q120 224 140 250 Q160 228 180 250 Q200 222 220 250 L230 196 L238 250 Q260 224 280 250 Q300 228 320 250 Q340 226 360 250 Q380 230 400 250 L400 300 Z" fill="#0d0809" />
        </g>
      )
    case 'runway':
      return (
        <g>
          <path d="M170 60 L230 60 L330 290 L70 290 Z" fill="#1c1517" />
          <path d="M170 60 L230 60 L330 290 L70 290 Z" fill="none" stroke="#c5a05a" strokeOpacity={0.5} />
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i}>
              <circle cx={172 - i * 15} cy={70 + i * 32} r={2.5} fill="#ffe2b0" />
              <circle cx={228 + i * 15} cy={70 + i * 32} r={2.5} fill="#ffe2b0" />
            </g>
          ))}
          <path d="M200 70 L180 290 L220 290 Z" fill="#f6dfb2" opacity={0.08} />
          <circle cx={200} cy={40} r={60} fill="url(#g-glow)" />
        </g>
      )
  }
}

/** Illustrated placeholder artwork used until real photography is supplied. */
export function Vignette({ kind, tone = 0, label }: { kind: VignetteKind; tone?: number; label?: string }) {
  const [a, b] = tones[tone % tones.length]
  const gid = `vg-${tone}`
  return (
    <svg className="vignette" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <defs>
        <radialGradient id={gid} cx="0.5" cy="0.4" r="0.8">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </radialGradient>
      </defs>
      <rect x={-200} y={-200} width={800} height={700} fill={`url(#${gid})`} />
      <Art kind={kind} />
      <rect x={10} y={10} width={380} height={280} fill="none" stroke="#c5a05a" strokeOpacity={0.25} />
    </svg>
  )
}
