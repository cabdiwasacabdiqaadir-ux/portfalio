import logo from '../assets/logo.jpg'
import { SOCIAL_LINKS, NAV_LINKS } from '../data/portfolio'

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer
      style={{
        background: '#080808',
        borderTop: '1px solid rgba(201,168,76,0.1)',
        padding: '60px 5% 30px',
      }}
    >
      {/* Top row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          gap: '2rem',
          alignItems: 'start',
          marginBottom: '50px',
          paddingBottom: '50px',
          borderBottom: '1px solid rgba(201,168,76,0.07)',
        }}
      >
        {/* Brand */}
        <div>
          <img
            src={logo}
            alt="Amiir casaf"
            style={{ height: '34px', objectFit: 'contain', marginBottom: '1rem', opacity: 0.85 }}
          />
          <p
            style={{
              fontSize: '0.84rem',
              color: '#4A4540',
              lineHeight: 1.7,
              maxWidth: '260px',
              fontFamily: 'Inter, sans-serif',
              fontWeight: '300',
            }}
          >
            Building digital experiences that are fast, beautiful, and built to last.
          </p>
        </div>

        {/* Divider */}
        <div
          style={{
            width: '1px',
            alignSelf: 'stretch',
            background: 'rgba(201,168,76,0.08)',
          }}
        />

        {/* Nav + Social */}
        <div style={{ display: 'flex', gap: '4rem', justifyContent: 'flex-end' }}>
          <div>
            <div
              style={{
                fontSize: '0.65rem',
                color: '#C9A84C',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                marginBottom: '1.2rem',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              Navigate
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {NAV_LINKS.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#5C5650',
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                    fontFamily: 'Inter, sans-serif',
                    textAlign: 'left',
                    padding: 0,
                    transition: 'color 0.3s',
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.color = '#C9A84C')}
                  onMouseOut={(e) => (e.currentTarget.style.color = '#5C5650')}
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div
              style={{
                fontSize: '0.65rem',
                color: '#C9A84C',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                marginBottom: '1.2rem',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              Social
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: '#5C5650',
                    fontSize: '0.84rem',
                    textDecoration: 'none',
                    fontFamily: 'Inter, sans-serif',
                    transition: 'color 0.3s',
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.color = '#C9A84C')}
                  onMouseOut={(e) => (e.currentTarget.style.color = '#5C5650')}
                >
                  {s.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div
          style={{
            fontSize: '0.72rem',
            color: '#3A3530',
            letterSpacing: '0.1em',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          © 2026 Amiircasaf Academy. All rights reserved.
        </div>
        <div
          className="gold-text"
          style={{ fontSize: '0.72rem', letterSpacing: '0.15em' }}
        >
          Crafted with precision ✦
        </div>
      </div>
    </footer>
  )
}
