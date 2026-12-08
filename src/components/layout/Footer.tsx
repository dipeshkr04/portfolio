import { motion } from 'framer-motion'
import { PROFILE_DATA } from '../../data/profile'
import { defaultViewport, fadeInUp, staggerContainer } from '../../lib/motion'
import { ExternalLinkIcon, SocialIcon } from '../icons/PortfolioIcons'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { contact, brand } = PROFILE_DATA

  return (
    <footer id="contact" className="site-footer">
      <motion.div
        className="footer-inner"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={defaultViewport}
      >
        <motion.div className="footer-header" variants={fadeInUp}>
          <div>
            <span className="section-eyebrow">SECTION // CONTACT</span>
            <h2 className="footer-heading">{contact.heading}</h2>
            <p className="footer-subheading">{contact.subheading}</p>
          </div>
        </motion.div>

        <motion.div className="footer-links-grid" variants={fadeInUp}>
          {contact.links.map((link) => (
            <motion.a
              key={link.id}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className={`footer-link-card ${link.id === 'buymecoffee' ? 'is-coffee' : ''}`}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="footer-link-icon">
                <SocialIcon id={link.id} />
              </div>
              <div className="footer-link-meta">
                <span className="footer-link-label">{link.label}</span>
                <span className="footer-link-value">{link.value}</span>
              </div>
              {link.external && (
                <span className="footer-link-arrow">
                  <ExternalLinkIcon />
                </span>
              )}
            </motion.a>
          ))}
        </motion.div>

        <motion.div className="footer-bottom" variants={fadeInUp}>
          <span>© {CURRENT_YEAR} {brand}. Built with React &amp; Framer Motion.</span>
          <span className="footer-status">
            <span className="footer-status-dot" aria-hidden="true" />
            Available for select builds
          </span>
        </motion.div>
      </motion.div>
    </footer>
  )
}
