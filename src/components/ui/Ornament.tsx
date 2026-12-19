/** Thin gold divider with a lotus bud — a subtle South Indian motif. */
export function Ornament({ className = '' }: { className?: string }) {
  return (
    <svg className={`ornament ${className}`} viewBox="0 0 240 24" aria-hidden="true">
      <line x1="0" y1="12" x2="96" y2="12" />
      <line x1="144" y1="12" x2="240" y2="12" />
      <path d="M120 2 C 128 9, 128 14, 120 22 C 112 14, 112 9, 120 2 Z" />
      <path d="M106 12 C 110 8, 114 9, 116 14 M134 12 C 130 8, 126 9, 124 14" />
      <circle cx="100" cy="12" r="1.6" />
      <circle cx="140" cy="12" r="1.6" />
    </svg>
  )
}
