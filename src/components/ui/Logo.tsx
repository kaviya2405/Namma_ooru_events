/** Text logo — PLACEHOLDER until the client supplies a final logo file (drop it in /public/media/brand). */
export function Logo({ light = true }: { light?: boolean }) {
  return (
    <span className={`logo ${light ? 'logo--light' : 'logo--dark'}`}>
      <svg viewBox="0 0 40 40" className="logo__mark" aria-hidden="true">
        <circle cx="20" cy="20" r="18.5" />
        <circle cx="20" cy="20" r="14.5" strokeDasharray="1.5 3" />
        <path d="M20 8 C 25 15, 25 19, 20 24 C 15 19, 15 15, 20 8 Z" />
        <path d="M12 29 Q20 23.5 28 29" />
      </svg>
      <span className="logo__text">
        <span className="logo__name">Nama Ooru</span>
        <span className="logo__sub">Events</span>
      </span>
    </span>
  )
}
