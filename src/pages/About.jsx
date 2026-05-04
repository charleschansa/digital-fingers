import { motion } from 'framer-motion'
import SectionIntro from '../components/ui/SectionIntro'
import ImageBand from '../components/ui/ImageBand'

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
}

const identityCards = [
  {
    title: 'Mission',
    text: 'To empower businesses through innovative technological solutions and help them grow, optimize, and scale efficiently.',
    icon: 'target',
  },
  {
    title: 'Vision',
    text: 'To become a leading digital solutions provider in Zambia, recognized for delivering high-quality, innovative, and impactful technology solutions.',
    icon: 'eye',
  },
  {
    title: 'Purpose',
    text: 'To bridge the gap between businesses and technology by providing accessible, reliable, and scalable digital solutions.',
    icon: 'idea',
  },
]

const approachSteps = [
  {
    title: 'Understand',
    text: 'We take time to understand your business, challenges, and goals.',
    icon: 'understand',
  },
  {
    title: 'Design',
    text: 'We create solutions tailored to your specific needs.',
    icon: 'design',
  },
  {
    title: 'Build',
    text: 'We develop reliable, scalable, and efficient systems.',
    icon: 'build',
  },
  {
    title: 'Deliver & Support',
    text: 'We ensure smooth deployment and continuous support.',
    icon: 'deliver',
  },
]

const teamMembers = [
  {
    name: 'Charles Chansa',
    role: 'Founder & Lead Developer',
    text: 'Leads technical development, system design, and innovation.',
  },
  {
    name: 'Paul Ndashe',
    role: 'Creative Designer',
    text: 'Responsible for branding, design, and visual identity.',
  },
  {
    name: 'Business Administrator',
    role: 'Operations & Coordination',
    text: 'Manages operations, finance, and client coordination.',
  },
  {
    name: 'Sales & Marketing',
    role: 'Growth & Partnerships',
    text: 'Drives growth, partnerships, and brand visibility.',
  },
  {
    name: 'IT Consultant',
    role: 'Strategic Technology Advisor',
    text: 'Provides strategic guidance on technology and systems.',
  },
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

function AboutImage({ src, alt, className = '', overlay = false }) {
  return (
    <div className={`site-image-frame ${className}`}>
      <img src={src} alt={alt} className="site-section-image" loading="lazy" />
      {overlay ? <div className="site-image-overlay" aria-hidden="true" /> : null}
    </div>
  )
}

function IdentityIcon({ type }) {
  if (type === 'eye') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
        <path d="M12 15.5A3.5 3.5 0 1 0 12 8.5a3.5 3.5 0 0 0 0 7Z" />
      </svg>
    )
  }

  if (type === 'idea') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.8c.64.49 1 1.22 1 2V18h6v-1.2c0-.78.36-1.51 1-2A7 7 0 0 0 12 2Z" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v4M12 17v4M4 12h4M16 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M17.7 6.3l-2.8 2.8M9.1 14.9l-2.8 2.8" />
      <circle cx="12" cy="12" r="3.5" />
    </svg>
  )
}

function ApproachIcon({ type }) {
  const icons = {
    understand: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m21 21-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" />
      </svg>
    ),
    design: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 5h16M4 12h7M4 19h10M15 10l2 2 4-4" />
      </svg>
    ),
    build: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 8 4 12l4 4M16 8l4 4-4 4M13 5l-2 14" />
      </svg>
    ),
    deliver: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 19c5-1 9-5 10-10l4-4 1 1-4 4c-1 5-5 9-10 10l-1-1ZM9 15l-2 2M13 11l2-2" />
      </svg>
    ),
  }

  return icons[type]
}

function TeamAvatar({ name }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')

  return <div className="team-avatar">{initials}</div>
}

