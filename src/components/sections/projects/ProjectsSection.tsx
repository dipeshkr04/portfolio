import { motion } from 'framer-motion'
import { PROJECTS } from '../../../data/projects'
import { EASE_OUT_EXPO } from '../../../lib/motion'
import type { Project } from '../../../types/portfolio'
import { ProjectCard } from './ProjectCard'
import SideRays from './SideRays'

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-rays-bg" aria-hidden="true">
        <SideRays />
      </div>

      <div className="projects-inner">
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
        >
          <span className="section-eyebrow">SECTION // SELECTED WORK</span>
          <h2 className="projects-heading">Projects</h2>
          <p className="projects-subheading">
            Placeholder project showcase ready for your build details. Click any card to launch its rotating snippet stage.
          </p>
        </motion.div>

        <div className="projects-list">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
