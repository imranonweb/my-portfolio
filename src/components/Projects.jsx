import { Link } from 'react-router-dom'
import { FaArrowRight, FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6'
import { projects } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import ProjectImage from './ProjectImage.jsx'

function FlagshipPlate({ p, index }) {
  const visibleStack = p.stack.slice(0, 5)
  const extraCount = p.stack.length - visibleStack.length
  const repos = p.repos?.length ? p.repos : [{ label: 'GitHub', url: p.github }]

  return (
    <Reveal variant="up" delay={index * 60}>
      <article className={`fplate tone-${p.tone}`}>
        <div className="fplate-copy">
          <div className="fplate-meta">
            <span className="fplate-num" aria-hidden="true">{p.index}</span>
            <span className="fplate-sep" aria-hidden="true">/</span>
            <span className="fplate-kind">{p.kind}</span>
          </div>

          <h3 className="fplate-title">
            <Link to={`/projects/${p.slug}`}>
              {p.name}
              <small className={/[ঀ-৿]/.test(p.native) ? 'lang-bn' : ''}>{p.native}</small>
            </Link>
          </h3>

          <p className="fplate-summary">{p.summary}</p>

          {p.metrics?.length > 0 && (
            <dl className="fplate-metrics" aria-label={`${p.name} key metrics`}>
              {p.metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <ul className="chips fplate-chips" aria-label="Technologies used">
            {visibleStack.map((s) => (
              <li key={s}>{s}</li>
            ))}
            {extraCount > 0 && <li className="chip-more">+{extraCount}</li>}
          </ul>

          <div className="fplate-actions">
            <Link className="btn btn-sun" to={`/projects/${p.slug}`}>
              Read Case Study <FaArrowRight aria-hidden="true" />
            </Link>
            <a
              className="btn btn-line"
              href={p.live}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.name} live demo`}
            >
              Live Demo <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
            <div className="fplate-repos">
              {repos.map((r) => (
                <a
                  key={r.label}
                  className="fplate-repo-link"
                  href={r.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.name} ${r.label} repository`}
                >
                  <FaGithub aria-hidden="true" />
                  <span>{repos.length > 1 ? r.label : 'Source'}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <Link
          to={`/projects/${p.slug}`}
          className="fplate-visual"
          aria-label={`Inspect ${p.name} case study`}
        >
          <div className="fplate-bar" aria-hidden="true">
            <span className="fplate-dots"><i /><i /><i /></span>
            <span className="fplate-url">{p.live.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
          </div>
          <div className="fplate-shot">
            <ProjectImage src={p.image} name={p.name} />
          </div>
        </Link>
      </article>
    </Reveal>
  )
}

function ArchiveRow({ p }) {
  return (
    <Reveal variant="up" className={`arch-row tone-${p.tone}`}>
      <div className="arch-main">
        <span className="fplate-num" aria-hidden="true">{p.index}</span>
        <div className="arch-text">
          <h3>
            <Link to={`/projects/${p.slug}`}>
              {p.name}
              <small className={/[ঀ-৿]/.test(p.native) ? 'lang-bn' : ''}>{p.native}</small>
            </Link>
          </h3>
          <p>{p.summary}</p>
        </div>
      </div>

      <div className="arch-meta">
        <span className="arch-highlight">{p.highlight}</span>
        <div className="arch-actions">
          <Link className="btn btn-line arch-btn" to={`/projects/${p.slug}`}>
            Case Study <FaArrowRight aria-hidden="true" />
          </Link>
          <a
            className="btn btn-line arch-btn"
            href={p.live}
            target="_blank"
            rel="noreferrer"
            aria-label={`${p.name} live demo`}
          >
            Live <FaArrowUpRightFromSquare aria-hidden="true" />
          </a>
          <a
            className="icon-btn arch-icon"
            href={p.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${p.name} GitHub repository`}
            title="GitHub repository"
          >
            <FaGithub aria-hidden="true" />
          </a>
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  const flagships = projects.filter((p) => p.flagship)
  const archive = projects.filter((p) => !p.flagship)

  return (
    <section id="projects" className="section section-raised">
      <div className="wrap">
        <div className="phead-row">
          <SectionHead
            title="Flagship"
            accent="projects"
            sub="Four primary builds across systems, full-stack, and applied ML — each live with source code and structured case studies."
          />
          <p className="phead-count" aria-label="Shipped project count">
            <span>{flagships.length} Flagship</span>
            <i>·</i>
            <span>{projects.length} Shipped</span>
          </p>
        </div>

        <div className="fplates">
          {flagships.map((p, i) => (
            <FlagshipPlate key={p.slug} p={p} index={i} />
          ))}
        </div>

        {archive.length > 0 && (
          <div className="arch-block">
            <h3 className="arch-label">Also shipped</h3>
            <div className="arch-list">
              {archive.map((p) => (
                <ArchiveRow key={p.slug} p={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
