export default function Services({ services = [] }) {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow">What we build</p>
          <h2>Technology services for growing businesses</h2>
          <p className="subtext">Pick a focused service or combine them into one complete digital workflow.</p>
        </div>
        <div className="grid six">
          {services.map((s, i) => (
            <article key={s.title} className="card service-card reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <span className="card-index">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
