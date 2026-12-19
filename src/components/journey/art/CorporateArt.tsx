import type { CSSProperties } from 'react'
import { Prop } from './shared'
import { ledFront, ledBack, LED_COLS, LED_ROWS } from './ledImages'

/** LED wall — HTML tiles so each can flip in true 3D. Shared by corporate and cultural scenes. */
export function LedWall() {
  const tiles = []
  for (let r = 0; r < LED_ROWS; r++) {
    for (let c = 0; c < LED_COLS; c++) {
      const pos: CSSProperties = {
        backgroundSize: `${LED_COLS * 100}% ${LED_ROWS * 100}%`,
        backgroundPosition: `${(c / (LED_COLS - 1)) * 100}% ${(r / (LED_ROWS - 1)) * 100}%`,
      }
      tiles.push(
        <div className="led-tile j-tile" key={`${r}-${c}`} data-r={r} data-c={c}>
          <div className="led-tile__inner j-tile-inner">
            <div className="led-face led-face--front" style={{ ...pos, backgroundImage: ledFront }} />
            <div className="led-face led-face--back" style={{ ...pos, backgroundImage: ledBack }} />
          </div>
        </div>,
      )
    }
  }
  return (
    <div className="led-wall j-led" style={{ left: `${(380 / 1600) * 100}%`, top: '18%', width: `${(840 / 1600) * 100}%`, height: '46%' }} aria-hidden="true">
      <div className="led-wall__glow j-led-glow" />
      <div className="led-wall__grid" style={{ gridTemplateColumns: `repeat(${LED_COLS}, 1fr)` }}>
        {tiles}
      </div>
      <div className="led-wall__sheen j-led-sheen" />
    </div>
  )
}

function MovingHead({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 3} y={118} width={6} height={14} fill="#2a2c31" />
      <path d={`M${x - 16} 132 h32 v6 h-32 z`} fill="#3a3d44" />
      <rect x={x - 12} y={138} width={24} height={26} rx={6} fill="url(#g-steel)" />
      <circle cx={x} cy={164} r={8} fill="#e9eefc" />
      <circle cx={x} cy={164} r={22} fill="url(#g-glow-cool)" />
    </g>
  )
}

function Truss({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  const n = Math.round((x2 - x1) / 26)
  return (
    <g stroke="#8b8f99" strokeWidth={1.4} fill="none">
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <line x1={x1} y1={y + 22} x2={x2} y2={y + 22} />
      {Array.from({ length: n }, (_, i) => (
        <path key={i} d={`M${x1 + i * 26} ${y} L${x1 + i * 26 + 13} ${y + 22} L${x1 + i * 26 + 26} ${y}`} strokeWidth={0.9} />
      ))}
    </g>
  )
}

/** Scene 3 — the corporate stage. */
export function CorporateArt() {
  return (
    <div className="scene-art scene-art--corporate">
      <Prop x={200} y={60} w={1200} h={150} className="j-c-truss">
        <line x1={420} y1={0} x2={420} y2={96} stroke="#5b5f68" strokeWidth={1.2} />
        <line x1={1180} y1={0} x2={1180} y2={96} stroke="#5b5f68" strokeWidth={1.2} />
        <Truss x1={260} x2={1340} y={96} />
        {[330, 480, 640, 800, 960, 1120, 1270].map((x) => (
          <MovingHead key={x} x={x} />
        ))}
      </Prop>

      <Prop x={230} y={250} w={120} h={400} className="j-c-side-l">
        <rect x={250} y={260} width={84} height={380} fill="url(#g-screen)" stroke="#5b5f68" strokeWidth={2} />
        <rect x={258} y={268} width={68} height={364} fill="#e9eefc" opacity={0.05} />
        <text x={292} y={460} textAnchor="middle" fontFamily="var(--font-serif)" fontSize={20} fill="#c5a05a" transform="rotate(-90 292 460)" letterSpacing={6}>
          SUMMIT 2027
        </text>
      </Prop>
      <Prop x={1250} y={250} w={120} h={400} className="j-c-side-r">
        <rect x={1266} y={260} width={84} height={380} fill="url(#g-screen)" stroke="#5b5f68" strokeWidth={2} />
        <rect x={1274} y={268} width={68} height={364} fill="#e9eefc" opacity={0.05} />
        <text x={1308} y={460} textAnchor="middle" fontFamily="var(--font-serif)" fontSize={20} fill="#c5a05a" transform="rotate(90 1308 460)" letterSpacing={6}>
          SUMMIT 2027
        </text>
      </Prop>

      <Prop x={1000} y={560} w={200} h={240} className="j-c-podium">
        <path d="M1050 600 q-4 -40 30 -52" stroke="#2a2c31" strokeWidth={3} fill="none" />
        <ellipse cx={1080} cy={547} rx={5} ry={8} fill="#2a2c31" />
        <path d="M1028 620 L1132 620 L1122 798 L1038 798 Z" fill="#1d1c22" />
        <path d="M1022 604 L1138 604 L1132 622 L1028 622 Z" fill="#2c2b33" />
        <rect x={1046} y={650} width={68} height={68} fill="none" stroke="#c5a05a" strokeWidth={1.2} />
        <circle cx={1080} cy={684} r={18} fill="none" stroke="#c5a05a" strokeWidth={1.2} />
        <path d="M1070 692 L1080 672 L1090 692 Z" fill="none" stroke="#e8d8b8" strokeWidth={1.2} />
      </Prop>

      <Prop x={470} y={690} w={480} h={110} className="j-c-table" clip>
        <g>
          <rect x={490} y={760} width={250} height={40} fill="#1d1c22" />
          <rect x={490} y={756} width={250} height={5} fill="#c5a05a" opacity={0.7} />
          {[530, 590, 650, 700].map((x, i) => (
            <g key={x}>
              <path d={`M${x - 9} 756 l4 -26 h10 l4 26 z`} fill="url(#g-brass)" />
              <circle cx={x} cy={724} r={i % 2 ? 9 : 11} fill="url(#g-brass)" />
            </g>
          ))}
        </g>
      </Prop>
    </div>
  )
}
