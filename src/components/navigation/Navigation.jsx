import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import './Navigation.css'

const navItems = ['Mission', 'Technology', 'AI Core', 'Timeline', 'Demo']

export default function Navigation() {
  const navRef = useRef()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 4.5 }
    )
  }, [])

  const scrollToSection = (id) => {
    const el = document.getElementById(id.toLowerCase().replace(' ', '-'))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav ref={navRef} className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav-inner">
        <div className="nav-logo">
          <span className="nav-logo-text">NEURAX</span>
          <span className="nav-logo-dot" />
        </div>
        <ul className="nav-links">
          {navItems.map(item => (
            <li key={item}>
              <button
                className="nav-link"
                onClick={() => scrollToSection(item)}
              >
                {item}
              </button>
            </li>
          ))}
        </ul>
        <div className="nav-cta-wrap">
          <button className="nav-cta">Get Access</button>
        </div>
        <button
          className={`nav-hamburger ${menuOpen ? 'nav-hamburger--open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`nav-mobile ${menuOpen ? 'nav-mobile--open' : ''}`}>
        {navItems.map(item => (
          <button key={item} className="nav-mobile-link" onClick={() => scrollToSection(item)}>
            {item}
          </button>
        ))}
        <button className="btn-primary" style={{ marginTop: '20px' }}>Get Access</button>
      </div>
    </nav>
  )
}
