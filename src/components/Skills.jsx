import { skills } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <SectionHead
          title="Technical"
          accent="skills"
          sub="Core stack across shipped apps, competitive programming, and thesis work."
        />
        <div className="plates">
          {skills.map((g, gi) => {
            const HighlightIcon = g.highlight?.icon
            return (
              <Reveal
                key={g.category}
                variant="up"
                delay={gi * 60}
                className={`plate-card tone-${g.tone}`}
              >
                <div className="plate-head">
                  <span className="plate-dot" aria-hidden="true" />
                  <h3>{g.category}</h3>
                </div>

                <ul className="skill-grid" aria-label={g.category}>
                  {g.tiles.map(({ name, icon: Icon, color }, i) => (
                    <li
                      key={name}
                      className="skill-tile"
                      style={{ '--c': color, '--i': i }}
                    >
                      <Icon className="skill-tile-ico" aria-hidden="true" />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>

                {g.tags?.length > 0 && (
                  <ul className="chips plate-tags" aria-label="Core competencies">
                    {g.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}

                {g.highlight && (
                  <div className="plate-highlight">
                    {HighlightIcon && <HighlightIcon aria-hidden="true" />}
                    <div>
                      <span>{g.highlight.label}</span>
                      <strong>{g.highlight.value}</strong>
                    </div>
                  </div>
                )}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
