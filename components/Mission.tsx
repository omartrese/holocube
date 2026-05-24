'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap, ScrollTrigger } from '@/lib/gsap'

/* ── Stat items ─────────────────────────────────────────────────────────── */
const STATS = [
  { symbol: '6',   label: 'ÁREAS DE CONOCIMIENTO', suffix: '' },
  { symbol: '2',   label: 'VERSIONES DISPONIBLES',  suffix: '' },
  { symbol: '∞',   label: 'POSIBILIDADES',           suffix: '', isInfinity: true },
]

function StatItem({ symbol, label, suffix, isInfinity, index }: {
  symbol: string; label: string; suffix: string; isInfinity?: boolean; index: number
}) {
  const numRef = useRef<HTMLDivElement>(null)
  const shouldReduce = useReducedMotion()

  useEffect(() => {
    if (isInfinity || shouldReduce) return
    const obj = { val: 0 }
    const anim = gsap.to(obj, {
      val: parseFloat(symbol),
      duration: 1.2,
      ease: 'power2.out',
      snap: { val: 1 },
      scrollTrigger: {
        trigger: numRef.current,
        start: 'top 85%',
        once: true,
      },
      onUpdate() {
        if (numRef.current) numRef.current.textContent = Math.round(obj.val) + suffix
      },
    })
    return () => { anim.kill() }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ textAlign: 'center' }}
    >
      <div
        ref={numRef}
        style={{
          fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: 900,
          color: '#fff',
          letterSpacing: '0.04em',
          lineHeight: 1,
          textShadow: '0 0 30px rgba(0,180,255,0.35)',
        }}
      >
        {symbol}{suffix}
      </div>
      <div style={{
        fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
        fontSize: '0.68rem',
        letterSpacing: '0.18em',
        color: '#00B4FF',
        marginTop: '0.6rem',
      }}>
        {label}
      </div>
    </motion.div>
  )
}

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: EASE },
  }),
}

export default function Mission() {
  return (
    <section
      id="nosotros"
      style={{
        background: '#050508',
        padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 6vw, 8rem)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Violet mesh accent */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: 0, right: 0,
        width: '40%', height: '60%',
        background: 'radial-gradient(ellipse at top right, rgba(123,79,255,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ marginBottom: '4rem' }}
      >
        <p className="hud-tag" style={{ marginBottom: '0.75rem' }}>// HOLOSPHERE TECHNOLOGIES</p>
        <h2 className="section-title">NUESTRA MISIÓN</h2>
      </motion.div>

      {/* Two-column layout */}
      <div className="mission-grid" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'clamp(3rem, 6vw, 6rem)',
        alignItems: 'center',
        marginBottom: '5rem',
      }}>
        {/* Left — text */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {[
            {
              label: '// ACCESO AL CONOCIMIENTO',
              text: 'Creemos que el conocimiento debe ser accesible para todos, sin importar la edad, las capacidades o el contexto. HoloCube elimina las barreras tecnológicas y convierte el aprendizaje en una experiencia natural.',
            },
            {
              label: '// INTELIGENCIA ARTIFICIAL',
              text: 'Nuestros sistemas de IA no son herramientas pasivas. Son compañeros de aprendizaje que observan, adaptan y evolucionan contigo. Cada conversación mejora el modelo y perfecciona la experiencia.',
            },
            {
              label: '// PERSONALIZACIÓN',
              text: 'No hay dos estudiantes iguales. HoloCube construye un perfil de conocimiento único para cada usuario y diseña rutas de aprendizaje a medida, ajustadas en tiempo real.',
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={textVariants}
            >
              <p className="hud-tag" style={{ marginBottom: '0.5rem' }}>{item.label}</p>
              <p style={{
                fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
                fontSize: '0.82rem',
                color: '#A0A8B8',
                lineHeight: 1.85,
              }}>
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Right — cube logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <Image
            src="/assets/cubeLogo.webp"
            alt="HoloCube Logo"
            width={400}
            height={400}
            style={{ width: '100%', maxWidth: '90%', aspectRatio: '1', objectFit: 'contain', height: 'auto' }}
          />
        </motion.div>
      </div>

      {/* Stats row */}
      <div className="stats-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '2rem',
        maxWidth: 680,
        margin: '0 auto',
        padding: '3rem',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(0,180,255,0.1)',
        borderRadius: 3,
        position: 'relative',
      }}>
        {/* Dividers */}
        <div aria-hidden="true" style={{ position: 'absolute', top: '20%', bottom: '20%', left: '33.33%', width: 1, background: 'rgba(0,180,255,0.12)' }} />
        <div aria-hidden="true" style={{ position: 'absolute', top: '20%', bottom: '20%', left: '66.66%', width: 1, background: 'rgba(0,180,255,0.12)' }} />

        {STATS.map((s, i) => (
          <StatItem key={s.label} {...s} index={i} />
        ))}
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1024px) {
          .mission-grid {
            gap: 2rem !important;
          }
          #nosotros [style*="marginBottom: '5rem'"] {
            margin-bottom: 3rem !important;
          }
        }
        @media (max-width: 767px) {
          .mission-grid {
            grid-template-columns: 1fr !important;
          }
          .stats-grid {
            grid-template-columns: 1fr !important;
            padding: 1.5rem !important;
            gap: 1.5rem !important;
          }
          .stats-grid > div[style*="position: absolute"][style*="left: '33.33%'"],
          .stats-grid > div[style*="position: absolute"][style*="left: '66.66%'"] {
            display: none !important;
          }
          #nosotros {
            padding: 3rem 1rem !important;
          }
          #nosotros [style*="marginBottom: '4rem'"] {
            margin-bottom: 2rem !important;
          }
        }
        @media (max-width: 480px) {
          .stats-grid {
            padding: 1rem !important;
            gap: 1rem !important;
          }
          .stats-grid [style*="fontSize: 'clamp(2.5rem, 5vw, 4rem)'"] {
            font-size: 2rem !important;
          }
        }
      `}</style>
    </section>
  )
}
