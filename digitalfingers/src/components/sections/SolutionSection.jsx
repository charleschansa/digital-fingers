import React from 'react'
import Cta from '../ui/Cta'

export default function SolutionSection({ name, description, features = [], problemSolved, ctaText = 'Request Demo' }) {
  return (
    <section className="section solution-section reveal">
      <div className="container">
        <div className="solution-inner">
          <div className="solution-copy">
            <h2>{name}</h2>
            <p className="description">{description}</p>
            
            <div className="solution-part">
              <h3>Features</h3>
              <ul className="features">
                {features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </div>

            <div className="solution-part">
              <h3>Problem Solved</h3>
              <p>{problemSolved}</p>
            </div>

            <div style={{ marginTop: 24 }}>
              <Cta text={ctaText} variant="primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
