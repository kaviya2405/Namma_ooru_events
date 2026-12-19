/**
 * Opening layer of the experience: the curtain that parts to reveal the mandapam,
 * plus the scroll cue. The hero headline itself is scene 1 of the cinematic journey.
 */
export function HeroSection() {
  return (
    <>
      <div className="curtain j-curtain" aria-hidden="true">
        <div className="curtain__panel curtain__panel--l j-curtain-l" />
        <div className="curtain__panel curtain__panel--r j-curtain-r" />
        <div className="curtain__mark j-curtain-mark">
          <svg viewBox="0 0 120 120" className="curtain__emblem">
            <circle cx="60" cy="60" r="56" pathLength={1} className="j-curtain-ring" />
            <circle cx="60" cy="60" r="46" pathLength={1} className="j-curtain-ring" />
            <path d="M60 22 C 70 42, 70 52, 60 62 C 50 52, 50 42, 60 22 Z" className="j-curtain-ring" pathLength={1} />
            <path d="M38 84 Q60 70 82 84" className="j-curtain-ring" pathLength={1} />
            <circle cx="60" cy="72" r="2.5" />
          </svg>
          <span className="curtain__word">Nama Ooru</span>
          <span className="curtain__sub">Events</span>
        </div>
      </div>
      <div className="scroll-cue j-scroll-cue" aria-hidden="true">
        <span>Scroll to begin the journey</span>
        <span className="scroll-cue__line" />
      </div>
    </>
  )
}
