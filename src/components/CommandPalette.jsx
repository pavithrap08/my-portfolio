import { useEffect, useMemo, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import {
  ArrowUpRightIcon,
  CloseIcon,
  CodeIcon,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MoonIcon,
  SunIcon,
} from './Icons'

export default function CommandPalette({
  onClose,
  theme,
  onToggleTheme,
  onNavigateSection,
  onOpenCertificates,
  onOpenProjects,
}) {
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    const id = setTimeout(() => inputRef.current?.focus(), 30)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(id)
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const items = useMemo(
    () => [
      { group: 'Navigate', label: 'About Me', hint: '01', action: () => onNavigateSection('#about') },
      { group: 'Navigate', label: 'Achievements & Stats', hint: '02', action: () => onNavigateSection('#achievements') },
      { group: 'Navigate', label: 'Technical Skills', hint: '03', action: () => onNavigateSection('#skills') },
      { group: 'Navigate', label: 'Projects Showcase', hint: '04', action: () => onNavigateSection('#projects') },
      { group: 'Navigate', label: 'All Projects (/projects)', hint: 'Page', action: onOpenProjects },
      { group: 'Navigate', label: 'Experience Timeline', hint: '05', action: () => onNavigateSection('#experience') },
      { group: 'Navigate', label: 'Education', hint: '06', action: () => onNavigateSection('#education') },
      { group: 'Navigate', label: 'Certifications', hint: '07', action: () => onNavigateSection('#certifications') },
      { group: 'Navigate', label: 'All Certificates Vault (/certificate)', hint: 'Page', action: onOpenCertificates },
      { group: 'Navigate', label: 'Contact', hint: '08', action: () => onNavigateSection('#contact') },
      ...projects.map((p) => ({
        group: 'Projects',
        label: p.title,
        hint: p.filterGroup,
        action: () => {
          if (p.showOnHome) {
            onNavigateSection('#projects')
          } else {
            onOpenProjects()
          }
          setTimeout(() => {
            window.dispatchEvent(new CustomEvent('open-project', { detail: p.id }))
          }, 80)
        },
      })),
      ...(profile.resume
        ? [
            {
              group: 'Actions',
              label: 'Download Resume (PDF)',
              hint: 'PDF',
              icon: <DownloadIcon size={16} />,
              action: () => {
                const link = document.createElement('a')
                link.href = import.meta.env.BASE_URL + profile.resume
                link.download = 'Pavithra_P_Resume.pdf'
                link.click()
              },
            },
          ]
        : []),
      {
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Theme',
        icon: theme === 'dark' ? <SunIcon size={16} /> : <MoonIcon size={16} />,
        action: onToggleTheme,
      },
      {
        group: 'Actions',
        label: copied ? 'Email Copied!' : `Copy Email (${profile.email})`,
        hint: 'Clipboard',
        icon: <MailIcon size={16} />,
        keepOpen: true,
        action: async () => {
          try {
            await navigator.clipboard.writeText(profile.email)
            setCopied(true)
          } catch {
            window.location.href = `mailto:${profile.email}`
          }
        },
      },
      {
        group: 'Profiles',
        label: 'Open GitHub (@pavithrap08)',
        hint: 'External',
        icon: <GitHubIcon size={16} />,
        action: () => window.open(profile.socials.github.url, '_blank', 'noreferrer'),
      },
      {
        group: 'Profiles',
        label: 'Open LinkedIn',
        hint: 'External',
        icon: <LinkedInIcon size={16} />,
        action: () => window.open(profile.socials.linkedin.url, '_blank', 'noreferrer'),
      },
      {
        group: 'Profiles',
        label: 'Open LeetCode (Pavi_08)',
        hint: 'External',
        icon: <CodeIcon size={16} />,
        action: () => window.open(profile.socials.leetcode.url, '_blank', 'noreferrer'),
      },
      {
        group: 'Profiles',
        label: 'Open SkillRack (Rank #50)',
        hint: 'External',
        icon: <CodeIcon size={16} />,
        action: () => window.open(profile.socials.skillrack.url, '_blank', 'noreferrer'),
      },
      {
        group: 'Profiles',
        label: 'Open GeeksforGeeks',
        hint: 'External',
        icon: <CodeIcon size={16} />,
        action: () => window.open(profile.socials.gfg.url, '_blank', 'noreferrer'),
      },
      {
        group: 'Profiles',
        label: 'Open HackerRank (h22104110)',
        hint: 'External',
        icon: <CodeIcon size={16} />,
        action: () => window.open(profile.socials.hackerrank.url, '_blank', 'noreferrer'),
      },
    ],
    [copied, onNavigateSection, onOpenCertificates, onOpenProjects, onToggleTheme, theme]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(
      (i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q) || i.hint.toLowerCase().includes(q)
    )
  }, [items, query])

  return (
    <div
      className="modal-backdrop cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="cmd-card card">
        <div className="cmd-input-row">
          <span className="cmd-prompt">&gt;_</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, open project, switch theme..."
            aria-label="Search commands"
          />
          <button type="button" className="icon-btn cmd-close" onClick={onClose} aria-label="Close palette">
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <p className="cmd-empty">No matching commands. Try &ldquo;projects&rdquo;, &ldquo;skills&rdquo;, or &ldquo;theme&rdquo;.</p>
          ) : (
            filtered.map((item) => (
              <button
                key={`${item.group}-${item.label}`}
                type="button"
                className="cmd-item"
                onClick={() => {
                  item.action()
                  if (!item.keepOpen) onClose()
                }}
              >
                <span className="cmd-item-left">
                  <span className="cmd-group-pill">{item.group}</span>
                  {item.icon && <span className="cmd-item-icon">{item.icon}</span>}
                  <span>{item.label}</span>
                </span>
                <span className="cmd-item-hint">
                  {item.hint}
                  <ArrowUpRightIcon size={13} />
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
