import { Ornament } from './ui/Ornament'
import { SplitTitle } from './ui/SplitTitle'
import { Vignette } from './ui/Vignette'

const pillars = [
  {
    title: 'Our philosophy',
    text: 'A celebration is a story your family will retell for years. We design every detail so the story feels like yours — personal, warm and unmistakably grand.',
  },
  {
    title: 'Commitment to quality',
    text: 'Trusted vendors, rehearsed timelines and on-ground supervision from the first ritual to the last guest’s goodbye.',
  },
  {
    title: 'Tradition, reimagined',
    text: 'Mandapams, kolams and brass lamps meet contemporary styling, lighting and production — rooted, never dated.',
  },
  {
    title: 'Planned around you',
    text: 'One dedicated planner, transparent budgets and a plan shaped by your customs, your guests and your vision.',
  },
]

const marquee = ['Weddings', 'Birthdays', 'Corporate Events', 'Cultural Festivals', 'Seemantham', 'Housewarmings', 'Anniversaries']

export function AboutSection() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="about__arch" aria-hidden="true" />
      <div className="container about__grid">
        <div className="about__intro">
          <p className="eyebrow" data-reveal>
            About Nama Ooru Events
          </p>
          <SplitTitle id="about-title" lines={['Where Every', 'Celebration Becomes', 'a *Story.*']} />
          <Ornament className="about__ornament" />
          <p className="lead" data-reveal>
            “Nama Ooru” means <em>our hometown</em> — the place where our traditions, our people and our happiest memories live. We
            carry that feeling into every event we plan, from intimate family ceremonies to grand weddings and large-scale productions.
          </p>
          <p className="about__text" data-reveal>
            We are a full-service event management team bringing together decorators, designers, technicians, caterers and
            coordinators under one roof, so you can be a guest at your own celebration.
          </p>
        </div>

        <div className="about__visual">
          <div className="about__frame" data-reveal-img>
            <div className="about__frame-inner" data-parallax="6">
              <Vignette kind="lamp" tone={0} />
            </div>
          </div>
          <figure className="about__quote" data-reveal>
            <blockquote>Our hometown’s warmth, in every celebration we create.</blockquote>
            <figcaption>— The Nama Ooru promise</figcaption>
          </figure>
        </div>
      </div>

      <div className="container">
        <ol className="about__pillars">
          {pillars.map((p, i) => (
            <li key={p.title} data-reveal>
              <span className="about__pillar-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i}>
              {m}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
