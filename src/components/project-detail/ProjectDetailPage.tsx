import { motion } from 'framer-motion'
import { EASE_OUT_EXPO } from '../../lib/motion'
import type { Project } from '../../types/portfolio'
import { ArrowLeftIcon, ExternalLinkIcon } from '../icons/PortfolioIcons'
import { CircularSnippetCarousel } from './CircularSnippetCarousel'

interface ProjectDetailPageProps {
  project: Project
  onBack: () => void
}

export function ProjectDetailPage({ project, onBack }: ProjectDetailPageProps) {
  return (
    <motion.main
      className="project-detail-page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
    >
      <div className="detail-top-bar">
        <button type="button" className="detail-back-btn" onClick={onBack}>
          <ArrowLeftIcon className="detail-btn-icon" />
          <span>Back to Projects</span>
        </button>

        <div className="detail-top-meta">
          <span>{project.year}</span>
          <span>·</span>
          <span>{project.role}</span>
        </div>
      </div>

      {/* Upper Orbital Circular Snippet Showcase */}
      <section className="detail-carousel-section" aria-label="Website snippets gallery">
        <CircularSnippetCarousel key={project.id} snippets={project.snippets} />
      </section>

      {/* Lower Detailed Description & Visit Link Panel */}
      <section className="detail-summary-section">
        <div className="detail-summary-card">
          <div className="detail-summary-main">
            <span className="section-eyebrow">PROJECT // OVERVIEW</span>
            <h1 className="detail-title">{project.title}</h1>
            <p className="detail-tagline">{project.tagline}</p>
            <p className="detail-description">{project.detailedDescription}</p>
          </div>

          <div className="detail-summary-aside">
            <div className="detail-tech-group">
              <span className="detail-aside-label">Stack</span>
              <div className="detail-tech-tags">
                {project.techStack.map((tech) => (
                  <span key={tech} className="project-tech-pill">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-actions">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="detail-visit-btn"
              >
                <span>Visit Project</span>
                <ExternalLinkIcon className="detail-btn-icon" />
              </a>

              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-repo-btn"
                >
                  <span>Source Code</span>
                  <ExternalLinkIcon className="detail-btn-icon" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </motion.main>
  )
}
