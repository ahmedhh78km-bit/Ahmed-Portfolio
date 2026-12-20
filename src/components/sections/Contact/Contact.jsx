import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import { contactLinks } from '../../../data/contact'
import './Contact.css'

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

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
  '65071439-40f4-42e6-8136-ae15dff14825'

const STATUS = {
  IDLE: 'idle',
  SENDING: 'sending',
  SUCCESS: 'success',
  ERROR: 'error',
}

export default function Contact() {
  const [status, setStatus] = useState(STATUS.IDLE)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === STATUS.SENDING) return

    const form = e.currentTarget
    const formData = new FormData(form)

    // Honeypot — bots fill this, humans never see it
    if (formData.get('botcheck')) {
      setStatus(STATUS.SUCCESS)
      form.reset()
      return
    }

    setStatus(STATUS.SENDING)

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData,
      })
      const result = await response.json()

      if (response.ok && result.success) {
        setStatus(STATUS.SUCCESS)
        form.reset()
      } else {
        setStatus(STATUS.ERROR)
      }
    } catch {
      setStatus(STATUS.ERROR)
    }
  }

  return (
    <section
      id="contact"
      className="contact section"
      aria-labelledby="contact-title"
    >
      <div className="container contact__inner">
        {/* Left — introduction */}
        <motion.div
          className="contact__intro"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.p className="contact__eyebrow" variants={itemVariants}>
            Get In Touch
          </motion.p>
          <motion.h2
            id="contact-title"
            className="contact__title"
            variants={itemVariants}
          >
            Let&apos;s Build Something{' '}
            <span className="gradient-text">Together</span>
          </motion.h2>
          <motion.p className="contact__description" variants={itemVariants}>
            Have a project in mind, an opportunity, or just want to connect?
            I&apos;d love to hear from you.
          </motion.p>
          <motion.p
            className="contact__subtext"
            variants={itemVariants}
          >
            Let&apos;s turn your ideas into meaningful digital experiences.
          </motion.p>

          <motion.ul className="contact__links" variants={itemVariants}>
            {contactLinks.map((link) => {
              const Icon = link.icon
              const content = (
                <>
                  <span className="contact__link-icon" aria-hidden="true">
                    <Icon size={17} strokeWidth={1.75} />
                  </span>
                  <span className="contact__link-text">
                    <span className="contact__link-label">{link.label}</span>
                    <span className="contact__link-value">{link.value}</span>
                  </span>
                </>
              )
              return (
                <li key={link.id}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact__link"
                    >
                      {content}
                    </a>
                  ) : (
                    <a href={link.href} className="contact__link">
                      {content}
                    </a>
                  )}
                </li>
              )
            })}
          </motion.ul>
        </motion.div>

        {/* Right — form */}
        <motion.form
          className="contact__form"
          onSubmit={handleSubmit}
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <input
            type="text"
            name="access_key"
            value={ACCESS_KEY}
            readOnly
            hidden
            tabIndex={-1}
            autoComplete="off"
          />
          <input
            type="text"
            name="botcheck"
            className="contact__hp"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <motion.div className="contact__field" variants={itemVariants}>
            <label htmlFor="contact-name">Name</label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your name"
            />
          </motion.div>

          <motion.div className="contact__field" variants={itemVariants}>
            <label htmlFor="contact-email">Email</label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
            />
          </motion.div>

          <motion.div className="contact__field" variants={itemVariants}>
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              placeholder="What's this about?"
            />
          </motion.div>

          <motion.div className="contact__field" variants={itemVariants}>
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={5}
              placeholder="Tell me about your project..."
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <button
              type="submit"
              className="contact__submit"
              disabled={status === STATUS.SENDING}
            >
              {status === STATUS.SENDING ? (
                'Sending...'
              ) : (
                <>
                  Send Message
                  <Send size={16} strokeWidth={2} aria-hidden="true" />
                </>
              )}
            </button>

            {status === STATUS.SUCCESS && (
              <p className="contact__status contact__status--success" role="status">
                Message sent — I&apos;ll get back to you soon.
              </p>
            )}
            {status === STATUS.ERROR && (
              <p className="contact__status contact__status--error" role="alert">
                Something went wrong. Please try again or reach out via
                email.
              </p>
            )}
          </motion.div>
        </motion.form>
      </div>
    </section>
  )
}
