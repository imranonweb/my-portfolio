import { currently } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'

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
              I&apos;m a Computer Science &amp; Engineering student at{' '}
              <strong>Green University of Bangladesh</strong> (Aug. 2023 – Present) who enjoys
              solving problems and building software that makes everyday tasks easier. Through
              personal projects and academic work, I focus on full-stack web engineering—clean
              multi-role interfaces, REST APIs, authentication flows, and SQL/NoSQL persistence.
            </Reveal>
            <Reveal as="p" delay={120}>
              As a <strong>machine learning enthusiast</strong>, I enjoy applying classical ML and
              explainability tools to real datasets, and my undergraduate thesis explores{' '}
              <strong>LLM-based cybersecurity</strong>. Competitive programming—with 400+ solved
              problems, 2 IUPCs, and 4th &amp; 7th placements in onsite IDPCs—trained me to break
              down unfamiliar problems and reason carefully about edge cases.
            </Reveal>

            <ul className="now">
              {currently.map((c, i) => (
                <Reveal as="li" key={c.label} variant="up" delay={160 + i * 60}>
                  <b>{c.label}</b>
                  <span>{c.text}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
