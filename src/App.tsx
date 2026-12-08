import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ProjectDetailPage } from './components/project-detail/ProjectDetailPage'
import { AboutSection } from './components/sections/about/AboutSection'
import { HeroSection } from './components/sections/hero/HeroSection'
import { ProjectsSection } from './components/sections/projects/ProjectsSection'
import { PROJECTS } from './data/projects'
import { useSectionScroll } from './hooks/useSectionScroll'
import { EASE_OUT_EXPO } from './lib/motion'
import type { Project, SectionId } from './types/portfolio'

const SECTION_IDS: SectionId[] = ['hero', 'about', 'projects', 'contact']

function parseProjectSlugFromHash(): string | null {
  const hash = window.location.hash
  const match = hash.match(/^#\/project\/([^/]+)$/)
  return match ? decodeURIComponent(match[1]) : null
}

function App() {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() =>
    parseProjectSlugFromHash(),
  )
  const [activeSection, setActiveSection] = useState<SectionId>('hero')
  const [isInHero, setIsInHero] = useState(true)

  const selectedProject = useMemo<Project | null>(() => {
    if (!selectedSlug) return null
    return PROJECTS.find((p) => p.slug === selectedSlug) ?? null
  }, [selectedSlug])

  const { scrollToSection } = useSectionScroll({
    enabled: !selectedProject,
  })

  useEffect(() => {
    const onHashChange = () => {
      const slug = parseProjectSlugFromHash()
      setSelectedSlug(slug)
      if (slug) {
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (selectedProject) {
      return
    }

    const updateScrollState = () => {
      const heroEl = document.getElementById('hero')
      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect()
        // Show navbar only while Section 1 occupies the top of the viewport
        setIsInHero(heroRect.bottom > 120)
      }

      const probeY = window.innerHeight * 0.35
      let current: SectionId = 'hero'
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= probeY) {
          current = id
        }
      }
      setActiveSection(current)
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)

    return () => {
      window.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [selectedProject])

  const handleNavigate = useCallback(
    (sectionId: SectionId) => {
      if (selectedProject) {
        window.history.pushState(null, '', `#${sectionId}`)
        setSelectedSlug(null)
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => scrollToSection(sectionId))
        })
        return
      }
      scrollToSection(sectionId)
    },
    [scrollToSection, selectedProject],
  )

  const handleSelectProject = useCallback((project: Project) => {
    window.location.hash = `#/project/${encodeURIComponent(project.slug)}`
    setSelectedSlug(project.slug)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const handleBackToProjects = useCallback(() => {
    window.history.pushState(null, '', '#projects')
    setSelectedSlug(null)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => scrollToSection('projects'))
    })
  }, [scrollToSection])

  return (
    <div className="portfolio-app">
      <Navbar
        isInHero={!selectedProject && isInHero}
        activeSection={activeSection}
        isDetailView={Boolean(selectedProject)}
        onNavigate={handleNavigate}
      />

      <AnimatePresence mode="wait">
        {selectedProject ? (
          <ProjectDetailPage
            key={selectedProject.id}
            project={selectedProject}
            onBack={handleBackToProjects}
          />
        ) : (
          <motion.div
            key="home-page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          >
            <main>
              <HeroSection />
              <AboutSection />
              <ProjectsSection onSelectProject={handleSelectProject} />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
