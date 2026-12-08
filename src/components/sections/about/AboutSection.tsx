import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PROFILE_DATA } from '../../../data/profile'
import { EASE_OUT_EXPO, fadeInUp, staggerContainer } from '../../../lib/motion'
import { AchievementsPanel } from './AchievementsPanel'
import FluxLines from './FluxLines'

const ROLE_CYCLE_INTERVAL_MS = 2800

export function AboutSection() {
  const { about } = PROFILE_DATA
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % about.roles.length)
    }, ROLE_CYCLE_INTERVAL_MS)

    return () => window.clearInterval(timer)
  }, [about.roles.length])

  const activeRole = about.roles[roleIndex]

  return (
    <section id="about" className="about-section">
      <div className="about-flux-bg" aria-hidden="true">
        <FluxLines />
        <div className="about-flux-scrim" />
      </div>

      <div className="about-inner">
        <div className="about-grid">
          <motion.div
            className="about-identity-col"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.28 }}
          >
            <motion.span className="section-eyebrow" variants={fadeInUp}>
              SECTION // IDENTITY
            </motion.span>

            <motion.div className="about-role-block" variants={fadeInUp}>
              <p className="about-role-prefix">{about.prefix}</p>
              <div className="about-role-viewport" aria-live="polite">
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={activeRole}
                    className="about-role-title"
                    initial={{ opacity: 0, y: 26, filter: 'blur(6px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -26, filter: 'blur(6px)' }}
                    transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  >
                    {activeRole}
                  </motion.h2>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.div className="about-descriptions" variants={fadeInUp}>
              {about.descriptions.map((desc, idx) => (
                <p
                  key={desc}
                  className={`about-description-line ${idx === 0 ? 'is-primary' : 'is-secondary'}`}
                >
                  {desc}
                </p>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="about-achievements-col"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          >
            <AchievementsPanel achievements={about.achievements} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
