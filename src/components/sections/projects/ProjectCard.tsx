import { motion } from 'framer-motion'
import { EASE_OUT_EXPO } from '../../../lib/motion'
import type { Project } from '../../../types/portfolio'
import { ExternalLinkIcon } from '../../icons/PortfolioIcons'

interface ProjectCardProps {
  project: Project
  index: number
  onSelect: (project: Project) => void
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const isReversed = index % 2 === 1
  const [imgA, imgB, imgC] = project.cardImages

  return (
    <motion.article
      className={`project-row ${isReversed ? 'is-reversed' : ''}`}
      initial={{ opacity: 0, y: 40, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: false, amount: 0.18 }}
      transition={{
        duration: 0.6,
        delay: index < 2 ? index * 0.08 : 0.05,
        ease: EASE_OUT_EXPO,
      }}
    >
      <motion.button
        type="button"
        className="project-row-trigger"
        onClick={() => onSelect(project)}
        whileHover="hover"
        whileTap={{ scale: 0.992 }}
        aria-label={`Open ${project.title} details`}
      >
        {/* 3-image overlapping collage matching wireframe */}
        <div className="project-collage" aria-hidden="true">
          <motion.div
            className="collage-tile tile-top-left"
            variants={{
              hover: { x: -6, y: -6, rotate: -2 },
            }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          >
            <img src={imgA} alt="" loading="lazy" />
          </motion.div>

          <motion.div
            className="collage-tile tile-top-right"
            variants={{
              hover: { x: 6, y: -4, rotate: 2 },
            }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          >
            <img src={imgB} alt="" loading="lazy" />
          </motion.div>

          <motion.div
            className="collage-tile tile-bottom-center"
            variants={{
              hover: { y: 6, scale: 1.03 },
            }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
          >
            <img src={imgC} alt="" loading="lazy" />
          </motion.div>
        </div>

        {/* Project Description Block */}
        <div className="project-info">
          <div className="project-meta-row">
            <span className="project-index">0{index + 1}</span>
            <span className="project-year">{project.year}</span>
            <span className="project-role">{project.role}</span>
          </div>

          <h3 className="project-title">{project.title}</h3>
          <p className="project-tagline">{project.tagline}</p>
          <p className="project-short-desc">{project.shortDescription}</p>

          <div className="project-footer-row">
            <div className="project-tech-list">
              {project.techStack.slice(0, 4).map((tech) => (
                <span key={tech} className="project-tech-pill">
                  {tech}
                </span>
              ))}
            </div>
            <span className="project-cta">
              <span>Inspect Snippets</span>
              <ExternalLinkIcon className="project-cta-icon" />
            </span>
          </div>
        </div>
      </motion.button>
    </motion.article>
  )
}
