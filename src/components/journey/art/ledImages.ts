/**
 * Artwork for the LED wall. The FRONT is the corporate keynote screen; the BACK is the
 * traditional backdrop revealed when the tiles flip during the corporate → cultural transition.
 * Both are generated SVGs so they stay razor-sharp at any screen size.
 */
const W = 840
const H = 460

const svgUrl = (svg: string) => `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`

function mandala(cx: number, cy: number, r: number, petals: number, stroke: string) {
  let s = `<g fill="none" stroke="${stroke}">`
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" stroke-width="2"/>`
  s += `<circle cx="${cx}" cy="${cy}" r="${r * 0.93}" stroke-width="0.8" stroke-dasharray="2 6"/>`
  s += `<circle cx="${cx}" cy="${cy}" r="${r * 0.64}" stroke-width="1.4"/>`
  s += `<circle cx="${cx}" cy="${cy}" r="${r * 0.34}" stroke-width="1.2"/>`
  s += `<circle cx="${cx}" cy="${cy}" r="${r * 0.12}" fill="${stroke}" fill-opacity="0.35" stroke-width="1.2"/>`
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2
    const a2 = ((i + 0.5) / petals) * Math.PI * 2
    const p = (k: number, ang: number) => `${(cx + Math.cos(ang) * r * k).toFixed(1)} ${(cy + Math.sin(ang) * r * k).toFixed(1)}`
    s += `<path d="M${p(0.64, a - 0.15)} Q${p(1.02, a)} ${p(0.64, a + 0.15)}" stroke-width="1.4" fill="${stroke}" fill-opacity="0.12"/>`
    s += `<path d="M${p(0.34, a2 - 0.22)} Q${p(0.66, a2)} ${p(0.34, a2 + 0.22)}" stroke-width="1.1"/>`
    s += `<circle cx="${(cx + Math.cos(a2) * r * 0.82).toFixed(1)}" cy="${(cy + Math.sin(a2) * r * 0.82).toFixed(1)}" r="2.6" fill="${stroke}" stroke="none"/>`
  }
  return s + '</g>'
}

export const ledFront = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
<defs>
<linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f1626"/><stop offset="0.55" stop-color="#1b2742"/><stop offset="1" stop-color="#2a1a2c"/></linearGradient>
<radialGradient id="b" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stop-color="#7f97c9" stop-opacity="0.45"/><stop offset="1" stop-color="#7f97c9" stop-opacity="0"/></radialGradient>
<linearGradient id="c" x1="0" x2="1"><stop offset="0" stop-color="#c5a05a" stop-opacity="0"/><stop offset="0.5" stop-color="#e8d8b8"/><stop offset="1" stop-color="#c5a05a" stop-opacity="0"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#a)"/>
<rect width="${W}" height="${H}" fill="url(#b)"/>
${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${300 + i * 9} C 220 ${220 + i * 14}, 520 ${380 - i * 6}, ${W} ${250 + i * 12}" stroke="#9fb2d8" stroke-opacity="${0.08 + i * 0.03}" fill="none" stroke-width="1"/>`).join('')}
<circle cx="${W / 2}" cy="128" r="34" fill="none" stroke="#c5a05a" stroke-width="2"/>
<path d="M${W / 2 - 16} 140 L${W / 2} 108 L${W / 2 + 16} 140 Z" fill="none" stroke="#e8d8b8" stroke-width="2"/>
<text x="${W / 2}" y="222" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="50" letter-spacing="3" fill="#f7f0e3">Annual Summit 2027</text>
<rect x="${W / 2 - 150}" y="244" width="300" height="1.5" fill="url(#c)"/>
<text x="${W / 2}" y="278" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="14" letter-spacing="7" fill="#c5d0ea">VISION · INNOVATION · EXCELLENCE</text>
</svg>`)

export const ledBack = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
<defs>
<radialGradient id="m" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stop-color="#7a2a3d"/><stop offset="1" stop-color="#3a111e"/></radialGradient>
<radialGradient id="g" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffd99a" stop-opacity="0.45"/><stop offset="1" stop-color="#ffd99a" stop-opacity="0"/></radialGradient>
<pattern id="p" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M14 2 L26 14 L14 26 L2 14 Z" fill="none" stroke="#c5a05a" stroke-opacity="0.18" stroke-width="1"/><circle cx="14" cy="14" r="1.6" fill="#c5a05a" fill-opacity="0.3"/></pattern>
</defs>
<rect width="${W}" height="${H}" fill="url(#m)"/>
<rect width="${W}" height="${H}" fill="url(#p)"/>
<rect x="14" y="14" width="${W - 28}" height="${H - 28}" fill="none" stroke="#c5a05a" stroke-width="2"/>
<rect x="24" y="24" width="${W - 48}" height="${H - 48}" fill="none" stroke="#c5a05a" stroke-width="0.8" stroke-dasharray="3 6"/>
${Array.from({ length: 29 }, (_, i) => `<path d="M${30 + i * 27.6} 24 q13.8 18 27.6 0" fill="#c5a05a" fill-opacity="0.55"/>`).join('')}
<ellipse cx="${W / 2}" cy="${H / 2}" rx="250" ry="200" fill="url(#g)"/>
${mandala(W / 2, H / 2, 150, 24, '#d9b874')}
${mandala(W / 2, H / 2, 70, 12, '#e8d8b8')}
${[90, W - 90].map((x) => mandala(x, H / 2, 46, 12, '#c5a05a')).join('')}
${[[60, 60], [W - 60, 60], [60, H - 60], [W - 60, H - 60]].map(([x, y]) => `<path d="M${x - 18} ${y} Q${x} ${y - 24} ${x + 18} ${y} Q${x} ${y + 24} ${x - 18} ${y} Z" fill="none" stroke="#c5a05a" stroke-width="1.2"/><circle cx="${x}" cy="${y}" r="3" fill="#c5a05a"/>`).join('')}
</svg>`)

export const LED_COLS = 8
export const LED_ROWS = 4
