import { useState } from 'react'
import AnimSection from './AnimSection'
import { CONTACT_INFO } from '../data/portfolio'

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handle = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return
    setLoading(true)
    setTimeout(() => {
      setSent(true)
      setLoading(false)
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setSent(false), 4000)
    }, 800)
  }

  const inputStyle = {
    width: '100%',
    background: 'rgba(201,168,76,0.04)',
    border: '1px solid rgba(201,168,76,0.14)',
    color: '#C8C0B4',
    padding: '14px 16px',
    fontSize: '0.88rem',
    fontFamily: 'Inter, sans-serif',
    fontWeight: '300',
    outline: 'none',
    transition: 'border-color 0.3s',
  }

  if (sent) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '3.5rem',
          border: '1px solid rgba(201,168,76,0.25)',
          background: 'rgba(201,168,76,0.04)',
          animation: 'scaleIn 0.4s ease both',
        }}
      >
        <div
          style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#C9A84C' }}
        >
          ✦
        </div>
        <div
          className="gold-text"
          style={{
            fontSize: '1.4rem',
            fontWeight: '600',
            marginBottom: '0.6rem',
          }}
        >
          Message Sent!
        </div>
        <p
          style={{
            color: '#7A7268',
            fontSize: '0.88rem',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          Thank you for reaching out. I'll get back to you shortly.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1rem',
          marginBottom: '1rem',
        }}
      >
        <input
          placeholder="Your Name"
          value={form.name}
          onChange={handle('name')}
          style={inputStyle}
        />
        <input
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handle('email')}
          style={inputStyle}
        />
      </div>

      <textarea
        placeholder="Tell me about your project..."
        value={form.message}
        onChange={handle('message')}
        rows={5}
        style={{ ...inputStyle, resize: 'vertical', marginBottom: '1rem' }}
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          width: '100%',
          background: loading
            ? 'rgba(201,168,76,0.4)'
            : 'linear-gradient(135deg, #C9A84C, #A8873A)',
          border: 'none',
          color: '#0A0A0A',
          padding: '16px',
          fontSize: '0.8rem',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          cursor: loading ? 'not-allowed' : 'pointer',
          fontFamily: 'Inter, sans-serif',
          fontWeight: '600',
          transition: 'opacity 0.3s',
        }}
        onMouseOver={(e) => {
          if (!loading) e.currentTarget.style.opacity = '0.88'
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.opacity = '1'
        }}
      >
        {loading ? 'Sending...' : 'Send Message ✦'}
      </button>
    </div>
  )
}

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        padding: '110px 5%',
        background: '#0D0D0D',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top border */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background:
            'linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent)',
        }}
      />

      <AnimSection>
        <div style={{ textAlign: 'center', marginBottom: '70px' }}>
          <div
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.3em',
              color: '#C9A84C',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            ✦ Get In Touch ✦
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              fontWeight: '700',
              letterSpacing: '-0.02em',
              color: '#F0EDE8',
            }}
          >
            Let's{' '}
            <span className="gold-text">Work Together</span>
          </h2>
          <p
            style={{
              marginTop: '1rem',
              fontSize: '0.95rem',
              color: '#6B6358',
              maxWidth: '420px',
              margin: '1rem auto 0',
              lineHeight: 1.7,
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Have a project in mind? I'd love to hear about it. Let's create
            something remarkable together.
          </p>
        </div>

        {/* Two-column layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.4fr',
            gap: '5rem',
            maxWidth: '1000px',
            margin: '0 auto',
            alignItems: 'start',
          }}
        >
          {/* Left: contact info */}
          <div>
            <h3
              style={{
                fontSize: '1.1rem',
                color: '#C8C0B4',
                marginBottom: '1.8rem',
                letterSpacing: '-0.01em',
              }}
            >
              Contact Information
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {CONTACT_INFO.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    textDecoration: 'none',
                    padding: '16px',
                    border: '1px solid rgba(201,168,76,0.1)',
                    background: 'rgba(201,168,76,0.03)',
                    transition: 'border-color 0.3s, background 0.3s',
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(201,168,76,0.28)'
                    e.currentTarget.style.background = 'rgba(201,168,76,0.06)'
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(201,168,76,0.1)'
                    e.currentTarget.style.background = 'rgba(201,168,76,0.03)'
                  }}
                >
                  <div
                    style={{
                      width: '40px',
                      height: '40px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1rem',
                      color: '#C9A84C',
                      flexShrink: 0,
                      border: '1px solid rgba(201,168,76,0.2)',
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: '0.65rem',
                        color: '#5C5650',
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        marginBottom: '3px',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontSize: '0.88rem',
                        color: '#B0A898',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div>
            <h3
              style={{
                fontSize: '1.1rem',
                color: '#C8C0B4',
                marginBottom: '1.8rem',
                letterSpacing: '-0.01em',
              }}
            >
              Send a Message
            </h3>
            <ContactForm />
          </div>
        </div>
      </AnimSection>
    </section>
  )
}
