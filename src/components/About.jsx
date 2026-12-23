import { FaCode, FaShieldHalved, FaTrophy } from 'react-icons/fa6'
import { aboutPillars, currently } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

const focusIcons = {
  code: FaCode,
  shield: FaShieldHalved,
  trophy: FaTrophy,
}

export default function About() {
  return (
    <section id="about" className="section section-raised">
      <div className="wrap">
        <SectionHead title="About" accent="me" />
        <div className="about-grid">
          <Reveal variant="left" className="about-statement">
            <ol className="about-pillars" aria-label="Core roles">
              {aboutPillars.map((pillar, i) => (
                <li key={pillar} className={i === 0 ? 'is-lead' : ''}>
                  <span className="pillar-idx" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <strong>{pillar}</strong>
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="about-body">
            <Reveal as="p" delay={60}>
              Building full-stack web applications and systems with Next.js, React, TypeScript,
              Node.js, PostgreSQL, and MongoDB. Grounded in competitive programming with{' '}
              <strong>400+ solved problems</strong> and onsite IUPC/IDPC placements, alongside an
              undergraduate thesis on <strong>LLM-based cybersecurity</strong> at Green University of
              Bangladesh.
            </Reveal>

            <ul className="now">
              {currently.map((c, i) => {
                const Icon = focusIcons[c.icon]
                return (
                  <Reveal as="li" key={c.label} variant="up" delay={120 + i * 60}>
                    <span className="now-tag">
                      {Icon && <Icon aria-hidden="true" />}
                      <b>{c.label}</b>
                    </span>
                    <span className="now-text">{c.text}</span>
                  </Reveal>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
