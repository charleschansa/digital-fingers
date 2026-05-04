import SectionIntro from '../components/ui/SectionIntro'
import ImageBand from '../components/ui/ImageBand'
import { industries } from '../content/siteContent'

export default function IndustriesPage() {
  return (
    <main className="page">
      <section className="section industry-hero-section">
        <div className="container">
          <ImageBand
            className="industry-hero-band hero-full-bleed"
            contentClassName="industry-hero-band-content"
            eyebrow="Industries"
            title="Sector-aware solutions for teams that need efficient, scalable operations"
            titleTag="h1"
            text="Industry relevance builds trust quickly. This page shows where our thinking naturally fits and what kinds of pressure points we solve."
            image="/infgraphic.jpg"
            imageAlt="Infographic style visual representing multiple industries and business systems"
            primaryLabel="Talk through your industry"
            primaryTo="/contact"
            secondaryLabel="View services"
            secondaryTo="/services"
          >
            <div className="hero-highlights">
              {['Healthcare', 'Retail', 'Professional services', 'SMEs'].map((item) => (
                <span key={item} className="hero-highlight-pill">
                  {item}
                </span>
              ))}
            </div>
          </ImageBand>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            title="Built to flex across sectors"
            text="The strongest opportunities often come from translating proven workflows into new industries without carrying over unnecessary complexity."
          />
          <div className="card-grid card-grid-2">
            {industries.map((industry) => (
              <article key={industry.title} className="feature-card">
                <h3>{industry.title}</h3>
                <p>{industry.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
