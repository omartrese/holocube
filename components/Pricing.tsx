'use client'

import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/* ── Canvas particles inside Pro card ──────────────────────────────────── */
function ProCardParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef    = useRef<number>(0)
  const activeRef = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width  = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    const particles: { x: number; y: number; vx: number; vy: number; life: number; maxLife: number }[] = []

    const spawn = () => {
      if (!activeRef.current) return
      for (let i = 0; i < 3; i++) {
        particles.push({
          x:       Math.random() * canvas.width,
          y:       canvas.height,
          vx:      (Math.random() - 0.5) * 0.8,
          vy:      -(Math.random() * 0.8 + 0.3),
          life:    0,
          maxLife: Math.random() * 80 + 60,
        })
      }
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      spawn()

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.x   += p.vx
        p.y   += p.vy
        p.life++
        const alpha = (1 - p.life / p.maxLife) * 0.55
        ctx.beginPath()
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = Math.random() > 0.5
          ? `rgba(0, 180, 255, ${alpha})`
          : `rgba(123, 79, 255, ${alpha})`
        ctx.fill()
        if (p.life >= p.maxLife) particles.splice(i, 1)
      }

      rafRef.current = requestAnimationFrame(draw)
    }
    draw()

    const card = canvas.closest('[data-pro-card]') as HTMLElement | null
    card?.addEventListener('mouseenter', () => { activeRef.current = true  })
    card?.addEventListener('mouseleave', () => { activeRef.current = false })

    return () => cancelAnimationFrame(rafRef.current)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', borderRadius: 3 }}
    />
  )
}

/* ── Feature list items ─────────────────────────────────────────────────── */
const STARTER_FEATURES = [
  '1 área de conocimiento incluida',
  'Proyección holográfica 3D',
  'Control por voz 100%',
  'Actualizaciones automáticas',
  '+100€ por área adicional',
  'Soporte técnico incluido',
]

const PRO_FEATURES = [
  '6 áreas de conocimiento (acceso completo)',
  'Proyección holográfica 3D avanzada',
  'Control por voz 100%',
  'Actualizaciones automáticas',
  'Perfiles múltiples de usuario',
  'Ideal para instituciones educativas',
  'Soporte técnico prioritario',
  'Uso doméstico e institucional (B2B)',
]

function FeatureItem({ text }: { text: string }) {
  return (
    <li style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: '0.6rem',
      fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
      fontSize: '0.78rem',
      color: '#A0A8B8',
      lineHeight: 1.6,
    }}>
      <span style={{ color: '#00B4FF', flexShrink: 0, marginTop: '0.1em' }}>›</span>
      {text}
    </li>
  )
}

export default function Pricing() {
  const shouldReduce = useReducedMotion()

  const cardBase = {
    position: 'relative' as const,
    background: 'rgba(255,255,255,0.025)',
    border: '1px solid rgba(0,180,255,0.12)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRadius: 3,
    padding: 'clamp(2rem, 4vw, 3rem)',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '1.5rem',
    overflow: 'hidden' as const,
  }

  return (
    <section
      id="versiones"
      style={{
        background: '#080B12',
        padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 6vw, 8rem)',
        position: 'relative',
      }}
    >
      {/* Background texture */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 512 512\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
        backgroundSize: '200px 200px',
        opacity: 0.025,
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <motion.div
        initial={shouldReduce ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ textAlign: 'center', marginBottom: '4rem' }}
      >
        <p className="hud-tag" style={{ marginBottom: '0.75rem' }}>// SELECCIONAR CONFIGURACIÓN</p>
        <h2 className="section-title">ELIGE TU VERSIÓN</h2>
      </motion.div>

      {/* Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(360px, 100%), 1fr))',
        gap: '2rem',
        maxWidth: 920,
        margin: '0 auto',
      }}>

        {/* ── Starter ── */}
        <motion.div
          initial={shouldReduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          whileHover={shouldReduce ? undefined : {
            borderColor: 'rgba(0,180,255,0.7)',
            y: -4,
            boxShadow: '0 12px 48px rgba(0,180,255,0.12)',
            transition: { duration: 0.3 },
          }}
          style={cardBase}
        >
          <div>
            <span className="hud-badge">STARTER</span>
          </div>

          <div>
            <div style={{
              fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
              fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
              fontWeight: 900,
              color: '#fff',
              lineHeight: 1,
            }}>
              1.800€
            </div>
            <p style={{
              fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
              fontSize: '0.7rem',
              color: '#7A8499',
              marginTop: '0.4rem',
              letterSpacing: '0.1em',
            }}>
              + 100€ POR ÁREA ADICIONAL
            </p>
          </div>

          <div style={{ width: '100%', height: 1, background: 'rgba(0,180,255,0.12)' }} />

          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', flex: 1 }}>
            {STARTER_FEATURES.map(f => <FeatureItem key={f} text={f} />)}
          </ul>

          <a
            href="#contacto"
            className="btn-outline"
            style={{ width: '100%', justifyContent: 'center', marginTop: 'auto' }}
          >
            COMENZAR
          </a>
        </motion.div>

        {/* ── Pro ── */}
        <motion.div
          data-pro-card
          initial={shouldReduce ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          whileHover={shouldReduce ? undefined : {
            borderColor: 'rgba(0,180,255,0.7)',
            y: -4,
            boxShadow: '0 12px 48px rgba(0,180,255,0.18)',
            transition: { duration: 0.3 },
          }}
          style={{
            ...cardBase,
            border: '1px solid rgba(0,180,255,0.22)',
            position: 'relative',
          }}
        >
          <ProCardParticles />

          <div>
            <span style={{
              display: 'inline-block',
              padding: '0.2rem 0.7rem',
              background: 'linear-gradient(90deg, #00B4FF, #7B4FFF)',
              color: '#000',
              fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
              fontSize: '0.65rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              borderRadius: 2,
            }}>
              PRO
            </span>
          </div>

          <div>
            <div style={{
              fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
              fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
              fontWeight: 900,
              color: '#fff',
              lineHeight: 1,
            }}>
              2.000€
            </div>
            <p style={{
              fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
              fontSize: '0.7rem',
              color: '#00B4FF',
              marginTop: '0.4rem',
              letterSpacing: '0.1em',
            }}>
              ACCESO COMPLETO
            </p>
          </div>

          <div style={{ width: '100%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(0,180,255,0.4), transparent)' }} />

          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.8rem', flex: 1 }}>
            {PRO_FEATURES.map(f => <FeatureItem key={f} text={f} />)}
          </ul>

          <a
            href="#contacto"
            style={{
              width: '100%',
              justifyContent: 'center',
              display: 'flex',
              alignItems: 'center',
              height: 48,
              background: 'linear-gradient(90deg, #00B4FF, #7B4FFF)',
              color: '#000',
              fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
              fontSize: '0.68rem',
              fontWeight: 700,
              letterSpacing: '0.18em',
              borderRadius: 2,
              textDecoration: 'none',
              marginTop: 'auto',
              transition: 'opacity 0.2s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            IR AL PRO
          </a>
        </motion.div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1024px) {
          #versiones > div:last-of-type {
            gap: 1.5rem !important;
          }
        }
        @media (max-width: 767px) {
          #versiones {
            padding: 3rem 1rem !important;
          }
          #versiones > div:last-of-type {
            gap: 1rem !important;
            grid-template-columns: 1fr !important;
          }
          #versiones [style*="textAlign: 'center'"] {
            margin-bottom: 2rem !important;
          }
        }
        @media (max-width: 480px) {
          #versiones {
            padding: 2.5rem 0.75rem !important;
          }
        }
      `}</style>
    </section>
  )
}
