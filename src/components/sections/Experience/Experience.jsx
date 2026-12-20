import { motion } from 'framer-motion'
import { journey } from '../../../data/experience'
import './Experience.css'

const EASE = [0.22, 1, 0.36, 1]
const viewport = { once: true, amount: 0.25 }

const headerVariants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: EASE },
  },
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="experience section"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <motion.div
          className="experience__header"
          variants={headerVariants}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.p className="experience__eyebrow" variants={itemVariants}>
            My Journey
          </motion.p>
          <motion.h2
            id="experience-title"
            className="experience__title"
            variants={headerVariants}
          >
            The Journey <span className="gradient-text">So Far</span>
          </motion.h2>
          <motion.p
            className="experience__description"
            variants={headerVariants}
          >
            A continuous journey of learning, building, and improving as a
            Frontend Developer — starting in {journey.startYear}.
          </motion.p>
        </motion.div>

        <motion.ol
          className="experience__track"
          variants={headerVariants}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          {journey.milestones.map((milestone, index) => {
            const Icon = milestone.icon
            const side = index % 2 === 0 ? 'top' : 'bottom'
            return (
              <motion.li
                key={milestone.id}
                className={`experience__item experience__item--${side}`}
                variants={itemVariants}
              >
                <article className="experience__card">
                  <span className="experience__card-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="experience__icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.75} />
                  </span>
                  <h3 className="experience__card-title">{milestone.title}</h3>
                  <p className="experience__card-tech">{milestone.technology}</p>
                  <p className="experience__card-desc">
                    {milestone.description}
                  </p>
                </article>
                <span className="experience__node" aria-hidden="true" />
              </motion.li>
            )
          })}
        </motion.ol>
      </div>
    </section>
  )
}
