import React from 'react'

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
          <div className="actions">
            <button className="btn btn-primary" type="button">{ctaPrimary}</button>
            <button className="btn btn-secondary" type="button">{ctaSecondary}</button>
          </div>
        </div>
        {illustration && (
          <div className="hero-visual">
            <img src={illustration} alt="Hero visual" />
          </div>
        )}
      </div>
    </section>
  )
}
