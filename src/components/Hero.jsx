import heroImg from '../assets/hero.jpg'
import { STATS } from '../data/portfolio'

export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="about"
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        padding: '80px 5% 60px',
        gap: '4rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background gradient glow */}
      <div
        style={{
          position: 'absolute',
          top: '10%',
          right: '0',
          width: '55%',
          height: '80%',
          background:
            'radial-gradient(ellipse at 70% 50%, rgba(201,168,76,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      {/* Giant watermark letters */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '5%',
          fontSize: '22vw',
          fontWeight: '900',
          color: 'rgba(201,168,76,0.025)',
          lineHeight: 1,
          letterSpacing: '-0.05em',
          pointerEvents: 'none',
          userSelect: 'none',
          fontFamily: 'Cormorant Garamond, Georgia, serif',
        }}
      >
        AA
      </div>

      {/* ── LEFT TEXT ── */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        {/* Eyebrow */}
        <div
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.3em',
            color: '#C9A84C',
            textTransform: 'uppercase',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            animation: 'fadeInUp 0.8s ease both',
          }}
        >
          <span
            style={{
              display: 'inline-block',
              width: '32px',
              height: '1px',
              background: '#C9A84C',
            }}
          />
          Full-Stack Developer &amp; Designer
        </div>

        {/* Name */}
        <h1
          style={{
            fontSize: 'clamp(2.6rem, 5vw, 4.2rem)',
            fontWeight: '700',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            marginBottom: '0.3rem',
            color: '#F0EDE8',
            animation: 'fadeInUp 0.9s ease 0.1s both',
          }}
        >
         Abdiwasac
        </h1>
        <h1
          className="gold-text"
          style={{
            fontSize: 'clamp(2.6rem, 5vw, 4.2rem)',
            fontWeight: '700',
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            marginBottom: '2rem',
            animation: 'fadeInUp 0.9s ease 0.2s both',
          }}
        >
          Amiir Casaf
        </h1>

        <p
          style={{
            fontSize: '1.05rem',
            color: '#9E9589',
            lineHeight: 1.85,
            maxWidth: '470px',
            marginBottom: '2.5rem',
            animation: 'fadeInUp 0.9s ease 0.3s both',
          }}
        >
          Crafting exceptional digital experiences through thoughtful design and
          robust engineering. From concept to deployment — I build products that
          resonate, perform, and endure.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            animation: 'fadeInUp 0.9s ease 0.4s both',
          }}
        >
          <button
            onClick={() => scrollTo('projects')}
            className="animate-pulse-gold"
            style={{
              background: 'linear-gradient(135deg, #C9A84C, #A8873A)',
              border: 'none',
              color: '#0A0A0A',
              padding: '14px 34px',
              fontSize: '0.8rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: 'inherit',
              fontWeight: '600',
            }}
          >
            View Projects
          </button>
          <button
            onClick={() => scrollTo('contact')}
            style={{
              background: 'transparent',
              border: '1px solid rgba(201,168,76,0.4)',
              color: '#C9A84C',
              padding: '14px 34px',
              fontSize: '0.8rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontFamily: 'inherit',
              transition: 'all 0.3s',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = 'rgba(201,168,76,0.08)'
              e.currentTarget.style.borderColor = '#C9A84C'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'
            }}
          >
            Contact Me
          </button>
        </div>

        {/* Stats */}
        <div
          style={{
            display: 'flex',
            gap: '2.5rem',
            marginTop: '3.5rem',
            paddingTop: '2.5rem',
            borderTop: '1px solid rgba(201,168,76,0.12)',
            flexWrap: 'wrap',
            animation: 'fadeInUp 0.9s ease 0.5s both',
          }}
        >
          {STATS.map(({ number, label }) => (
            <div key={label}>
              <div
                className="gold-text"
                style={{ fontSize: '1.9rem', fontWeight: '700', letterSpacing: '-0.02em' }}
              >
                {number}
              </div>
              <div
                style={{
                  fontSize: '0.68rem',
                  color: '#5C5650',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  marginTop: '4px',
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── RIGHT IMAGE ── */}
      <div
        className="animate-float"
        style={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          animation: 'float 5s ease-in-out infinite, scaleIn 1s ease 0.2s both',
        }}
      >
        {/* Outer decorative ring */}
        <div
          style={{
            position: 'absolute',
            width: '92%',
            paddingTop: '92%',
            borderRadius: '50%',
            border: '1px solid rgba(201,168,76,0.12)',
          }}
        />
        {/* Inner decorative ring */}
        <div
          style={{
            position: 'absolute',
            width: '76%',
            paddingTop: '76%',
            borderRadius: '50%',
            border: '1px solid rgba(201,168,76,0.08)',
          }}
        />
        {/* Left vertical accent */}
        <div
          style={{
            position: 'absolute',
            bottom: '8%',
            left: '2%',
            width: '3px',
            height: '32%',
            background: 'linear-gradient(to bottom, #C9A84C, transparent)',
          }}
        />
        {/* Right vertical accent */}
        <div
          style={{
            position: 'absolute',
            top: '8%',
            right: '2%',
            width: '3px',
            height: '32%',
            background: 'linear-gradient(to top, #C9A84C, transparent)',
          }}
        />

        {/* Corner decorations */}
        {[
          { top: '12%', left: '10%' },
          { top: '12%', right: '10%' },
          { bottom: '12%', left: '10%' },
          { bottom: '12%', right: '10%' },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              ...pos,
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#C9A84C',
              opacity: 0.5,
            }}
          />
        ))}

        {/* Photo circle */}
        <div
          style={{
            width: '78%',
            paddingTop: '78%',
            position: 'relative',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid rgba(201,168,76,0.25)',
            boxShadow:
              '0 0 80px rgba(201,168,76,0.10), inset 0 0 60px rgba(0,0,0,0.4)',
          }}
        >
          <img
            src={heroImg}
            alt="Amiircasaf"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
            }}
          />
          {/* Subtle overlay gradient */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'radial-gradient(circle at 50% 100%, rgba(10,10,10,0.3) 0%, transparent 60%)',
            }}
          />
        </div>
      </div>
    </section>
  )
}
