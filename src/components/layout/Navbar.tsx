import { useState } from 'react'
import { motion } from 'framer-motion'
import { NAV_ITEMS, PROFILE_DATA } from '../../data/profile'
import type { SectionId } from '../../types/portfolio'
import { EASE_OUT_EXPO } from '../../lib/motion'

interface NavbarProps {
  /** True only when the user is viewing Section 1 on the home page */
  isInHero: boolean
  activeSection: SectionId
  isDetailView: boolean
  onNavigate: (section: SectionId) => void
}

export function Navbar({
  isInHero,
  activeSection,
  isDetailView,
  onNavigate,
}: NavbarProps) {
  const [isTopHovered, setIsTopHovered] = useState(false)
  const [isNavHovered, setIsNavHovered] = useState(false)

  // Visible in Section 1; hidden on the rest of the page & detail views until top-edge hover
  const shouldShow = (isInHero && !isDetailView) || isTopHovered || isNavHovered

  return (
    <>
      {/* Invisible top-edge hover zone to summon the navbar when hidden */}
      {!isInHero && (
        <div
          className="navbar-hover-sensor"
          aria-hidden="true"
          onMouseEnter={() => setIsTopHovered(true)}
          onMouseLeave={() => setIsTopHovered(false)}
        />
      )}

      <motion.header
        className="site-navbar"
        initial={false}
        animate={{
          y: shouldShow ? 0 : '-100%',
          opacity: shouldShow ? 1 : 0,
        }}
        transition={{
          duration: 0.35,
          ease: EASE_OUT_EXPO,
        }}
        onMouseEnter={() => setIsNavHovered(true)}
        onMouseLeave={() => {
          setIsNavHovered(false)
          setIsTopHovered(false)
        }}
        style={{
          pointerEvents: shouldShow ? 'auto' : 'none',
        }}
      >
        <div className="navbar-inner">
          <button
            type="button"
            className="navbar-brand"
            onClick={() => onNavigate('hero')}
          >
            <span className="navbar-brand-dot" aria-hidden="true" />
            <span>{PROFILE_DATA.brand}</span>
          </button>

          <nav className="navbar-links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = !isDetailView && activeSection === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`navbar-link ${isActive ? 'is-active' : ''}`}
                  onClick={() => onNavigate(item.id)}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      className="navbar-active-underline"
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                    />
                  )}
                </button>
              )
            })}
          </nav>
        </div>
      </motion.header>
    </>
  )
}
