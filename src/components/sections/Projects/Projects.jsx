import { motion } from 'framer-motion'
import { CodeXml, ExternalLink } from 'lucide-react'
import { projects } from '../../../data/projects'
import './Projects.css'

const EASE = [0.22, 1, 0.36, 1]
const viewport = { once: true, amount: 0.2 }

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const headerVariants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

const revealVariants = (x = 0) => ({
  hidden: { opacity: 0, x, y: 28 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.95, ease: EASE },
  },
})

function ProjectMeta({ project, index }) {
  return (
    <div className="project__meta">
      <span className="project__number" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <p className="project__category">{project.category}</p>
      <h3 className="project__name">{project.name}</h3>
      <div className="project__actions">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project__btn project__btn--primary"
        >
          Live Preview
          <ExternalLink size={15} strokeWidth={2} aria-hidden="true" />
        </a>
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="project__btn project__btn--secondary"
        >
          <CodeXml size={15} strokeWidth={2} aria-hidden="true" />
          View Code
        </a>
      </div>
    </div>
  )
}

export default function Projects() {
  const [featured, second, third] = projects

  return (
    <section
      id="projects"
      className="projects section"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <motion.div
          className="projects__header"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.p className="projects__eyebrow" variants={headerVariants}>
            Selected Work
          </motion.p>
          <motion.h2
            id="projects-title"
            className="projects__title"
            variants={headerVariants}
          >
            A Selection of <span className="gradient-text">My Work</span>
          </motion.h2>
          <motion.p className="projects__description" variants={headerVariants}>
            A collection of projects where design, functionality, and
            attention to detail come together.
          </motion.p>
        </motion.div>

        <div className="projects__list">
          {/* 01 — Featured: large asymmetric, image left / info right */}
          <motion.article
            className="project project--featured"
            variants={revealVariants(-48)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <a
              className="project__media project__media--featured"
              href={featured.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${featured.name} — live preview`}
            >
              <img
                src={featured.image}
                alt={`${featured.name} website preview`}
                loading="lazy"
              />
            </a>
            <ProjectMeta project={featured} index={0} />
          </motion.article>

          {/* 02 — Alternating: info left / image right */}
          <motion.article
            className="project project--reverse"
            variants={revealVariants(48)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <ProjectMeta project={second} index={1} />
            <a
              className="project__media"
              href={second.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${second.name} — live preview`}
            >
              <img
                src={second.image}
                alt={`${second.name} website preview`}
                loading="lazy"
              />
            </a>
          </motion.article>

          {/* 03 — Wide preview with overlapping info panel */}
          <motion.article
            className="project project--wide"
            variants={revealVariants(-48)}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <a
              className="project__media project__media--wide"
              href={third.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${third.name} — live preview`}
            >
              <img
                src={third.image}
                alt={`${third.name} website preview`}
                loading="lazy"
              />
            </a>
            <div className="project__panel">
              <ProjectMeta project={third} index={2} />
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  )
}
