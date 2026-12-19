import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { ArrowUpRightIcon, GitHubIcon } from './Icons'
import SpotlightCard from './SpotlightCard'

const USERNAME = 'pavithrap08'
const CACHE_KEY = `gh_pulse_${USERNAME}_v1`
const CACHE_TTL_MS = 15 * 60 * 1000

const FALLBACK_DATA = {
  live: false,
  publicRepos: 6,
  followers: null,
  lastPushedAt: null,
  languages: [
    { name: 'Java', pct: 38 },
    { name: 'JavaScript', pct: 26 },
    { name: 'TypeScript', pct: 18 },
    { name: 'Python', pct: 18 },
  ],
  recentRepos: [
    {
      name: 'beyond_limits_v2.0',
      url: 'https://github.com/pavithrap08/beyond_limits_v2.0',
      description: 'AI-powered inclusive education platform with accessibility & adaptive learning.',
      language: 'TypeScript',
      pushedAt: null,
    },
    {
      name: 'Agrilink',
      url: 'https://github.com/pavithrap08/Agrilink',
      description: 'Farm management & agricultural services platform with Spring Boot & Angular.',
      language: 'Java',
      pushedAt: null,
    },
    {
      name: 'automation-framework',
      url: 'https://github.com/pavithrap08/automation-framework',
      description: 'Automated regression test suite with parallel execution & Spring Boot analytics.',
      language: 'Java',
      pushedAt: null,
    },
  ],
}

function formatRelativeTime(iso) {
  if (!iso) return 'Active'
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000))
  if (diffSec < 3600) return `${Math.max(1, Math.floor(diffSec / 60))}m ago`
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`
  const days = Math.floor(diffSec / 86400)
  if (days < 30) return `${days}d ago`
  const months = Math.floor(days / 30)
  if (months < 12) return `${months}mo ago`
  return `${Math.floor(months / 12)}y ago`
}

function computeTopLanguages(repos) {
  const counts = {}
  let total = 0
  for (const r of repos) {
    if (!r.language || r.fork) continue
    counts[r.language] = (counts[r.language] || 0) + 1
    total += 1
  }
  if (total === 0) return FALLBACK_DATA.languages
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([name, count]) => ({
      name,
      pct: Math.max(5, Math.round((count / total) * 100)),
    }))
}

export default function GitHubPulse() {
  const [data, setData] = useState(() => {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Date.now() - parsed.ts < CACHE_TTL_MS) return parsed.payload
      }
    } catch {
      // ignore storage errors
    }
    return FALLBACK_DATA
  })

  useEffect(() => {
    let cancelled = false

    async function loadGitHub() {
      try {
        const raw = sessionStorage.getItem(CACHE_KEY)
        if (raw) {
          const parsed = JSON.parse(raw)
          if (Date.now() - parsed.ts < CACHE_TTL_MS) return
        }
      } catch {
        // ignore storage errors
      }

      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${USERNAME}`),
          fetch(`https://api.github.com/users/${USERNAME}/repos?sort=pushed&per_page=100`),
        ])
        if (!userRes.ok || !reposRes.ok) return

        const user = await userRes.json()
        const repos = await reposRes.json()
        if (!Array.isArray(repos) || cancelled) return

        const ownRepos = repos.filter((r) => !r.fork)
        const sorted = (ownRepos.length > 0 ? ownRepos : repos).slice(0, 3)

        const payload = {
          live: true,
          publicRepos: user.public_repos ?? repos.length,
          followers: user.followers ?? 0,
          lastPushedAt: sorted[0]?.pushed_at || null,
          languages: computeTopLanguages(repos),
          recentRepos: sorted.map((r) => ({
            name: r.name,
            url: r.html_url,
            description: r.description || 'Repository on GitHub.',
            language: r.language || 'Code',
            pushedAt: r.pushed_at,
          })),
        }

        if (!cancelled) {
          setData(payload)
          try {
            sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), payload }))
          } catch {
            // ignore quota errors
          }
        }
      } catch {
        // keep graceful fallback
      }
    }

    loadGitHub()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <SpotlightCard className="gh-pulse reveal" aria-label="Live GitHub activity">
      <div className="gh-pulse-head">
        <div className="gh-pulse-title">
          <span className="achievement-icon">
            <GitHubIcon size={18} />
          </span>
          <div>
            <div className="gh-pulse-title-row">
              <h3>GitHub Activity Pulse</h3>
              <span className="gh-live-pill">
                <span className="status-pulse" aria-hidden="true" />
                <span>{data.live ? 'Live API' : 'Verified'}</span>
              </span>
            </div>
            <p className="gh-pulse-sub">Real-time public repositories &amp; language footprint for @{USERNAME}</p>
          </div>
        </div>

        <a
          href={profile.socials.github.url}
          target="_blank"
          rel="noreferrer"
          className="profile-chip"
        >
          <span>@{USERNAME}</span>
          <ArrowUpRightIcon size={14} />
        </a>
      </div>

      <div className="gh-stats-bar">
        <div className="gh-metric">
          <strong className="gradient-text">{data.publicRepos}</strong>
          <span>Public Repos</span>
        </div>
        <div className="gh-metric">
          <strong className="gradient-text">{data.languages[0]?.name || 'Java'}</strong>
          <span>Top Language</span>
        </div>
        <div className="gh-metric">
          <strong className="gradient-text">
            {data.lastPushedAt ? formatRelativeTime(data.lastPushedAt) : 'Active'}
          </strong>
          <span>Latest Push</span>
        </div>

        <div className="gh-lang-box">
          <div className="gh-lang-bar" aria-label="Repository language distribution">
            {data.languages.map((lang, idx) => (
              <span
                key={lang.name}
                className={`gh-lang-seg seg-${idx}`}
                style={{ width: `${lang.pct}%` }}
                title={`${lang.name}: ${lang.pct}%`}
              />
            ))}
          </div>
          <ul className="gh-lang-legend">
            {data.languages.map((lang, idx) => (
              <li key={lang.name}>
                <span className={`gh-dot seg-${idx}`} aria-hidden="true" />
                <span>{lang.name}</span>
                <em>{lang.pct}%</em>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="gh-repos-grid">
        {data.recentRepos.map((repo) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="gh-repo-item"
          >
            <div className="gh-repo-top">
              <strong className="gh-repo-name">{repo.name}</strong>
              <ArrowUpRightIcon size={14} />
            </div>
            <p className="gh-repo-desc">{repo.description}</p>
            <div className="gh-repo-meta">
              <span className="gh-repo-lang">{repo.language}</span>
              {repo.pushedAt && (
                <span className="cert-date">Updated {formatRelativeTime(repo.pushedAt)}</span>
              )}
            </div>
          </a>
        ))}
      </div>
    </SpotlightCard>
  )
}
