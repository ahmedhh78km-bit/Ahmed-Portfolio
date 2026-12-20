import { motion } from 'framer-motion'
import { services } from '../../../data/services'
import './Services.css'

const EASE = [0.22, 1, 0.36, 1]
const viewport = { once: true, amount: 0.25 }

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
}

const headerVariants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

const cardVariants = (direction) => ({
  hidden: { opacity: 0, x: direction === 'left' ? -48 : 48, y: 24 },
  show: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
})

function ServiceCard({ service, index, direction }) {
  const Icon = service.icon
  const side = direction === 'left' ? 'left' : 'right'

  return (
    <motion.li
      className={`services__item services__item--${side}`}
      variants={cardVariants(direction)}
    >
      <article className="services__card">
        <span className="services__card-number-bg" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="services__card-top">
          <span className="services__icon" aria-hidden="true">
            <Icon size={20} strokeWidth={1.75} />
          </span>
          <span className="services__card-number" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <h3 className="services__card-title">{service.title}</h3>
        <p className="services__card-description">{service.description}</p>
      </article>
      <div className="services__node" aria-hidden="true">
        <span className="services__connector" />
        <span className="services__dot" />
      </div>
    </motion.li>
  )
}

export default function Services() {
  return (
    <section
      id="services"
      className="services section"
      aria-labelledby="services-title"
    >
      <div className="container">
        <motion.div
          className="services__header"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <motion.p className="services__eyebrow" variants={headerVariants}>
            Services
          </motion.p>
          <motion.h2
            id="services-title"
            className="services__title"
            variants={headerVariants}
          >
            What I Can Do <span className="gradient-text">For You</span>
          </motion.h2>
        </motion.div>

        <div className="services__track">
          {/* Central timeline line — reveals on scroll */}
          <motion.div
            className="services__line"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, ease: EASE }}
          />

          <motion.ol
            className="services__timeline"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
          >
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                direction={index % 2 === 0 ? 'left' : 'right'}
              />
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  )
}
