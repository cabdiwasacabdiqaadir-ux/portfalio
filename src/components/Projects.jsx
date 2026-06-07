import { useState } from 'react'
import AnimSection from './AnimSection'
import { PROJECTS } from '../data/portfolio'

function ProjectCard({ project }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="project-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#111',
        border: `1px solid ${hovered ? project.color + '35' : 'rgba(201,168,76,0.08)'}`,
        padding: '2rem',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? `0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px ${project.color}20` : 'none',
        transition: 'transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease',
      }}
    >
      {/* Top color accent line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
          opacity: hovered ? 1 : 0.3,
          transition: 'opacity 0.35s',
        }}
      />

      {/* Year badge */}
      <div
        style={{
          position: 'absolute',
          top: '1.5rem',
          right: '1.5rem',
          fontSize: '0.65rem',
          color: '#4A4540',
          letterSpacing: '0.15em',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {project.year}
      </div>

      {/* Icon circle */}
      <div
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          background: `${project.color}18`,
          border: `1px solid ${project.color}35`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.3rem',
          fontSize: '1rem',
          color: project.color,
          transition: 'transform 0.35s',
          transform: hovered ? 'rotate(15deg) scale(1.1)' : 'none',
        }}
      >
        ◈
      </div>

      {/* Type tag */}
      <div
        style={{
          fontSize: '0.65rem',
          color: project.color,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          marginBottom: '0.6rem',
          fontFamily: 'Inter, sans-serif',
        }}
      >
        {project.type}
      </div>

      {/* Title */}
      <h3
        style={{
          fontSize: '1.05rem',
          fontWeight: '600',
          color: '#F0EDE8',
          marginBottom: '0.8rem',
          lineHeight: 1.3,
          letterSpacing: '-0.01em',
        }}
      >
        {project.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontSize: '0.84rem',
          color: '#6B6358',
          lineHeight: 1.75,
          marginBottom: '1.6rem',
          fontFamily: 'Inter, sans-serif',
          fontWeight: '300',
        }}
      >
        {project.desc}
      </p>

      {/* Tech tags */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {project.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: '0.66rem',
              color: project.color,
              border: `1px solid ${project.color}28`,
              padding: '3px 10px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              fontFamily: 'Inter, sans-serif',
              background: `${project.color}08`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Hover arrow */}
      <div
        style={{
          position: 'absolute',
          bottom: '1.5rem',
          right: '1.5rem',
          fontSize: '1rem',
          color: project.color,
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translate(0,0)' : 'translate(-6px, 6px)',
          transition: 'opacity 0.3s, transform 0.3s',
        }}
      >
        ↗
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: '110px 5%',
        background: '#0A0A0A',
        position: 'relative',
      }}
    >
      <AnimSection>
        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '75px' }}>
          <div
            style={{
              fontSize: '0.7rem',
              letterSpacing: '0.3em',
              color: '#C9A84C',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}
          >
            ✦ Work ✦
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              fontWeight: '700',
              letterSpacing: '-0.02em',
              color: '#F0EDE8',
            }}
          >
            Featured{' '}
            <span className="gold-text">Projects</span>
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
            A selection of work that reflects my craft and commitment to quality.
          </p>
        </div>

        {/* Projects grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '1.5rem',
            maxWidth: '1100px',
            margin: '0 auto',
          }}
        >
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </AnimSection>
    </section>
  )
}
