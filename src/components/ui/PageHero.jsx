import { Link } from 'react-router-dom'

export default function PageHero({
  eyebrow,
  title,
  description,
  primaryLabel = 'Talk to us',
  primaryTo = '/contact',
  secondaryLabel,
  secondaryTo,
  secondaryHref,
  stats,
  panelEyebrow = 'Positioning',
  panelTitle = 'We turn growth goals into usable systems.',
  panelText = 'BizOps, websites, internal tools, and AI workflows designed to simplify operations and create business momentum.',
  highlights = [],
}) {
  return (
    <section className="hero-panel">
      <div className="container hero-grid">
        <div className="hero-copy hero-fade">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lead">{description}</p>

          {highlights.length ? (
            <div className="hero-highlights">
              {highlights.map((item) => (
                <span key={item} className="hero-highlight-pill">
                  {item}
                </span>
              ))}
            </div>
          ) : null}

          <div className="actions">
            <Link to={primaryTo} className="btn btn-primary">
              {primaryLabel}
            </Link>
            {secondaryLabel && secondaryHref ? (
              <a
                href={secondaryHref}
                className="btn btn-secondary"
                target="_blank"
                rel="noreferrer"
              >
                {secondaryLabel}
              </a>
            ) : null}
            {secondaryLabel && secondaryTo && !secondaryHref ? (
              <Link to={secondaryTo} className="btn btn-secondary">
                {secondaryLabel}
              </Link>
            ) : null}
          </div>
        </div>

        <div className="hero-aside hero-fade hero-fade-delay">
          <div className="hero-card hero-card-primary">
            <p className="eyebrow">{panelEyebrow}</p>
            <h2>{panelTitle}</h2>
            <p>{panelText}</p>
          </div>

          {stats?.length ? (
            <div className="stats-grid">
              {stats.map((item) => (
                <article key={item.label} className="stat-card">
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
