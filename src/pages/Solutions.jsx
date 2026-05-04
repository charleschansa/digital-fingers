import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import emailjs from 'emailjs-com'
import SectionIntro from '../components/ui/SectionIntro'
import ImageBand from '../components/ui/ImageBand'
import {
  flagshipProduct,
  inquiryOptions,
  otherSolutions,
} from '../content/siteContent'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

const initialFormState = {
  name: '',
  email: '',
  businessName: '',
  solutionInterestedIn: inquiryOptions[0],
  message: '',
}

const emailJsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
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

function SolutionImage({ src, alt, className = '', overlay = false }) {
  return (
    <div className={`site-image-frame ${className}`}>
      <img src={src} alt={alt} className="site-section-image" loading="lazy" />
      {overlay ? <div className="site-image-overlay" aria-hidden="true" /> : null}
    </div>
  )
}

export default function SolutionsPage() {
  const [formState, setFormState] = useState(initialFormState)
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' })

  function handleChange(event) {
    const { name, value } = event.target
    setFormState((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!emailJsConfig.serviceId || !emailJsConfig.templateId || !emailJsConfig.publicKey) {
      setSubmitState({
        status: 'error',
        message: 'Email setup is not complete yet. Please add the EmailJS keys or contact us directly.',
      })
      return
    }

    setSubmitState({ status: 'submitting', message: 'Sending your demo request...' })

    try {
      await emailjs.send(
        emailJsConfig.serviceId,
        emailJsConfig.templateId,
        formState,
        emailJsConfig.publicKey,
      )

      setFormState(initialFormState)
      setSubmitState({
        status: 'success',
        message: 'Your request has been sent. We will get back to you shortly.',
      })
    } catch {
      setSubmitState({
        status: 'error',
        message: 'We could not send the form just now. Please try again or contact us directly.',
      })
    }
  }

  return (
    <main className="page">
      <section className="solutions-hero">
        <div className="container solutions-hero-shell">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <ImageBand
              className="solutions-hero-content services-hero-band hero-full-bleed"
              contentClassName="services-hero-band-content"
              eyebrow="Solutions"
              title="Products and systems built for real business needs."
              titleTag="h1"
              text="BizOps is our business operations product, supported by other focused systems that show the range of solutions Digital Fingers can design and deliver."
              image="/our crm 2.jpg"
              imageAlt="Software dashboard collage representing Digital Fingers solutions"
            />
          </motion.div>
        </div>
      </section>

      <MotionSection className="section" delay={0.05}>
        <div className="container split-panel solutions-positioning-layout">
          <div>
            <SectionIntro eyebrow="BizOps" title="BizOps comes first." text={flagshipProduct.summary} />
            <p className="section-text solutions-positioning-text">
              {flagshipProduct.positioning} The rest of this page highlights other systems and solution work, not core service lines.
            </p>
          </div>
          <div className="solutions-positioning-visual">
            <SolutionImage
              src="/DASHBOARD.jpg"
              alt="BizOps dashboard showing practical business operations management in use"
              className="solution-product-visual"
              overlay
            />
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section section-alt" delay={0.06}>
        <div className="container" id="bizops">
          <div className="solutions-product-grid">
            <div className="solutions-product-copy">
              <p className="status-pill">01</p>
              <h2>{flagshipProduct.title}</h2>
              <p className="solution-detail-summary">{flagshipProduct.body}</p>

              <div className="solutions-feature-block">
                <p className="label">Problem It Solves</p>
                <ul className="detail-list">
                  {flagshipProduct.challenges.map((challenge) => (
                    <li key={challenge}>{challenge}</li>
                  ))}
                </ul>
              </div>

              <div className="solutions-feature-block">
                <p className="label">Core Modules</p>
                <ul className="detail-list">
                  {flagshipProduct.modules.map((module) => (
                    <li key={module.title}>{module.title}</li>
                  ))}
                </ul>
              </div>

              <div className="actions solutions-product-actions">
                <Link to="/contact" className="btn btn-primary">
                  Request Demo
                </Link>
                <Link to="/services" className="btn btn-secondary">
                  View Services
                </Link>
              </div>
            </div>

            <div className="solutions-product-visual-wrap">
              <SolutionImage
                src="/products dashboard.jpg"
                alt="BizOps business operations dashboard with customer, billing, and workflow management"
                className="solution-product-visual"
                overlay
              />
            </div>
          </div>

          <div className="card-grid card-grid-3 bizops-module-grid">
            {flagshipProduct.modules.map((module) => (
              <article key={module.title} className="feature-card bizops-module-card">
                <h3>{module.title}</h3>
                <p>{module.text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section" delay={0.08}>
        <div className="container">
          <SectionIntro
            eyebrow="Other Systems"
            title="Other solutions and systems."
            text="These are additional products, client systems, and focused solution builds that demonstrate the breadth of our work."
          />
          <div className="card-grid card-grid-3 portfolio-showcase-grid">
            {otherSolutions.map((solution, index) => (
              <article key={solution.title} className="feature-card portfolio-grid-card">
                <div className="portfolio-grid-media">
                  <SolutionImage
                    src={solution.image}
                    alt={solution.title}
                    className="portfolio-visual"
                    overlay
                  />
                </div>
                <div className="portfolio-grid-copy">
                  <p className="status-pill">0{index + 2}</p>
                  <h3>{solution.title}</h3>
                  <p>{solution.summary}</p>
                  <p>{solution.problemSolved}</p>
                  <Link to="/portfolio" className="text-link">
                    View related work
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section section-alt" delay={0.1}>
        <div className="container split-panel solutions-demo-layout">
          <div className="glass-panel contact-form-panel solutions-demo-form-panel">
            <p className="eyebrow">Request a Demo</p>
            <h2>Interested in BizOps or another system?</h2>
            <p className="section-text">
              Tell us what you&apos;re exploring and we&apos;ll recommend the best next step.
            </p>

            <form className="demo-form contact-form" onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="name">Name *</label>
                <input id="name" name="name" type="text" value={formState.name} onChange={handleChange} required />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email *</label>
                <input id="email" name="email" type="email" value={formState.email} onChange={handleChange} required />
              </div>

              <div className="form-field">
                <label htmlFor="businessName">Business Name</label>
                <input id="businessName" name="businessName" type="text" value={formState.businessName} onChange={handleChange} />
              </div>

              <div className="form-field">
                <label htmlFor="solutionInterestedIn">Solution Interested In</label>
                <select id="solutionInterestedIn" name="solutionInterestedIn" value={formState.solutionInterestedIn} onChange={handleChange}>
                  {inquiryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-field form-field-full">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows="5" value={formState.message} onChange={handleChange} />
              </div>

              <button type="submit" className="btn btn-primary form-submit" disabled={submitState.status === 'submitting'}>
                {submitState.status === 'submitting' ? 'Sending...' : 'Send Request'}
              </button>

              {submitState.message ? (
                <p
                  className={`form-status ${submitState.status === 'success' ? 'is-success' : submitState.status === 'error' ? 'is-error' : ''}`}
                  role="status"
                >
                  {submitState.message}
                </p>
              ) : null}
            </form>
          </div>

          <div className="solutions-demo-preview">
            <SolutionImage
              src="/products dashboard.jpg"
              alt="Dashboard preview for product and system demo requests"
              className="solution-product-visual"
              overlay
            />
          </div>
        </div>
      </MotionSection>
    </main>
  )
}
