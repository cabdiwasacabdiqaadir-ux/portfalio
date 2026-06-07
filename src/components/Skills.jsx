import AnimSection from './AnimSection'
import { useInView } from '../hooks/useInView'
import { SKILLS } from '../data/portfolio'

function SkillBar({ skill, delay }) {
  const [ref, visible] = useInView()

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transition: `opacity 0.6s ease ${delay}ms`,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ color: skill.color, fontSize: '0.9rem' }}>{skill.icon}</span>
          <span
            style={{
              fontSize: '0.9rem',
              color: '#C8C0B4',
              letterSpacing: '0.04em',
              fontFamily: 'Inter, sans-serif',
              fontWeight: '400',
            }}
          >
            {skill.name}
          </span>
        </div>
        <span
          style={{
            fontSize: '0.78rem',
            color: '#5C5650',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          {skill.level}%
        </span>
      </div>

      {/* Track */}
      <div
        style={{
          height: '3px',
          background: 'rgba(255,255,255,0.06)',
          borderRadius: '2px',
          overflow: 'hidden',
        }}
      >
        {/* Fill */}
        <div
          className="skill-bar-fill"
          style={{
            height: '100%',
            width: visible ? `${skill.level}%` : '0%',
            background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})`,
            borderRadius: '2px',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: '110px 5%',
        background: '#0D0D0D',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background accent */}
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
            ✦ Expertise ✦
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              fontWeight: '700',
              letterSpacing: '-0.02em',
              color: '#F0EDE8',
            }}
          >
            My{' '}
            <span className="gold-text">Skills</span>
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
            A curated set of tools and technologies I use to bring ideas to life.
          </p>
        </div>

        {/* Skills grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.2rem',
            maxWidth: '960px',
            margin: '0 auto',
          }}
        >
          {SKILLS.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} delay={i * 80} />
          ))}
        </div>
      </AnimSection>
    </section>
  )
}
