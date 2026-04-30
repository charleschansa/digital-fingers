import React from 'react'

export default function ServiceSection({ title, subtitle, features = [], cta = 'Contact Us' }) {
  return (
    <section className="section service-section reveal">
      <div className="container">
        <div className="service-inner">
          <div className="service-copy">
            <h2>{title}</h2>
            <p className="muted">{subtitle}</p>
            <ul className="features">
              {features.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
            <div style={{ marginTop: 18 }}>
              <button className="btn btn-primary" type="button">{cta}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
