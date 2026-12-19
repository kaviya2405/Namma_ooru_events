import { ArrowRight, ArrowDown } from 'lucide-react'
import type { SceneContent } from '../../content/scenes'

/** Renders "*word*" segments as gold italic accents. */
export function Accented({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g).filter(Boolean)
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('*') ? (
          <em key={i} className="accent">
            {p.slice(1, -1)}
          </em>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  )
}

interface Props {
  scene: SceneContent
  index: number
  total: number
  onCta: (scene: SceneContent) => void
}

/** The copy block for one chapter of the cinematic journey. */
export function EventScene({ scene, index, total, onCta }: Props) {
  const isHero = index === 0
  const Heading = isHero ? 'h1' : 'h2'
  return (
    <article className={`scene-copy j-copy ${isHero ? 'scene-copy--hero' : ''}`} data-scene={scene.id} aria-labelledby={`scene-${scene.id}-title`}>
      <p className="scene-copy__eyebrow j-copy-fade">
        <span className="scene-copy__num">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        {scene.eyebrow.split('·')[1]?.trim() ?? scene.eyebrow}
      </p>
      <Heading id={`scene-${scene.id}-title`} className="scene-copy__title">
        {scene.headline.map((line, i) => (
          <span className="reveal-line" key={i}>
            <span className="line-inner">
              <Accented text={line} />
            </span>
          </span>
        ))}
      </Heading>
      <p className="scene-copy__body j-copy-fade">{scene.body}</p>
      <ul className="scene-copy__tags j-copy-fade" aria-label={`${scene.label} we plan`}>
        {scene.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <div className="j-copy-fade">
        <button type="button" className={`btn ${isHero ? 'btn--gold' : 'btn--ghost'}`} onClick={() => onCta(scene)}>
          {scene.cta.label}
          {scene.cta.action === 'next' ? <ArrowDown aria-hidden /> : <ArrowRight aria-hidden />}
        </button>
      </div>
    </article>
  )
}
