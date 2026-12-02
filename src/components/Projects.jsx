import { Link } from 'react-router-dom'
import { FaArrowRight, FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6'
import { projects } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import ProjectImage from './ProjectImage.jsx'

function Card({ p, index }) {
  const visibleStack = p.stack.slice(0, 5)
  const extraCount = p.stack.length - visibleStack.length
  const repos = p.repos?.length ? p.repos : [{ label: 'GitHub', url: p.github }]

  return (
    <Reveal variant="up" delay={index * 70} className="pcard-wrap">
      <article className={`pcard tone-${p.tone}`}>
        <Link to={`/projects/${p.slug}`} className="pcard-shot" aria-label={`${p.name} case study`} tabIndex={-1}>
          <ProjectImage src={p.image} name={p.name} />
          <span className="pcard-kind">{p.kind}</span>
        </Link>
        <div className="pcard-body">
          <h3>
            {p.name}
            <small className={/[ঀ-৿]/.test(p.native) ? 'lang-bn' : ''}>{p.native}</small>
          </h3>
          <p className="pcard-summary">{p.summary}</p>
          {p.highlight && (
            <p className="pcard-highlight">
              <span>Highlight</span>
              {p.highlight}
            </p>
          )}
          <ul className="chips" aria-label="Technologies used">
            {visibleStack.map((s) => (
              <li key={s}>{s}</li>
            ))}
            {extraCount > 0 && <li className="chip-more">+{extraCount}</li>}
          </ul>
          <div className="pcard-actions">
            <Link className="btn btn-sun" to={`/projects/${p.slug}`}>
              Case Study <FaArrowRight aria-hidden="true" />
            </Link>
            <a
              className="btn btn-line pcard-link"
              href={p.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.name} live demo`}
            >
              Live <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
            {repos.length === 1 ? (
              <a
                className="icon-btn"
                href={repos[0].url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${p.name} GitHub repository`}
                title="GitHub repository"
              >
                <FaGithub aria-hidden="true" />
              </a>
            ) : (
              <div className="pcard-repos">
                {repos.map((r) => (
                  <a
                    key={r.label}
                    className="repo-pill"
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.name} ${r.label} GitHub repository`}
                    title={`${r.label} repository`}
                  >
                    <FaGithub aria-hidden="true" />
                    <span>{r.label}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section section-raised">
      <div className="wrap">
        <SectionHead
          title="Selected"
          accent="projects"
          sub="Full-stack web platforms and applied machine-learning work — each with a live deployment, public source code, and an engineering breakdown."
        />
        <div className="pgrid">
          {projects.map((p, i) => (
            <Card key={p.slug} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
