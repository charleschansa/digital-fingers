import React from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link">
          <div className="brand">Digital Fingers ZM</div>
        </Link>
        <nav className="nav">
          <Link to="/services">Services</Link>
          <Link to="/solutions">Solutions</Link>
          <a href="#portfolio">Portfolio</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  )
}
