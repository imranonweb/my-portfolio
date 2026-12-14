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
              Curious about <em>LLM Security &amp; ML</em>, grounded in algorithms.
            </p>
          </Reveal>

          <div className="about-body">
            <Reveal as="p" delay={60}>
              I&apos;m a CSE student at <strong>Green University of Bangladesh</strong> focused on
              full-stack web systems and practical software. Alongside competitive programming, I&apos;m
              an ML enthusiast working on an undergraduate thesis in{' '}
              <strong>LLM-based cybersecurity</strong>.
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
