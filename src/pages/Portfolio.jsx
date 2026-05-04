import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionIntro from '../components/ui/SectionIntro'
import ImageBand from '../components/ui/ImageBand'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

const portfolioCards = [
  {
    title: 'Pharmacy Management System',
    description: 'A pharmacy operations platform built to automate stock, orders, service flow, and reporting.',
    image: '/products dashboard.jpg',
    alt: 'Pharmacy dashboard interface showing stock and reporting features',
  },
  {
    title: 'Business Website Development',
    description: 'A modern responsive website created to improve online presence, engagement, and conversions.',
    image: '/web desgn.jpg',
    alt: 'Responsive business website mockup across devices',
  },
  {
    title: 'AI Chatbot System',
    description: 'An automated chatbot experience built to improve response speed and customer support efficiency.',
    image: '/ARTIFICIAL INTELIGENCE.jpg',
    alt: 'AI visual representing automated chatbot support',
  },
]

const featuredProjects = [
  {
    title: 'Pharmacy Management System',
    problem: 'Managing inventory and orders manually led to inefficiencies and errors.',
    solution:
      'We developed a digital system to automate inventory tracking, manage orders, and improve overall operations.',
    results: [
      'Improved efficiency',
      'Reduced manual errors',
      'Better tracking and reporting',
    ],
    layout: 'text-left',
    image: '/DASHBOARD.jpg',
    alt: 'Full pharmacy dashboard with data tables and analytics',
  },
  {
    title: 'Business Website Development',
    problem: 'Weak online presence and low engagement.',
    solution:
      'Designed and developed a modern, responsive website optimized for user experience and conversions.',
    results: [
      'Improved visibility',
      'Better user engagement',
      'Increased inquiries',
    ],
    layout: 'text-right',
    image: '/web desgn.jpg',
    alt: 'Website design showcase on a modern screen',
  },
  {
    title: 'AI Chatbot System',
    problem: 'Slow response time to customer inquiries.',
    solution:
      'Built an automated chatbot system to handle customer interactions efficiently.',
    results: [
      'Faster response time',
      'Reduced workload',
      'Improved customer experience',
    ],
    layout: 'text-left',
    image: '/ARTIFICIAL INTELIGENCE.jpg',
    alt: 'Blue AI interface visual representing chatbot intelligence',
  },
]

const impactStats = [
  { value: '20+', label: 'Projects Completed' },
  { value: '10+', label: 'Systems Built' },
  { value: '95%', label: 'Client Satisfaction' },
  { value: '60%', label: 'Efficiency Improvements' },
]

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

function PortfolioImage({ src, alt, className = '', overlay = false }) {
  return (
    <div className={`site-image-frame ${className}`}>
      <img src={src} alt={alt} className="site-section-image" loading="lazy" />
      {overlay ? <div className="site-image-overlay" aria-hidden="true" /> : null}
    </div>
  )
}

export default function PortfolioPage() {
  return (
    <main className="page">
      <section className="portfolio-hero">
        <div className="container portfolio-hero-shell">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <ImageBand
              className="portfolio-hero-content services-hero-band hero-full-bleed"
              contentClassName="services-hero-band-content"
              eyebrow="Our Work"
              title="Our Work"
              titleTag="h1"
              text="A showcase of projects and systems we&apos;ve developed to help businesses grow, optimize, and scale through technology."
              image="/our crm 2.jpg"
              imageAlt="Business website and digital product showcase representing Digital Fingers portfolio"
            />
          </motion.div>
        </div>
      </section>

      <MotionSection className="section" delay={0.05}>
        <div className="container split-panel portfolio-intro-layout">
          <div>
            <SectionIntro
              eyebrow="Trust Builder"
              title="Real work, real business value"
              text="At Digital Fingers ZM, every project we deliver is focused on solving real problems and creating measurable value."
            />
            <p className="section-text portfolio-intro-text">
              From custom systems to modern digital platforms, our work reflects our commitment to quality, innovation, and business impact.
            </p>
          </div>
          <div className="portfolio-intro-visual">
            <PortfolioImage
              src="/our crm 2.jpg"
              alt="Business system dashboard preview"
              className="portfolio-visual"
              overlay
            />
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section section-alt" delay={0.08}>
        <div className="container">
          <SectionIntro
            eyebrow="Portfolio Grid"
            title="Project Showcase"
            text="The first impression should be visual proof. Every card below is image-led, clean, and designed to reinforce trust."
          />
          <div className="card-grid card-grid-3 portfolio-showcase-grid">
            {portfolioCards.map((item) => (
              <article key={item.title} className="feature-card portfolio-grid-card">
                <div className="portfolio-grid-media">
                  <PortfolioImage src={item.image} alt={item.alt} className="portfolio-visual" overlay />
                </div>
                <div className="portfolio-grid-copy">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <Link to="/contact" className="text-link">
                    View Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      {featuredProjects.map((project, index) => {
        const textBlock = (
          <div className="portfolio-feature-copy">
            <p className="status-pill">0{index + 1}</p>
            <h2>{project.title}</h2>

            <div className="portfolio-feature-block">
              <p className="label">Client Problem</p>
              <p className="section-text">{project.problem}</p>
            </div>

            <div className="portfolio-feature-block">
              <p className="label">Solution</p>
              <p className="section-text">{project.solution}</p>
            </div>

            <div className="portfolio-feature-block">
              <p className="label">Results</p>
              <ul className="detail-list">
                {project.results.map((result) => (
                  <li key={result}>{result}</li>
                ))}
              </ul>
            </div>
          </div>
        )

        const visualBlock = (
          <div className="portfolio-feature-visual">
            <PortfolioImage src={project.image} alt={project.alt} className="portfolio-visual" overlay />
          </div>
        )

        return (
          <MotionSection
            key={project.title}
            className={`section ${index % 2 === 1 ? 'section-alt' : ''}`}
            delay={0.06}
          >
            <div className={`container portfolio-feature-grid ${project.layout === 'text-right' ? 'is-reversed' : ''}`}>
              {project.layout === 'text-right' ? visualBlock : textBlock}
              {project.layout === 'text-right' ? textBlock : visualBlock}
            </div>
          </MotionSection>
        )
      })}

      <MotionSection className="section" delay={0.1}>
        <div className="container">
          <SectionIntro
            eyebrow="Impact"
            title="Results and Measurable Impact"
            text="Our work is driven by results and measurable impact."
          />
          <div className="card-grid card-grid-4 impact-grid">
            {impactStats.map((item) => (
              <article key={item.label} className="glass-card impact-card">
                <div className="impact-icon" aria-hidden="true" />
                <strong>{item.value}</strong>
                <p>{item.label}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>
    </main>
  )
}
