import type { ElementType } from 'react'
import { Accented } from '../journey/EventScene'

/** Multi-line title whose lines rise into view. Wrap a word in *asterisks* for the gold accent. */
export function SplitTitle({ lines, as: Tag = 'h2', className = 'section-title', id }: { lines: string[]; as?: ElementType; className?: string; id?: string }) {
  return (
    <Tag className={className} id={id} data-reveal-lines>
      {lines.map((l, i) => (
        <span className="reveal-line" key={i}>
          <span className="line-inner">
            <Accented text={l} />
          </span>
        </span>
      ))}
    </Tag>
  )
}
