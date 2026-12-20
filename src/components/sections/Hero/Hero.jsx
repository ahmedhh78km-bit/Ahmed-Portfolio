import { motion } from 'framer-motion'
import './Hero.css'

const EASE = [0.22, 1, 0.36, 1]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}

export default function Hero() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      {/* Single soft radial accent behind the content */}
      <div className="hero__glow" aria-hidden="true" />

      <motion.div
        className="hero__inner"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.p className="hero__eyebrow" variants={itemVariants}>
          Hello, I&apos;m
        </motion.p>

        <motion.h1 id="hero-title" className="hero__title" variants={itemVariants}>
          Ahmed Khairy
          <span className="hero__title-dot" aria-hidden="true">.</span>
        </motion.h1>

        <motion.p className="hero__role" variants={itemVariants}>
          Frontend Developer
        </motion.p>

        <motion.p className="hero__description" variants={itemVariants}>
          I design and build modern, responsive, and high-quality web
          experiences — crafting clean interfaces and smooth interactions
          with a strong focus on performance, accessibility, and detail.
        </motion.p>

        <motion.div className="hero__actions" variants={itemVariants}>
          <a href="#projects" className="hero__btn hero__btn--primary">
            View My Work
          </a>
          <a href="#contact" className="hero__btn hero__btn--secondary">
            Let&apos;s Talk
          </a>
        </motion.div>
      </motion.div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About section">
        <span className="hero__scroll-line" />
      </a>
    </section>
  )
}
