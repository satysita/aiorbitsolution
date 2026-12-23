
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
    { name: 'Academy', href: '/academy', route: true },
  ]

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg">
        <div className="container">
       <a className="brand-logo" href="#home">
  <img
    src="/ai-orbit-logo.webp"
    alt="AI Orbit Solution"
    className="brand-image"
  />
</a>

          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <div className={`nav-content ${menuOpen ? 'active' : ''}`}>
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.name}>
                  {link.route ? (
                    <Link
                      to={link.href}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="btn-primary-custom"
              onClick={() => setMenuOpen(false)}
            >
              Get Started <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
