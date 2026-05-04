import { NavLink } from 'react-router-dom'

const navItems = [
  ['/', 'Home'],
  ['/services', 'Services'],
  ['/solutions', 'Solutions'],
  ['/portfolio', 'Portfolio'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
]

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink to="/" className="brand-link" aria-label="Digital Fingers ZM home">
          <span className="brand-mark brand-logo-wrap brand-logo-header">
            <img src="/digital fingers logo.png" alt="Digital Fingers logo" className="brand-logo" />
          </span>
        </NavLink>

        <nav className="nav" aria-label="Main navigation">
          {navItems.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              end={to === '/'}
            >
              {label}
            </NavLink>
          ))}
          <NavLink to="/solutions#bizops" className="nav-link nav-link-highlight">
            BizOps
          </NavLink>
        </nav>

        <NavLink to="/contact" className="btn btn-primary header-cta">
          Get Started
        </NavLink>
      </div>
    </header>
  )
}
