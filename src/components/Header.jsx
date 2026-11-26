import { useState } from 'react'
import Logo from './Logo.jsx'
import { nav } from '../data/content.js'

export default function Header({ path }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="nav">
      <div className="wrap nav-row">
        <Logo />
        <nav id="nav" className={menuOpen ? 'nav-links open' : 'nav-links'} onClick={() => setMenuOpen(false)}>
          {nav.map(([label, href]) => (
            <a key={href} href={href} aria-current={path === href ? 'page' : undefined}>{label}</a>
          ))}
          <a href="/contact" className="btn btn-primary">Book a consultation</a>
        </nav>
        <button
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="nav"
          aria-label="Menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
