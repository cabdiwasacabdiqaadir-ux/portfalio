import { useState } from 'react'
import { useScrollY } from '../hooks/useInView'
import { NAV_LINKS } from '../data/portfolio'
import logo from '../assets/logo.jpg'

export default function Navbar({ activeSection }) {
  const scrollY = useScrollY()
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = scrollY > 40

  const scrollTo = (id) => {
    setMenuOpen(false)
    const targetId = id.toLowerCase()
    const element = document.getElementById(targetId)

    if (element) {
      const headerOffset = 70
      const scrollPosition = element.getBoundingClientRect().top + window.pageYOffset - headerOffset
      window.scrollTo({ top: scrollPosition, behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <nav
      className="site-nav"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: '0 5%',
        height: '70px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: scrolled ? 'rgba(10,10,10,0.94)' : 'transparent',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201,168,76,0.12)' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      {/* Logo */}
      <button
        onClick={() => scrollTo('about')}
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
      >
        <img src={logo} alt="Amiir casaf" style={{ height: '36px', objectFit: 'contain' }} />
      </button>

      {/* Desktop Links */}
      <div className="nav-links" style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
        {NAV_LINKS.map((link) => (
          <button
            key={link}
            onClick={() => scrollTo(link)}
            className={`nav-link${activeSection === link.toLowerCase() ? ' active' : ''}`}
            style={{
              background: 'none',
              border: 'none',
              color: activeSection === link.toLowerCase() ? '#C9A84C' : '#9E9589',
              fontSize: '0.78rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: 'inherit',
              padding: '4px 0',
              transition: 'color 0.3s',
            }}
            onMouseOver={(e) => (e.currentTarget.style.color = '#C9A84C')}
            onMouseOut={(e) => {
              if (activeSection !== link.toLowerCase()) {
                e.currentTarget.style.color = '#9E9589'
              }
            }}
          >
            {link}
          </button>
        ))}

        <button
          onClick={() => scrollTo('Contact')}
          style={{
            background: 'transparent',
            border: '1px solid #C9A84C',
            color: '#C9A84C',
            padding: '9px 22px',
            fontSize: '0.76rem',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            fontFamily: 'inherit',
            transition: 'all 0.3s ease',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = '#C9A84C'
            e.currentTarget.style.color = '#0A0A0A'
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.color = '#C9A84C'
          }}
        >
          Hire Me
        </button>
      </div>

      <button
        className="nav-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle menu"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {menuOpen && (
        <div className={`mobile-menu open`}>
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className={`nav-link${activeSection === link.toLowerCase() ? ' active' : ''}`}
              style={{
                background: 'none',
                border: 'none',
                color: activeSection === link.toLowerCase() ? '#C9A84C' : '#C8C0B4',
                fontSize: '0.95rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'inherit',
                padding: '0.85rem 0',
              }}
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo('Contact')}
            style={{
              width: '100%',
              background: 'transparent',
              border: '1px solid #C9A84C',
              color: '#C9A84C',
              padding: '12px 0',
              fontSize: '0.9rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: 'inherit',
              marginTop: '0.8rem',
            }}
          >
            Hire Me
          </button>
        </div>
      )}
    </nav>
  )
}
