import { useState } from 'react'
import { platforms, profile, cpAchievements } from '../data.js'
import { useStats } from '../hooks/useStats.jsx'
import { useCountUp, useInView } from '../hooks/motion.js'
import { TIERS } from '../lib/platforms.js'
import { SiCodeforces, SiCodechef } from 'react-icons/si'
import { FaArrowUpRightFromSquare, FaChartLine } from 'react-icons/fa6'
import Reveal from './Reveal.jsx'
import SectionHead from './SectionHead.jsx'
import RatingChart from './RatingChart.jsx'

const icons = { codeforces: SiCodeforces, codechef: SiCodechef }
const fmt = (n) => (n == null ? '—' : new Intl.NumberFormat('en-US').format(n))

function tierColor(key, data, fallback) {
  const tiers = TIERS[key]
  if (!tiers) return fallback
  return [...tiers].reverse().find((t) => data.rating >= t.min)?.color ?? fallback
}

function formatSourceStatus(entry, generatedAt) {
  if (entry.status === 'live') {
    return { tone: 'live', label: 'Live rating' }
  }
  if (entry.status === 'syncing') {
    return { tone: 'sync', label: 'Checking API…' }
  }
  const ts = entry.at || Date.parse(generatedAt)
  const dateStr = ts
    ? new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'saved'
  if (entry.status === 'cached') {
    return { tone: 'cached', label: `Cached (${dateStr})` }
  }
  return { tone: 'snap', label: `Last updated ${dateStr}` }
}

function AchievementCard({ item, seen, index }) {
  const count = useCountUp(item.target ?? 0, seen && item.target != null, 1300)
  return (
    <Reveal variant="up" delay={index * 50} className="cp-hl-card">
      <strong className="cp-hl-metric">
        {item.target != null ? `${count}${item.suffix || ''}` : item.text}
      </strong>
      <span className="cp-hl-label">{item.label}</span>
    </Reveal>
  )
}

function PlatformCard({ p, entry, generatedAt, seen, index, isOpen, onToggleChart }) {
  const data = entry.data
  const Icon = icons[p.key]
  const color = tierColor(p.key, data, p.color)
  const source = formatSourceStatus(entry, generatedAt)
  const standing =
    p.key === 'codechef' && data.division
      ? `${data.title} · Div ${data.division}`
      : data.title
  const hasHistory = Boolean(data.history?.length)
  const rating = useCountUp(data.rating, seen, 1400)
  const peak = useCountUp(data.peak, seen && data.peak != null, 1400)

  return (
    <Reveal variant="up" delay={index * 60} className="cp-card" style={{ '--c': p.color }}>
      <div className="cp-card-top">
        <div className="cp-plat">
          <span className="st-icon" aria-hidden="true">
            <Icon />
          </span>
          <div>
            <h3>{p.name}</h3>
            <span className="cp-handle">@{profile.handle}</span>
          </div>
        </div>
        <a
          href={p.url}
          target="_blank"
          rel="noreferrer"
          className="cp-link"
          aria-label={`${p.name} profile for ${profile.handle}`}
        >
          Profile <FaArrowUpRightFromSquare aria-hidden="true" />
        </a>
      </div>

      <div className="cp-metrics">
        <div className="cp-rating-block">
          <span className="cp-label">Current Rating</span>
          <strong className="cp-rating" style={{ color }}>
            {data.rating != null ? fmt(rating) : '—'}
          </strong>
        </div>
        <div className="cp-meta-block">
          <span className="cp-standing">
            <i style={{ background: color }} aria-hidden="true" />
            {standing}
          </span>
          {data.peak != null && <span className="cp-peak">Peak: {fmt(peak)}</span>}
        </div>
      </div>

      <div className="cp-foot">
        <span className={`cp-status cp-status-${source.tone}`}>
          <i aria-hidden="true" />
          {source.label}
        </span>
        <div className="cp-foot-right">
          {(data.contests != null || data.solved != null) && (
            <span className="cp-counts">
              {data.contests != null ? `${fmt(data.contests)} contests` : ''}
              {data.contests != null && data.solved != null ? ' · ' : ''}
              {data.solved != null ? `${fmt(data.solved)} solved` : ''}
            </span>
          )}
          {hasHistory && (
            <button
              type="button"
              className={`cp-chart-btn ${isOpen ? 'is-open' : ''}`}
              onClick={onToggleChart}
              aria-expanded={isOpen}
            >
              <FaChartLine aria-hidden="true" />
              <span>{isOpen ? 'Hide graph' : 'Graph'}</span>
            </button>
          )}
        </div>
      </div>
    </Reveal>
  )
}

export default function Contests() {
  const { stats, generatedAt } = useStats()
  const [chartKey, setChartKey] = useState(null)
  const [ref, seen] = useInView({ threshold: 0.15 })
  const activePlatform = platforms.find((p) => p.key === chartKey)
  const activeEntry = activePlatform ? stats[activePlatform.key] : null

  return (
    <section id="contests" className="section">
      <div id="cp" className="wrap" ref={ref}>
        <SectionHead
          title="Problem solving &"
          accent="contests"
          sub="Algorithmic problem solving in C++ across online judges and onsite contests."
        />

        <div className="cp-highlights">
          {cpAchievements.map((a, i) => (
            <AchievementCard key={a.label} item={a} seen={seen} index={i} />
          ))}
        </div>

        <div className="cp-grid">
          {platforms.map((p, i) => (
            <PlatformCard
              key={p.key}
              p={p}
              entry={stats[p.key]}
              generatedAt={generatedAt}
              seen={seen}
              index={i}
              isOpen={chartKey === p.key}
              onToggleChart={() => setChartKey(chartKey === p.key ? null : p.key)}
            />
          ))}
        </div>

        {activePlatform && activeEntry && (
          <div className="cp-chart-panel" style={{ '--c': activePlatform.color }}>
            <div className="cp-chart-head">
              <h3>{activePlatform.name} Rating Progression</h3>
              <button
                type="button"
                className="cp-chart-close"
                onClick={() => setChartKey(null)}
              >
                Close
              </button>
            </div>
            <RatingChart platform={activePlatform} data={activeEntry.data} />
          </div>
        )}
      </div>
    </section>
  )
}
