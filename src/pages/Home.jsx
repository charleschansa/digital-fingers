import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SectionIntro from '../components/ui/SectionIntro'
import ImageBand from '../components/ui/ImageBand'
import {
  clientSites,
  flagshipProduct,
  otherSolutions,
  processSteps,
  services,
  stats,
} from '../content/siteContent'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

const serviceIcons = {
  'Custom Software Development': (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 8 4 12l4 4M16 8l4 4-4 4M13 5l-2 14" />
    </svg>
  ),
  'AI & Smart Solutions': (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v4M12 17v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M3 12h4M17 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z" />
    </svg>
  ),
  'Website & Digital Presence': (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5h16v14H4zM4 9h16M9 19V9" />
    </svg>
  ),
  'Business Automation & Digital Transformation': (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h5m4 0h5M12 5v5m0 4v5M7 7l3 3m4 4 3 3m0-10-3 3m-4 4-3 3" />
    </svg>
  ),
  'Tech Consulting & Advisory': (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19h16M7 15l3-4 3 2 4-6" />
      <path d="M16 7h1.5a1.5 1.5 0 0 1 0 3H16z" />
    </svg>
  ),
  'Training & Tech Education': (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 7.5 12 4l9 3.5-9 3.5-9-3.5ZM6 10.5V15c0 1.66 2.69 3 6 3s6-1.34 6-3v-4.5" />
    </svg>
  ),
}

const valuePoints = [
  {
    title: 'Business-first solutions',
    text: 'We build around the real operational problems businesses face every day.',
  },
  {
    title: 'Modern digital execution',
    text: 'From software to AI and websites, every solution is designed to be useful and current.',
  },
  {
    title: 'Clear delivery process',
    text: 'We move from idea to rollout with structure, clarity, and practical decision-making.',
  },
  {
    title: 'Designed to grow with you',
    text: 'Our systems and services are built to stay useful as your business expands.',
  },
]

const aboutPillars = [
  'Custom systems for real business needs',
  'AI, automation, and web solutions under one roof',
  'A practical team focused on growth, clarity, and results',
]

const bizopsHighlights = [
  'Customer management, staff coordination, billing, and workflow control in one connected system.',
  'Built for businesses moving away from scattered tools, duplicated effort, and manual follow-ups.',
  'Strong as a standalone product while still fitting inside the broader Digital Fingers solutions story.',
]

const bizopsStats = [
  { value: 'CRM', label: 'Customers and leads' },
  { value: 'HR', label: 'Staff and roles' },
  { value: 'Billing', label: 'Quotes and invoices' },
]

const homeSolutions = [
  otherSolutions[0],
  otherSolutions[1],
  {
    title: 'BizOps',
    summary: flagshipProduct.summary,
    image: '/our crm 2.jpg',
  },
]

const processIcons = {
  Discovery: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m21 21-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" />
    </svg>
  ),
  Planning: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5h16M4 12h7M4 19h10M15 10l2 2 4-4" />
    </svg>
  ),
  Development: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 8 4 12l4 4M16 8l4 4-4 4M13 5l-2 14" />
    </svg>
  ),
  Deployment: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 19c5-1 9-5 10-10l4-4 1 1-4 4c-1 5-5 9-10 10l-1-1ZM9 15l-2 2M13 11l2-2" />
    </svg>
  ),
}

