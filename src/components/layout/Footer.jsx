import { Link } from 'react-router-dom'

const companyLinks = [
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/solutions', 'Solutions'],
  ['/contact', 'Contact'],
]

function FooterIcon({ type }) {
  const icons = {
    about: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
        <path d="M4 20a8 8 0 0 1 16 0" />
      </svg>
    ),
    services: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 7h16M4 12h16M4 17h10" />
      </svg>
    ),
    solutions: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 6h5v5H6zM13 6h5v5h-5zM6 13h5v5H6zM13 13h5v5h-5z" />
      </svg>
    ),
    contact: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 6h16v12H4z" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
    email: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 6h16v12H4z" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    ),
    phone: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.5 4h3l1.5 4-2 1.5a15 15 0 0 0 5.5 5.5l1.5-2 4 1.5v3A2 2 0 0 1 18 20C10.82 20 4 13.18 4 6a2 2 0 0 1 2.5-2Z" />
      </svg>
    ),
    whatsapp: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 11.5A8.5 8.5 0 0 1 7.44 19l-3.44 1 1.12-3.24A8.5 8.5 0 1 1 20 11.5Z" />
        <path d="M9.5 8.5c.3-.7.6-.7.9-.7h.6c.2 0 .4 0 .5.4l.8 1.9c.1.2.1.4 0 .6l-.4.6c-.1.1-.2.3 0 .5.3.5 1 1.7 2.5 2.3.2.1.4.1.5 0l.6-.7c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.4.5v.5c0 .3-.1.6-.5.8-.4.2-1 .4-1.6.2-1-.3-2.5-1-4.1-2.5-1.6-1.6-2.3-3.1-2.6-4.1-.2-.7 0-1.3.2-1.8Z" />
      </svg>
    ),
    location: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s6-5.33 6-11a6 6 0 1 0-12 0c0 5.67 6 11 6 11Z" />
        <path d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
      </svg>
    ),
    linkedin: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 9v9M6 6.5v.01M11 18V9m0 3c0-1.66 1.34-3 3-3s3 1.34 3 3v6" />
      </svg>
    ),
    facebook: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 8h2V4h-2a4 4 0 0 0-4 4v3H8v4h2v5h4v-5h2.5l.5-4H14V8a1 1 0 0 1 1-1Z" />
      </svg>
    ),
  }

  return <span className="footer-item-icon">{icons[type]}</span>
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand-mark brand-logo-wrap brand-logo-footer">
            <img src="/digital fingers logo.png" alt="Digital Fingers logo" className="brand-logo" />
          </div>
          <div>
            <strong>Digital Fingers ZM</strong>
            <p>
              We are a digital solutions company delivering systems, websites, AI tools, and automation, with BizOps presented as our business operations product.
            </p>
          </div>
        </div>

        <div>
          <p className="footer-title">Company</p>
          <div className="footer-links">
            {companyLinks.map(([to, label]) => {
              const type = label.toLowerCase()

              return (
                <Link key={to} to={to} className="footer-item-link">
                  <FooterIcon type={type} />
                  <span>{label}</span>
                </Link>
              )
            })}
          </div>
        </div>

        <div>
          <p className="footer-title">Contact</p>
          <div className="footer-meta">
            <a href="mailto:digitalfingerszm@gmail.com" className="footer-item-link">
              <FooterIcon type="email" />
              <span>digitalfingerszm@gmail.com</span>
            </a>
            <a href="tel:+260765851974" className="footer-item-link">
              <FooterIcon type="phone" />
              <span>+260 765 851 974</span>
            </a>
            <a href="https://wa.me/260765851974" target="_blank" rel="noreferrer" className="footer-item-link">
              <FooterIcon type="whatsapp" />
              <span>WhatsApp</span>
            </a>
            <span className="footer-item-link footer-item-static">
              <FooterIcon type="location" />
              <span>Lusaka, Leopards Hill Mall / Bauleni Mall</span>
            </span>
          </div>
        </div>

        <div>
          <p className="footer-title">Socials</p>
          <div className="footer-meta">
            <span className="footer-item-link footer-item-static">
              <FooterIcon type="linkedin" />
              <span>LinkedIn</span>
            </span>
            <span className="footer-item-link footer-item-static">
              <FooterIcon type="facebook" />
              <span>Facebook</span>
            </span>
          </div>
        </div>
      </div>

      <div className="container footer-bottom footer-bottom-single">
        <span>Digital Fingers ZM Website</span>
      </div>
    </footer>
  )
}