export default function AboutPage() {
  return (
    <main className="page">
      <section className="about-hero">
        <div className="container about-hero-shell">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <ImageBand
              className="services-hero-content services-hero-band hero-full-bleed"
              contentClassName="services-hero-band-content"
              eyebrow="About Digital Fingers ZM"
              title="About Digital Fingers ZM"
              titleTag="h1"
              text="We are a digital solutions company that builds practical systems and helps businesses scale through technology, with BizOps positioned as one of our key products."
              image="/creatives desk.jpg"
              imageAlt="Developer workspace representing the Digital Fingers team"
            />
          </motion.div>
        </div>
      </section>

      <MotionSection className="section" delay={0.05}>
        <div className="container split-panel about-who-layout">
          <div>
            <SectionIntro
              eyebrow="Core Identity"
              title="Who We Are"
              text="Digital Fingers ZM is a digital solutions company founded in 2022, committed to helping businesses simplify operations and achieve sustainable growth through practical systems."
            />
            <p className="section-text about-copy-block">
              BizOps is a key product we have built to help businesses simplify operations, reduce manual work, and manage key activities through one unified system.
            </p>
            <p className="section-text about-copy-block">
              Alongside BizOps, we continue to deliver custom software, AI solutions, websites, automation services, consulting, and training.
            </p>
          </div>
          <div className="about-visual-wrap">
            <AboutImage
              src="/creatives desk.jpg"
              alt="Developer workspace representing the Digital Fingers team"
              className="about-visual"
              overlay
            />
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section section-alt" delay={0.08}>
        <div className="container">
          <SectionIntro
            eyebrow="Mission & Vision"
            title="Mission, Vision and Purpose"
            text="These guiding ideas define why we exist, what we are building toward, and how we think about technology in business."
          />
          <div className="card-grid card-grid-3 about-identity-grid">
            {identityCards.map((item) => (
              <article key={item.title} className="glass-card about-identity-card">
                <div className="about-icon-wrap">
                  <IdentityIcon type={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section" delay={0.1}>
        <div className="container split-panel about-what-layout">
          <div className="about-visual-wrap order-first-mobile">
            <AboutImage
              src="/our crm.jpg"
              alt="Software dashboard screens representing what Digital Fingers builds"
              className="about-visual"
              overlay
            />
          </div>
          <div>
            <SectionIntro
              eyebrow="Positioning"
              title="What We Do"
              text="We build systems and deliver digital services that help businesses grow, improve efficiency, and operate with more clarity."
            />
            <p className="section-text about-copy-block">
              BizOps is an important part of what we offer for business operations, but it is not our only focus. It sits alongside a broader set of digital services and solution work.
            </p>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section section-alt" delay={0.11}>
        <div className="container about-purpose-band">
          <SectionIntro
            eyebrow="BizOps"
            title="Our Business Operations Product"
            text="BizOps represents our commitment to solving real business challenges. It helps businesses simplify operations, reduce manual work, and run more efficiently through one unified system."
          />
        </div>
      </MotionSection>

      <MotionSection className="section section-alt" delay={0.12}>
        <div className="container">
          <SectionIntro
            eyebrow="How We Think"
            title="Our Approach"
            text="A simple and practical process keeps every project focused on results, relevance, and long-term usefulness."
          />
          <div className="card-grid card-grid-4 about-approach-grid">
            {approachSteps.map((step, index) => (
              <article key={step.title} className="step-card about-approach-card">
                <div className="process-icon about-process-icon">
                  <ApproachIcon type={step.icon} />
                </div>
                <span>0{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section" delay={0.14}>
        <div className="container">
          <SectionIntro
            eyebrow="Trust"
            title="Our Team"
            text="The people behind Digital Fingers bring together technology, design, operations, and business thinking."
          />
          <div className="card-grid card-grid-3 about-team-grid">
            {teamMembers.map((member) => (
              <article key={member.name} className="glass-card team-card">
                <TeamAvatar name={member.name} />
                <h3>{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p>{member.text}</p>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section section-alt" delay={0.16}>
        <div className="container about-purpose-band">
          <SectionIntro
            eyebrow="Why We Exist"
            title="Why We Exist"
            text="Many businesses struggle with complexity, disconnected tools, and manual processes. We exist to help them move to simpler, more efficient operations through the right mix of products, services, and digital systems."
          />
        </div>
      </MotionSection>
    </main>
  )
}
