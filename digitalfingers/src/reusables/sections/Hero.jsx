export default function Hero({ title, subtitle, ctaPrimary, ctaSecondary, images = {} }) {
  const { background, illustration } = images

  const style = background
    ? { backgroundImage: `url(${background})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : {}

  return (
    <section className="section hero-block" style={style}>
      <div className="container hero-inner reveal">
        <div className="hero-copy">
          <p className="eyebrow">Digital Fingers ZM</p>
          <h1>{title}</h1>
          <p className="subtext">{subtitle}</p>
          <div className="hero-proof" aria-label="Company strengths">
            <span>Strategy</span>
            <span>Build</span>
            <span>Automation</span>
            <span>Support</span>
          </div>
          <div className="actions">
            <a className="btn btn-primary" href="#contact">{ctaPrimary}</a>
            <a className="btn btn-secondary" href="#services">{ctaSecondary}</a>
          </div>
        </div>
        {illustration && (
          <div className="hero-visual">
            <img src={illustration} alt="Digital business dashboard illustration" />
            <div className="hero-metric metric-top">
              <strong>24/7</strong>
              <span>digital workflows</span>
            </div>
            <div className="hero-metric metric-bottom">
              <strong>3x</strong>
              <span>faster handoffs</span>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
