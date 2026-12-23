import { FaCode, FaShieldHalved, FaTrophy } from 'react-icons/fa6'
import { currently } from '../data.js'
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
            <p>
              <span>Software engineering</span> first.
              <br />
              Curious about LLM Security &amp; ML, grounded in algorithms.
            </p>
          </Reveal>

          <div className="about-body">
            <Reveal as="p" delay={60}>
              CSE student at <strong>Green University of Bangladesh</strong> (Dean&apos;s List, Fall
              2023) focused on production web systems, competitive programming, and an{' '}
              <strong>LLM cybersecurity</strong> thesis.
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
