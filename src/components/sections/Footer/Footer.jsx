import { motion } from 'framer-motion'
import { ArrowUp, Briefcase, CodeXml, Mail } from 'lucide-react'
import './Footer.css'

const EASE = [0.22, 1, 0.36, 1]
const viewport = { once: true, amount: 0.3 }

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    icon: CodeXml,
    href: 'https://github.com/ahmedhh78km-bit',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    icon: Briefcase,
    href: 'https://www.linkedin.com/in/ahmed-khairy-344950365',
  },
  {
    id: 'email',
    label: 'Email',
    icon: Mail,
    href: 'mailto:ahmedhh.78km@gmail.com',
  },
]

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer__main"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <a href="#top" className="footer__logo" aria-label="Back to top">
            AK.
          </a>

          <h2 className="footer__statement">
            Building thoughtful digital experiences,{' '}
            <span className="gradient-text">one project at a time.</span>
          </h2>

          <nav className="footer__nav" aria-label="Footer">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="footer__nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer__social">
            {SOCIAL_LINKS.map(({ id, label, icon: Icon, href }) => (
              <a
                key={id}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="footer__social-link"
                aria-label={label}
              >
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © 2026 Ahmed Khairy. All rights reserved.
          </p>
          <button
            type="button"
            className="footer__top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <ArrowUp size={16} strokeWidth={2} aria-hidden="true" />
            Top
          </button>
        </div>
      </div>
    </footer>
  )
}
