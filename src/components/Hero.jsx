import { FaDownload, FaArrowDown, FaFileLines, FaLocationDot } from 'react-icons/fa6'
import { profile, heroStats } from '../data.js'
import { useCountUp, useMagnetic } from '../hooks/motion.js'
import SocialLinks from './SocialLinks.jsx'
import Wheel from './Wheel.jsx'

function StatValue({ stat }) {
  const count = useCountUp(stat.target ?? 0, Boolean(stat.target != null), 1200)
  if (stat.target != null) {
    return (
      <>
        {count}
        {stat.suffix || ''}
      </>
    )
  }
  return stat.text
}

export default function Hero() {
  const primaryRef = useMagnetic(0.2)

  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1 aria-label={profile.name}>
            {['Md. Al', 'Imran', 'Emon'].map((w, i) => (
              <span className="hw" key={w} aria-hidden="true">
                <span style={{ '--i': i }}>{w}</span>
              </span>
            ))}
          </h1>
          <p className="designation">{profile.headline}</p>
          <p className="lead">
            Shipping full-stack web platforms, C11/WebAssembly systems, and explainable ML — grounded in
            400+ algorithmic solutions and an LLM cybersecurity thesis at Green University.
          </p>
          <p className="hero-loc">
            <FaLocationDot aria-hidden="true" />
            <span>{profile.location}</span>
          </p>
          <div className="cta-row">
            <a ref={primaryRef} className="btn btn-sun" href="#projects">
              Explore Projects <FaArrowDown aria-hidden="true" />
            </a>
            <div className="cta-resume-group">
              <a className="btn btn-line" href={profile.resume} target="_blank" rel="noreferrer">
                <FaFileLines aria-hidden="true" /> Resume
              </a>
              <a
                className="icon-btn"
                href={profile.resumeDownload}
                target="_blank"
                rel="noreferrer"
                aria-label="Download resume PDF"
                title="Download resume PDF"
              >
                <FaDownload aria-hidden="true" />
              </a>
            </div>
          </div>

          <dl className="hero-proof" aria-label="Key milestones">
            {heroStats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>
                  <StatValue stat={s} />
                </dd>
              </div>
            ))}
          </dl>

          <SocialLinks className="hero-socials" />
        </div>

        <div className="plate" aria-hidden="false">
          <Wheel size={500} className="plate-wheel" />
          <div className="plate-back pb-1" aria-hidden="true" />
          <div className="plate-back pb-2" aria-hidden="true" />
          <figure className="arch">
            <img
              src={profile.photo}
              alt={`${profile.name}, ${profile.designation}`}
              width="900"
              height="1203"
              fetchPriority="high"
            />
          </figure>
          <p className="ribbon lang-bn" lang="bn">{profile.bangla}</p>
          <p className="status"><i /> Open to opportunities</p>
        </div>
      </div>
    </section>
  )
}
