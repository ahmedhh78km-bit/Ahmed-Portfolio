import { motion } from 'framer-motion'
import './About.css'

const EASE = [0.22, 1, 0.36, 1]
const viewport = { once: true, amount: 0.25 }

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

const editorVariants = {
  hidden: { opacity: 0, x: 56 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 1, ease: EASE },
  },
}

const previewVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.9, ease: EASE, delay: 0.25 },
  },
}

function CodeWindow() {
  return (
    <div className="about__editor">
      <div className="about__editor-bar">
        <span className="about__editor-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="about__editor-file">experience.jsx</span>
        <span className="about__editor-badge">React</span>
      </div>
      <pre className="about__editor-code">
        <code>
          <span className="tok-kw">function</span> Experience() {'{'}
          {'\n'}  <span className="tok-kw">return</span> (
          {'\n'}    &lt;<span className="tok-tag">section</span>{' '}
          <span className="tok-attr">className</span>=
          <span className="tok-str">&quot;experience&quot;</span>&gt;
          {'\n'}      &lt;<span className="tok-tag">h1</span>&gt;
          Ideas into experiences.
          &lt;/<span className="tok-tag">h1</span>&gt;
          {'\n'}      &lt;<span className="tok-tag">p</span>&gt;
          Built with <span className="tok-str">React</span>.
          &lt;/<span className="tok-tag">p</span>&gt;
          {'\n'}    &lt;/<span className="tok-tag">section</span>&gt;
          {'\n'}  );
          {'\n'}{'}'}
        </code>
      </pre>
    </div>
  )
}

function BrowserPreview() {
  return (
    <div className="about__preview">
      <div className="about__preview-bar">
        <span className="about__preview-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="about__preview-url">localhost:3000</span>
      </div>
      <div className="about__preview-body">
        <div className="about__preview-nav">
          <span className="about__preview-logo" />
          <span className="about__preview-links">
            <i />
            <i />
            <i />
          </span>
        </div>
        <div className="about__preview-hero">
          <span className="about__preview-title" />
          <span className="about__preview-title about__preview-title--short" />
          <span className="about__preview-btn" />
        </div>
        <div className="about__preview-cards">
          <span />
          <span />
        </div>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="container about__inner">
        <motion.div
          className="about__text"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.p className="about__eyebrow" variants={itemVariants}>
            About Me
          </motion.p>

          <motion.h2
            id="about-title"
            className="about__heading"
            variants={itemVariants}
          >
            A Little <span className="gradient-text">About Me</span>
          </motion.h2>

          <motion.div className="about__bio" variants={itemVariants}>
            <p>
              I&apos;m Ahmed Khairy, a frontend developer focused on crafting
              modern, responsive, and interactive web experiences.
            </p>
            <p>
              I care about clean, maintainable code, thoughtful interactions,
              and interfaces that feel fast, accessible, and polished — from
              the first pixel to the final detail. My work centers on{' '}
              <span className="gradient-text">frontend development</span>{' '}
              that is as reliable under the hood as it is refined on screen.
            </p>
          </motion.div>
        </motion.div>

        <div className="about__visual">
          <motion.div
            className="about__editor-wrap"
            variants={editorVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <CodeWindow />
          </motion.div>
          <motion.div
            className="about__preview-wrap"
            variants={previewVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            <BrowserPreview />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
