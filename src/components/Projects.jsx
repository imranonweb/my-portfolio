import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6'
import { projects } from '../data.js'
import { useTilt } from '../hooks/motion.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import ProjectImage from './ProjectImage.jsx'

const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'ml', label: 'Applied ML' },
]

function Card({ p, index }) {
  const tilt = useTilt(4)
  const visibleStack = p.stack.slice(0, 3)
  const extraCount = p.stack.length - visibleStack.length
  const repos = p.repos?.length ? p.repos : [{ label: 'GitHub', url: p.github }]

  return (
    <Reveal variant="up" delay={index * 70} className="pcard-wrap">
      <article
        ref={tilt.ref}
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
        className={`pcard tone-${p.tone}`}
      >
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
          {p.highlight && <p className="pcard-tag">{p.highlight}</p>}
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
  const [filter, setFilter] = useState('all')
  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter)
  const counts = {
    all: projects.length,
    fullstack: projects.filter((p) => p.category === 'fullstack').length,
    ml: projects.filter((p) => p.category === 'ml').length,
  }

  return (
    <section id="projects" className="section section-raised">
      <div className="wrap wrap-bento">
        <div className="phead-row">
          <SectionHead
            title="Selected"
            accent="projects"
            sub="Shipped full-stack platforms & applied ML — each live with source code."
          />
          <div className="pfilter" role="group" aria-label="Filter projects by category">
            {FILTERS.map((f) => {
              const active = filter === f.key
              return (
                <button
                  key={f.key}
                  type="button"
                  className={`pfilter-btn ${active ? 'is-active' : ''}`}
                  aria-pressed={active}
                  onClick={() => setFilter(f.key)}
                >
                  <span>{f.label}</span>
                  <b>{counts[f.key]}</b>
                </button>
              )
            })}
          </div>
        </div>
        {visible.length > 1 && (
          <p className="pgrid-hint" aria-hidden="true">
            Swipe to explore &rarr;
          </p>
        )}
        <div
          className={`pgrid ${visible.length === 1 ? 'pgrid-single' : ''}`}
          style={{ '--cols': Math.min(visible.length, 4) }}
        >
          {visible.map((p, i) => (
            <Card key={p.slug} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
