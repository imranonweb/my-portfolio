import { Link } from 'react-router-dom'
import { FaArrowRight, FaArrowUpRightFromSquare, FaGithub } from 'react-icons/fa6'
import { projects } from '../data.js'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import ProjectImage from './ProjectImage.jsx'

function BentoCard({ p, index }) {
  const isLead = p.span === 'bento-7'
  const visibleStack = p.stack.slice(0, isLead ? 4 : 3)
  const extraCount = p.stack.length - visibleStack.length
  const repos = p.repos?.length ? p.repos : [{ label: 'GitHub', url: p.github }]

  return (
    <Reveal variant="up" delay={index * 55} className={`bento-cell ${p.span || 'bento-4'}`}>
      <article className={`bcard tone-${p.tone} ${isLead ? 'bcard-lead' : ''}`}>
        <Link
          to={`/projects/${p.slug}`}
          className="bcard-shot"
          aria-label={`${p.name} case study`}
          tabIndex={-1}
        >
          <ProjectImage src={p.image} name={p.name} />
          <div className="bcard-overlay" aria-hidden="true">
            <span className="bcard-num">{p.index}</span>
            <span className="bcard-kind">{p.kind}</span>
          </div>
        </Link>

        <div className="bcard-body">
          <div className="bcard-head">
            <h3>
              <Link to={`/projects/${p.slug}`}>
                {p.name}
                <small className={/[ঀ-৿]/.test(p.native) ? 'lang-bn' : ''}>{p.native}</small>
              </Link>
            </h3>
            <p className="bcard-summary">{p.summary}</p>
          </div>

          {isLead && p.metrics?.length > 0 ? (
            <dl className="bcard-metrics" aria-label={`${p.name} metrics`}>
              {p.metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            p.highlight && <p className="bcard-tag">{p.highlight}</p>
          )}

          <ul className="chips bcard-chips" aria-label="Technologies">
            {visibleStack.map((s) => (
              <li key={s}>{s}</li>
            ))}
            {extraCount > 0 && <li className="chip-more">+{extraCount}</li>}
          </ul>

          <div className="bcard-actions">
            <Link className="btn btn-sun" to={`/projects/${p.slug}`}>
              Case Study <FaArrowRight aria-hidden="true" />
            </Link>
            <a
              className="btn btn-line"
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
              <div className="bcard-repos">
                {repos.map((r) => (
                  <a
                    key={r.label}
                    className="bcard-repo-pill"
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${p.name} ${r.label} repository`}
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
      <div className="wrap wrap-bento">
        <div className="phead-row">
          <SectionHead
            title="Selected"
            accent="work"
            sub="Five shipped builds — live demos & source."
          />
          <p className="phead-count" aria-label="Shipped project count">
            <span>{projects.length} Shipped</span>
            <i>·</i>
            <span>Live + Open Source</span>
          </p>
        </div>

        <div className="bento-grid">
          {projects.map((p, i) => (
            <BentoCard key={p.slug} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
