import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  FaArrowLeft,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaGithub,
  FaExpand,
  FaCompress,
  FaCopy,
  FaCheck,
} from 'react-icons/fa6'
import { profile, projects } from '../data.js'
import Reveal from '../components/Reveal.jsx'
import Garland from '../components/Garland.jsx'
import ProjectImage from '../components/ProjectImage.jsx'

const CHAPTERS = [
  { id: 'problem', num: '01', label: 'Problem' },
  { id: 'constraints', num: '02', label: 'Constraints' },
  { id: 'architecture', num: '03', label: 'Architecture' },
  { id: 'result', num: '04', label: 'Result' },
]

export default function ProjectDetail() {
  const { slug } = useParams()
  const [expanded, setExpanded] = useState(false)
  const [copied, setCopied] = useState(false)
  const [activeChapter, setActiveChapter] = useState('problem')

  useEffect(() => {
    setExpanded(false)
    setActiveChapter('problem')
  }, [slug])

  useEffect(() => {
    const els = CHAPTERS.map((c) => document.getElementById(`cs-${c.id}`)).filter(Boolean)
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveChapter(e.target.id.replace('cs-', ''))
        })
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [slug])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const index = projects.findIndex((x) => x.slug === slug)
  const p = projects[index]

  if (!p) {
    return (
      <section className="section detail">
        <div className="wrap not-found">
          <h1>Project not found</h1>
          <Link className="btn btn-sun" to="/#projects">
            <FaArrowLeft aria-hidden="true" /> Back to projects
          </Link>
        </div>
      </section>
    )
  }

  const next = projects[(index + 1) % projects.length]
  const repos = p.repos?.length ? p.repos : [{ label: 'GitHub', url: p.github }]
  const totalStr = String(projects.length).padStart(2, '0')

  return (
    <article className={`detail tone-${p.tone}`}>
      <div className="wrap">
        <div className="d-top-bar">
          <Link className="back" to="/#projects">
            <FaArrowLeft aria-hidden="true" /> All projects
          </Link>
          <span className="d-counter" aria-label={`Case study ${p.index} of ${totalStr}`}>
            {p.index} / {totalStr}
          </span>
        </div>

        <header className="d-head">
          <h1>
            {p.name}
            <small className={/[ঀ-৿]/.test(p.native) ? 'lang-bn' : ''}>{p.native}</small>
          </h1>
          <p className="d-summary">
            <span className="d-kind">{p.kind}</span>
            <span>{p.summary}</span>
          </p>
          <div className="d-actions">
            <a className="btn btn-sun" href={p.live} target="_blank" rel="noreferrer">
              <FaArrowUpRightFromSquare aria-hidden="true" /> Live Demo
            </a>
            {repos.map((r) => (
              <a key={r.label} className="btn btn-line" href={r.url} target="_blank" rel="noreferrer">
                <FaGithub aria-hidden="true" /> {repos.length > 1 ? `${r.label} Repo` : 'Source Code'}
              </a>
            ))}
          </div>
          {p.metrics?.length > 0 && (
            <dl className="d-metrics" aria-label="Project key metrics">
              {p.metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>

        <Reveal variant="scale" className={`browser ${expanded ? 'is-expanded' : ''}`}>
          <div className="browser-bar">
            <div className="browser-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <a
              className="browser-url"
              href={p.live}
              target="_blank"
              rel="noreferrer"
              title="Open live project"
            >
              <span>{p.live.replace(/^https?:\/\//, '')}</span>
              <FaArrowUpRightFromSquare aria-hidden="true" />
            </a>
            <button
              type="button"
              className="browser-toggle"
              onClick={() => setExpanded(!expanded)}
              aria-label={expanded ? 'Fit image to frame' : 'Show full image dimensions'}
              title={expanded ? 'Fit image to viewport' : 'Expand full height'}
            >
              {expanded ? <FaCompress aria-hidden="true" /> : <FaExpand aria-hidden="true" />}
              <span>{expanded ? 'Fit view' : 'Dynamic view'}</span>
            </button>
          </div>
          <div className="browser-stage">
            <ProjectImage src={p.image} name={p.name} eager className="case-study-img" />
          </div>
        </Reveal>

        <nav className="cs-rail" aria-label="Case study sections">
          {CHAPTERS.map((c) => (
            <a
              key={c.id}
              href={`#cs-${c.id}`}
              className={`cs-rail-step ${activeChapter === c.id ? 'is-active' : ''}`}
            >
              <b>{c.num}</b>
              <span>{c.label}</span>
            </a>
          ))}
        </nav>

        <div className="cs-ledger">
          <Reveal as="section" id="cs-problem" variant="up" className="cs-chunk">
            <div className="cs-chunk-head">
              <span className="cs-num">01</span>
              <h2>Problem</h2>
            </div>
            <div className="cs-chunk-body">
              <p className="cs-lead">{p.problem}</p>
              <p>{p.description}</p>
            </div>
          </Reveal>

          <Reveal as="section" id="cs-constraints" variant="up" delay={50} className="cs-chunk">
            <div className="cs-chunk-head">
              <span className="cs-num">02</span>
              <h2>Constraints &amp; Trade-offs</h2>
            </div>
            <div className="cs-chunk-body">
              <ul className="d-list">
                {(p.constraints ?? p.challenges).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal as="section" id="cs-architecture" variant="up" delay={80} className="cs-chunk">
            <div className="cs-chunk-head">
              <span className="cs-num">03</span>
              <h2>Architecture &amp; Stack</h2>
            </div>
            <div className="cs-chunk-body">
              <ul className="d-list">
                {(p.architecture ?? [p.built]).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul className="chips big cs-stack" aria-label="Technologies used">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal as="section" id="cs-result" variant="up" delay={110} className="cs-chunk">
            <div className="cs-chunk-head">
              <span className="cs-num">04</span>
              <h2>Result &amp; Roadmap</h2>
            </div>
            <div className="cs-chunk-body">
              <ul className="d-list">
                {(p.outcomes ?? [p.built]).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {p.future?.length > 0 && (
                <div className="cs-next-steps">
                  <h3>Next iterations</h3>
                  <ul className="d-list">
                    {p.future.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal as="section" variant="up" className="d-dock" aria-label="Project actions">
          <div className="d-dock-copy">
            <h2>Inspect {p.name} live</h2>
            <p>Try the deployed app, read the source code, or reach out directly about this build.</p>
          </div>
          <div className="d-dock-actions">
            <a className="btn btn-sun" href={p.live} target="_blank" rel="noreferrer">
              <FaArrowUpRightFromSquare aria-hidden="true" /> Launch Live Demo
            </a>
            {repos.map((r) => (
              <a key={r.label} className="btn btn-line" href={r.url} target="_blank" rel="noreferrer">
                <FaGithub aria-hidden="true" /> {repos.length > 1 ? `${r.label} Repo` : 'Inspect Source'}
              </a>
            ))}
            <button
              type="button"
              className="btn btn-line"
              onClick={copyEmail}
              aria-live="polite"
            >
              {copied ? <FaCheck aria-hidden="true" /> : <FaCopy aria-hidden="true" />}
              {copied ? 'Copied email' : 'Copy Email'}
            </button>
          </div>
        </Reveal>

        <Reveal variant="up">
          <Garland className="d-garland" />
          <Link to={`/projects/${next.slug}`} className={`next-teaser tone-${next.tone}`}>
            <div className="nt-copy">
              <span className="nt-eyebrow">
                Next Case Study · {next.index} / {totalStr}
              </span>
              <strong>
                {next.name} <FaArrowRight aria-hidden="true" />
              </strong>
              <p>{next.highlight}</p>
            </div>
            <div className="nt-thumb" aria-hidden="true">
              <ProjectImage src={next.image} name={next.name} />
            </div>
          </Link>
        </Reveal>
      </div>
    </article>
  )
}
