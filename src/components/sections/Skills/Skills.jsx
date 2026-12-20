import { motion } from 'framer-motion'
import { skillRows } from '../../../data/skills'
import './Skills.css'

const EASE = [0.22, 1, 0.36, 1]
const viewport = { once: true, amount: 0.3 }

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
}

function MarqueeRow({ items, reverse = false, duration = 32 }) {
  // Duplicate the list so the -50% loop is seamless
  const loop = [...items, ...items]

  return (
    <div className="marquee">
      <ul
        className={`marquee__track${reverse ? ' marquee__track--reverse' : ''}`}
        style={{ '--marquee-duration': `${duration}s` }}
      >
        {loop.map((tech, i) => (
          <li className="marquee__item" key={`${tech.name}-${i}`}>
            <img
              src={tech.logo}
              alt=""
              width="40"
              height="40"
              loading="lazy"
              aria-hidden="true"
            />
            <span>{tech.name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="skills section"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <motion.div
          className="skills__header"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.p className="skills__eyebrow" variants={itemVariants}>
            Skills &amp; Tech Stack
          </motion.p>
          <motion.h2
            id="skills-title"
            className="skills__title"
            variants={itemVariants}
          >
            Technologies I <span className="gradient-text">Work With</span>
          </motion.h2>
          <motion.p className="skills__description" variants={itemVariants}>
            The tools and technologies I use to design, build, and ship
            modern web experiences.
          </motion.p>
        </motion.div>

        <motion.div
          className="skills__marquees"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.div variants={itemVariants}>
            <MarqueeRow items={skillRows[0]} duration={36} />
          </motion.div>
          <motion.div variants={itemVariants}>
            <MarqueeRow items={skillRows[1]} reverse duration={42} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
