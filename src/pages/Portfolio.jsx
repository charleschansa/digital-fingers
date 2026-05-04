import { motion } from 'framer-motion'
import SectionIntro from '../components/ui/SectionIntro'
import ImageBand from '../components/ui/ImageBand'
import { clientSites } from '../content/siteContent'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

const portfolioCards = clientSites.map((site) => ({
  title: site.name,
  description: site.summary,
  image: site.image,
  alt: `${site.name} website showcase`,
  url: site.url,
  category: site.category,
}))

const featuredProjects = [
  {
    title: 'Ultimate Training Consultants',
    problem:
      'The business needed a stronger digital platform to present training offers, support event marketing, and build trust with a wider professional audience.',
    solution:
      'We structured a modern service-led website experience that makes programs, events, and inquiry paths much easier to understand and act on.',
    results: [
      'Stronger service clarity',
      'Better event visibility',
      'A more credible training brand presence',
    ],
    layout: 'text-left',
    image: '/web design.jpg',
    alt: 'Ultimate Training Consultants website-inspired showcase',
  },
  {
    title: 'Giant Rock Global',
    problem:
      'The company needed an online presence that could communicate industrial capability, present its services clearly, and encourage quote requests.',
    solution:
      'We delivered a business website shaped around trust, service visibility, and clear calls to action for an engineering and mining audience.',
    results: [
      'Clearer service presentation',
      'More professional market positioning',
      'Improved quote-focused journey',
    ],
    layout: 'text-right',
    image: '/NETWORK ROOM.jpg',
    alt: 'Giant Rock Global industrial website-inspired showcase',
  },
  {
    title: 'Straight Edge Construction',
    problem:
      'The brand needed a stronger way to showcase its construction services, reinforce trust, and convert project interest into direct contact.',
    solution:
      'We built a bold web presence that supports project storytelling, service discovery, and practical inquiry conversion for a construction audience.',
    results: [
      'Stronger visual credibility',
      'Better service communication',
      'Cleaner client inquiry flow',
    ],
    layout: 'text-left',
    image: '/web desgn.jpg',
    alt: 'Straight Edge Construction website-inspired showcase',
  },
]

const impactStats = [
  { value: '20+', label: 'Projects Completed' },
  { value: '10+', label: 'Systems Built' },
  { value: '5+', label: 'Client Websites Live' },
  { value: 'Multiple', label: 'Industries Served' },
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
              text="A showcase of websites, systems, and digital platforms we&apos;ve developed to help businesses grow, build trust, and operate more effectively."
              image="/our crm 2.jpg"
              imageAlt="Business website and digital product showcase representing Digital Fingers portfolio"
              sliderImages={clientSites.map((site) => ({ src: site.image }))}
            />
          </motion.div>
        </div>
      </section>

      <MotionSection className="section" delay={0.05}>
        <div className="container split-panel portfolio-intro-layout">
          <div>
            <SectionIntro
              eyebrow="Trust Builder"
              title="Real client work, real business value"
              text="These are some of the websites and digital projects Digital Fingers has delivered for businesses that needed clearer positioning, stronger trust, and better online visibility."
            />
            <p className="section-text portfolio-intro-text">
              From corporate websites to product and operations systems, our portfolio reflects a practical delivery style focused on business outcomes, not just visuals.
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
            title="Selected client websites and projects"
            text="A direct look at some of the businesses and brands we have helped bring online."
          />
          <div className="card-grid card-grid-3 portfolio-showcase-grid">
            {portfolioCards.map((item) => (
              <article key={item.title} className="feature-card portfolio-grid-card">
                <div className="portfolio-grid-media">
                  <PortfolioImage src={item.image} alt={item.alt} className="portfolio-visual" overlay />
                </div>
                <div className="portfolio-grid-copy">
                  <p className="label">{item.category}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a href={item.url} className="text-link" target="_blank" rel="noreferrer">
                    Visit Website
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section" delay={0.09}>
        <div className="container">
          <SectionIntro
            eyebrow="Client Slideshow"
            title="Brands we work with"
            text="The moving strip below keeps client names visible as part of the portfolio story."
          />
          <div className="client-marquee">
            <div className="client-marquee-track">
              {[...clientSites, ...clientSites].map((client, index) => (
                <a
                  key={`${client.name}-${index}`}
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
