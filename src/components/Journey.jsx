import {
  FaGraduationCap,
  FaPeopleGroup,
  FaAward,
  FaMedal,
  FaLanguage,
  FaArrowUpRightFromSquare,
} from 'react-icons/fa6'
import { education, awards, experience, certifications, languages } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import Wheel from './Wheel.jsx'

function Route({ children }) {
  return (
    <div className="route">
      <span className="route-line" aria-hidden="true" />
      {children}
    </div>
  )
}

export default function Journey() {
  return (
    <section id="experience" className="section section-raised">
      <div className="wrap">
        <div className="journey-grid">
          <div className="journey-col">
            <SectionHead title="Leadership &" accent="credentials" />
            <Route>
              {experience.map((x) => (
                <Reveal key={x.role} variant="up" className="stop">
                  <Wheel size={26} className="stop-wheel" />
                  <div className="stop-card">
                    <FaPeopleGroup className="stop-icon" aria-hidden="true" />
                    <div className="stop-text">
                      <h3>{x.role}</h3>
                      <p className="stop-sub">{x.org}</p>
                      <p className="stop-meta">{x.meta}</p>
                      <ul>
                        {x.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}

              {certifications.map((c, i) => (
                <Reveal key={c.title} variant="up" delay={70 + i * 50} className="stop">
                  <Wheel size={26} className="stop-wheel" />
                  <div className="stop-card stop-card-cert">
                    <FaAward className="stop-icon" aria-hidden="true" />
                    <div className="stop-text">
                      <h3>{c.title}</h3>
                      <p className="stop-sub">{c.issuer}</p>
                      <p className="stop-meta">{c.meta}</p>
                      <div className="stop-actions">
                        <a
                          className="cp-link"
                          href={c.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View Credential <FaArrowUpRightFromSquare aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </Route>
          </div>

          <div id="education" className="journey-col">
            <SectionHead title="Academic &" accent="honors" />
            <Route>
              {awards.map((a, i) => (
                <Reveal key={a.title} variant="up" delay={i * 60} className="stop">
                  <Wheel size={26} className="stop-wheel" />
                  <div className="stop-card stop-card-award">
                    <FaMedal className="stop-icon" aria-hidden="true" />
                    <div className="stop-text">
                      <h3>{a.title}</h3>
                      <p className="stop-sub">{a.issuer}</p>
                      <p className="stop-meta">{a.meta}</p>
                      <div className="stop-actions">
                        <a
                          className="cp-link cp-link-gold"
                          href={a.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          View Certificate <FaArrowUpRightFromSquare aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                    <div className="stamp stamp-honor" aria-label="Dean's Award Fall 2023">
                      <small>Honor</small>
                      <b>Dean’s</b>
                    </div>
                  </div>
                </Reveal>
              ))}

              {education.map((e, i) => (
                <Reveal key={e.school} variant="up" delay={70 + i * 60} className="stop">
                  <Wheel size={26} className="stop-wheel" />
                  <div className="stop-card">
                    <FaGraduationCap className="stop-icon" aria-hidden="true" />
                    <div className="stop-text">
                      <h3>{e.school}</h3>
                      <p className="stop-sub">{e.degree}</p>
                      <p className="stop-meta">{e.meta}</p>
                      {e.thesis && <p className="stop-thesis">{e.thesis}</p>}
                    </div>
                    <div className="stamp" aria-label={`${e.stamp.label} ${e.stamp.value}`}>
                      <small>{e.stamp.label}</small>
                      <b>{e.stamp.value}</b>
                    </div>
                  </div>
                </Reveal>
              ))}

              <Reveal variant="up" delay={140} className="stop">
                <Wheel size={26} className="stop-wheel" />
                <div className="stop-card">
                  <FaLanguage className="stop-icon" aria-hidden="true" />
                  <div className="stop-text">
                    <h3>Languages</h3>
                    <ul className="lang-list">
                      {languages.map((l) => (
                        <li key={l.name}>
                          <strong>{l.name}</strong>
                          <span>{l.level}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </Route>
          </div>
        </div>
      </div>
    </section>
  )
}