function HomeSection({ children, className = '', delay = 0 }) {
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

function FeatureImage({ src, alt, className = '', overlay = false }) {
  return (
    <div className={`site-image-frame ${className}`}>
      <img src={src} alt={alt} className="site-section-image" loading="lazy" />
      {overlay ? <div className="site-image-overlay" aria-hidden="true" /> : null}
    </div>
  )
}

export default function HomePage() {
  return (
    <main className="page">
      <section className="hero-panel home-hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <ImageBand
              className="services-hero-content services-hero-band home-hero-band hero-full-bleed"
              contentClassName="services-hero-band-content home-hero-band-content"
              eyebrow="Digital Solutions Company"
              title="We build solutions and help businesses scale through technology."
              titleTag="h1"
              text="Digital Fingers delivers custom software, AI systems, websites, automation, consulting, and training, with BizOps presented as our business operations product."
              image="/DASHBOARD.jpg"
              imageAlt="Digital Fingers solutions showcase with business operations dashboard"
              primaryLabel="Explore Services"
              primaryTo="/services"
              secondaryLabel="View Solutions"
              secondaryTo="/solutions"
            />
          </motion.div>
        </div>
      </section>

      <HomeSection className="section home-about-section" delay={0.05}>
        <div className="home-about-surface">
          <div className="home-about-overlay" aria-hidden="true" />
          <div className="container home-about-grid">
            <div className="home-about-copy">
              <SectionIntro
                eyebrow="About Us"
                title="Digital Fingers builds digital systems that move businesses forward."
                text="We are a digital solutions company focused on practical software, AI, websites, automation, and business tools that make growth easier to manage."
              />
              <p className="section-text">
                We combine product thinking with client delivery, helping businesses adopt the right technology without losing sight of real-world operations.
              </p>
              <div className="home-about-pillars">
                {aboutPillars.map((pillar) => (
                  <span key={pillar} className="home-about-pill">
                    {pillar}
                  </span>
                ))}
              </div>
            </div>
            <div className="home-about-stats">
              {stats.map((item) => (
                <article key={item.label} className="glass-card home-about-stat">
                  <strong>{item.value}</strong>
                  <p>{item.label}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </HomeSection>

      <HomeSection className="section clients-band-section" delay={0.06}>
        <div className="client-marquee-shell client-marquee-shell-full">
          <div className="container client-band-header">
            <p className="eyebrow">Clients We&apos;ve Served</p>
            <h2>Companies and brands Digital Fingers has worked with</h2>
            <p className="section-text">
              A rolling showcase of businesses and projects we&apos;ve helped support through websites, systems, and digital solutions.
            </p>
          </div>
          <div className="client-marquee client-marquee-full">
            <div className="client-marquee-track">
              {[...clientSites, ...clientSites].map((client, index) => (
                <a
                  key={`${client.name}-top-${index}`}
                  href={client.url}
                  className="client-pill"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="client-pill-icon" aria-hidden="true">
                    {client.shortName}
                  </span>
                  <span className="client-pill-name">{client.name}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="client-marquee client-marquee-full client-marquee-secondary">
            <div className="client-marquee-track client-marquee-track-reverse">
              {[...clientSites, ...clientSites].map((client, index) => (
                <a
                  key={`${client.name}-bottom-${index}`}
                  href={client.url}
                  className="client-pill"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="client-pill-icon" aria-hidden="true">
                    {client.shortName}
                  </span>
                  <span className="client-pill-name">{client.category}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </HomeSection>

      <HomeSection className="section" delay={0.08}>
        <div className="container" id="bizops">
          <SectionIntro
            eyebrow="BizOps"
            title="A modern business operations system built to simplify how businesses run."
            text="BizOps helps teams move from scattered work and manual processes to one connected system for everyday operations."
          />
          <div className="bizops-home-shell">
            <div className="glass-panel bizops-spotlight-copy bizops-home-copy">
              <p className="status-pill">Business Operations System</p>
              <h3>{flagshipProduct.summary}</h3>
              <p className="section-text">{flagshipProduct.body}</p>
              <div className="bizops-home-stats">
                {bizopsStats.map((item) => (
                  <article key={item.value} className="bizops-stat-card">
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </article>
                ))}
              </div>
              <div className="bizops-highlight-list">
                {bizopsHighlights.map((item) => (
                  <div key={item} className="bizops-highlight-item">
                    <span className="bizops-highlight-dot" aria-hidden="true" />
                    <p>{item}</p>
                  </div>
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
            <div className="bizops-spotlight">
              <FeatureImage
                src="/our crm 2.jpg"
                alt="BizOps dashboard showing centralized customer, billing, and workflow management"
                className="bizops-home-visual"
                overlay
              />
              <div className="bizops-proof-panel">
                <div className="bizops-proof-header">
                  <span>Core modules</span>
                  <strong>Everything important in one place</strong>
                  <p className="section-text">
                    BizOps brings customer management, staff coordination, billing, and automation into one practical workspace built for real operations.
                  </p>
                </div>
                <div className="card-grid card-grid-5 bizops-module-grid modern-module-grid">
                  {flagshipProduct.modules.map((module) => (
                    <article key={module.title} className="feature-card bizops-module-card">
                      <span className="bizops-module-index">{module.title.slice(0, 2).toUpperCase()}</span>
                      <h3>{module.title}</h3>
                      <p>{module.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </HomeSection>

      <HomeSection className="section" delay={0.1}>
        <div className="container">
          <SectionIntro
            eyebrow="Core Services"
            title="Services that keep Digital Fingers strong."
            text="Our services remain central to the business and give clients clear ways to work with us beyond any single product."
          />
          <div className="card-grid card-grid-3">
            {services.map((service) => (
              <Link key={service.title} to="/services" className="feature-card feature-link service-card">
                <span className="service-icon">{serviceIcons[service.title]}</span>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </Link>
            ))}
          </div>
          <div className="section-actions">
            <Link to="/services" className="btn btn-secondary">
              View All Services
            </Link>
          </div>
        </div>
      </HomeSection>

      <HomeSection className="section section-alt" delay={0.12}>
        <div className="container">
          <SectionIntro
            eyebrow="Other Solutions"
            title="More systems we have built."
            text="Alongside BizOps, we also create focused systems that solve specific customer, operational, and workflow challenges."
          />
          <div className="card-grid card-grid-3">
            {homeSolutions.map((solution) => (
              <article key={solution.title} className="feature-card solution-showcase-card">
                <FeatureImage src={solution.image} alt={solution.title} className="portfolio-preview-frame" />
                <h3>{solution.title}</h3>
                <p>{solution.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </HomeSection>

      <HomeSection className="section value-section" delay={0.14}>
        <div className="value-section-surface value-section-full">
          <div className="value-section-overlay" aria-hidden="true" />
          <div className="container value-content">
            <SectionIntro
              eyebrow="Why Choose Us"
              title="A digital solutions partner, not a one-product story."
              text="Digital Fingers combines product thinking, service delivery, and practical execution to help businesses modernize with confidence."
            />
            <div className="value-points">
              {valuePoints.map((item) => (
                <article key={item.title} className="glass-card value-point-card">
                  <strong>{item.title}</strong>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
            <div className="card-grid card-grid-4 process-grid">
              {processSteps.map((step, index) => (
                <article key={step.title} className="step-card process-card">
                  <div className="process-icon">{processIcons[step.title]}</div>
                  <span>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
            <div className="trust-strip compact-trust-strip">
              <p className="trust-strip-title">Proven through delivered systems, websites, and operational tools.</p>
              <div className="trust-strip-metrics">
                {stats.map((item) => (
                  <article key={item.label} className="trust-strip-item">
                    <strong>{item.value}</strong>
                    <span>{item.label}</span>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </HomeSection>
    </main>
  )
}
