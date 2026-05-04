import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionIntro from '../components/ui/SectionIntro'
import ImageBand from '../components/ui/ImageBand'
import { flagshipProduct, services } from '../content/siteContent'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

function ServiceVisual({ src, alt, className = '' }) {
  return (
    <div className={`site-image-frame service-visual-card ${className}`}>
      <img src={src} alt={alt} className="site-section-image" loading="lazy" />
      <div className="site-image-overlay" aria-hidden="true" />
    </div>
  )
}

function MotionSection({ children, className = '', delay = 0 }) {
  return (
    <motion.section
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.section>
  )
}

export default function ServicesPage() {
  return (
    <main className="page">
      <section className="services-hero">
        <div className="container services-hero-shell">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <ImageBand
              className="services-hero-content services-hero-band hero-full-bleed"
              contentClassName="services-hero-band-content"
              eyebrow="Our Services"
              title="Services built to help businesses grow with confidence."
              titleTag="h1"
              text="Digital Fingers delivers practical software, AI, websites, automation, consulting, and training for businesses that want better systems and stronger execution."
              image="/business analytics.jpg"
              imageAlt="Modern business analytics interface representing Digital Fingers services"
            />
          </motion.div>
        </div>
      </section>

      <MotionSection className="section" delay={0.05}>
        <div className="container">
          <SectionIntro
            eyebrow="What We Offer"
            title="Clear service lines, presented in a cleaner modern layout."
            text="Our services are designed to support businesses at different stages of growth, from first digital steps to more advanced systems and automation."
          />
          <div className="card-grid card-grid-3 services-showcase-grid">
            {services.map((service, index) => (
              <article key={service.title} className="feature-card services-showcase-card">
                <ServiceVisual src={service.image} alt={service.alt} className="services-showcase-media" />
                <div className="services-showcase-copy">
                  <p className="status-pill">0{index + 1}</p>
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                  <ul className="detail-list services-showcase-points">
                    {service.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <Link to="/contact" className="btn btn-secondary inline-cta">
                    {service.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section section-alt" delay={0.08}>
        <div className="container">
          <SectionIntro
            eyebrow="BizOps"
            title="BizOps fits here as our business operations product, not as a replacement for our services."
            text="When a business needs one connected system for operations, BizOps becomes a strong option inside the wider range of solutions we deliver."
          />
          <div className="bizops-service-panel">
            <div className="glass-panel bizops-service-copy">
              <p className="section-text">{flagshipProduct.summary}</p>
              <p className="section-text">{flagshipProduct.body}</p>
              <div className="bizops-service-modules">
                {flagshipProduct.modules.map((module) => (
                  <span key={module.title} className="bizops-service-chip">
                    {module.title}
                  </span>
                ))}
              </div>
              <div className="actions">
                <Link to="/solutions#bizops" className="btn btn-primary">
                  Explore BizOps
                </Link>
                <Link to="/contact" className="btn btn-secondary">
                  Request Demo
                </Link>
              </div>
            </div>
            <ServiceVisual
              src="/our crm 2.jpg"
              alt="BizOps dashboard showing connected customer, billing, and workflow management"
              className="bizops-service-visual"
            />
          </div>
        </div>
      </MotionSection>
    </main>
  )
}
