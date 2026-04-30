export default function Portfolio() {
  return (
    <section className="section alt" id="portfolio">
      <div className="container">
        <div className="section-heading reveal">
          <p className="eyebrow">How work lands</p>
          <h2>Clean, reliable builds with business-first interfaces</h2>
        </div>
        <div className="grid two">
          <article className="card portfolio-card reveal">
            <p className="status-pill">Systems</p>
            <h3>Operational dashboards</h3>
            <p>Internal tools that surface the right data, keep records organized, and make everyday decisions easier.</p>
          </article>
          <article className="card portfolio-card reveal">
            <p className="status-pill">Experience</p>
            <h3>Clean customer journeys</h3>
            <p>Modern pages and workflows that help customers understand, act, book, buy, or ask for help without friction.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
