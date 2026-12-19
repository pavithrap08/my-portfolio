import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Achievements from './components/Achievements'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import CommandPalette from './components/CommandPalette'
import CertificatePage from './components/CertificatePage'
import ProjectsPage from './components/ProjectsPage'

const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, '')

function resolvePage(pathname) {
  const clean = pathname.replace(/\/+$/, '')
  if (
    clean === `${BASE_PATH}/certificate` ||
    clean === `${BASE_PATH}/certificates` ||
    clean === '/certificate' ||
    clean === '/certificates'
  ) {
    return 'certificate'
  }
  if (
    clean === `${BASE_PATH}/projects` ||
    clean === `${BASE_PATH}/project` ||
    clean === '/projects' ||
    clean === '/project'
  ) {
    return 'projects'
  }
  return 'home'
}

export default function App() {
  const [theme, setTheme] = useState(
    () =>
      localStorage.getItem('theme') ||
      (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark')
  )
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [page, setPage] = useState(() => resolvePage(window.location.pathname))

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const openCertificates = useCallback(() => {
    window.history.pushState({}, '', `${BASE_PATH}/certificate`)
    setPage('certificate')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const openProjects = useCallback(() => {
    window.history.pushState({}, '', `${BASE_PATH}/projects`)
    setPage('projects')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const navigateHome = useCallback((hash = '') => {
    const target = `${BASE_PATH || '/'}${hash}`
    window.history.pushState({}, '', target)
    setPage('home')
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 40)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [])

  useEffect(() => {
    const onPopState = () => setPage(resolvePage(window.location.pathname))
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    if (page !== 'home') return undefined
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observer.unobserve(e.target)
          }
        }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [page])

  return (
    <>
      {page === 'certificate' ? (
        <CertificatePage
          theme={theme}
          onToggleTheme={toggleTheme}
          onBack={() => navigateHome('#certifications')}
          onOpenPalette={() => setPaletteOpen(true)}
        />
      ) : page === 'projects' ? (
        <ProjectsPage
          theme={theme}
          onToggleTheme={toggleTheme}
          onBack={() => navigateHome('#projects')}
          onOpenPalette={() => setPaletteOpen(true)}
        />
      ) : (
        <>
          <Navbar
            theme={theme}
            onToggleTheme={toggleTheme}
            onOpenPalette={() => setPaletteOpen(true)}
          />
          <main>
            <Hero />
            <About />
            <Achievements />
            <Skills />
            <Projects onOpenProjects={openProjects} />
            <Experience />
            <Education />
            <Certifications onOpenCertificates={openCertificates} />
            <Contact onOpenPalette={() => setPaletteOpen(true)} />
          </main>
        </>
      )}

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onNavigateSection={(hash) => navigateHome(hash)}
          onOpenCertificates={openCertificates}
          onOpenProjects={openProjects}
        />
      )}
    </>
  )
}
