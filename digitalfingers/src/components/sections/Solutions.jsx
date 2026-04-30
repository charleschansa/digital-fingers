export default function Solutions({ solutions = [], activeIndex = 0 }) {
  return (
    <section className="section" id="solutions">
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow">Ready-to-shape ideas</p>
          <h2>Solution starters we can tailor to your operation</h2>
        </div>
        <div className="grid three">
          {solutions.map((sol, i) => (
            <article key={sol.title} className={`card solution-card reveal ${i === activeIndex ? 'active' : ''}`}>
              <p className="status-pill">{i === activeIndex ? 'Featured' : 'Preview'}</p>
              <h3>{sol.title}</h3>
              <p className="muted">{sol.description}</p>
            </article>
          ))}
        </div>
        <div className="section-action">
          <a className="btn btn-secondary" href="/solutions">
            View Solutions
          </a>
        </div>
      </div>
    </section>
  )
}
