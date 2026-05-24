'use client'

import { useRef, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap, ScrollTrigger } from '@/lib/gsap'

/* ── Inline SVG Icons ──────────────────────────────────────────────────── */
const IconBrain = () => (
  <svg width="34" height="34" viewBox="0 0 34 34" fill="none" stroke="#00B4FF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 6c-3 0-5.5 2-6 4.5C8.5 11 7 13 7 15.5c0 1.8.9 3.4 2.3 4.3C9.1 21 9 21.5 9 22c0 2.2 1.8 4 4 4h8c2.2 0 4-1.8 4-4 0-.5-.1-1-.3-1.4 1.4-.9 2.3-2.5 2.3-4.1 0-2.5-1.5-4.5-3.8-5.2C23 8 20.5 6 17 6z"/>
    <line x1="17" y1="6"  x2="17" y2="10"/>
    <line x1="12" y1="18" x2="22" y2="18"/>
    <line x1="12" y1="22" x2="22" y2="22"/>
  </svg>
)
const IconCube = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#00B4FF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16,4 28,10 28,22 16,28 4,22 4,10 16,4"/>
    <line x1="16" y1="4"  x2="16" y2="28"/>
    <line x1="4"  y1="10" x2="28" y2="10"/>
    <line x1="4"  y1="22" x2="28" y2="22"/>
    <line x1="4"  y1="10" x2="16" y2="16"/>
    <line x1="28" y1="10" x2="16" y2="16"/>
  </svg>
)
const IconWave = () => (
  <svg width="32" height="28" viewBox="0 0 32 28" fill="none" stroke="#00B4FF" strokeWidth="1.2" strokeLinecap="round">
    <path d="M2 14 C4 8 6 4 8 4 S12 20 14 20 S18 8 20 8 S24 20 26 20 S30 8 32 8"/>
  </svg>
)
const IconGrid = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#00B4FF" strokeWidth="1.2" strokeLinecap="round">
    <rect x="3"  y="3"  width="10" height="10" rx="1"/>
    <rect x="19" y="3"  width="10" height="10" rx="1"/>
    <rect x="3"  y="19" width="10" height="10" rx="1"/>
    <rect x="19" y="19" width="10" height="10" rx="1"/>
  </svg>
)
const IconSync = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#00B4FF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 16A12 12 0 0 1 26 10"/>
    <path d="M28 16A12 12 0 0 1 6 22"/>
    <polyline points="22,6 26,10 22,14"/>
    <polyline points="10,18 6,22 10,26"/>
  </svg>
)
const IconPerson = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#00B4FF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="16" cy="10" r="4"/>
    <path d="M8 28v-2a8 8 0 0 1 16 0v2"/>
    <line x1="8" y1="28" x2="24" y2="28"/>
    <path d="M12 18 C10 20 8 22 8 28"/>
    <path d="M20 18 C22 20 24 22 24 28"/>
    <path d="M10 22 l-3 0"/>
    <path d="M22 22 l3 0"/>
  </svg>
)
const IconBuilding = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#00B4FF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4"  y="14" width="14" height="14"/>
    <rect x="14" y="8"  width="14" height="20"/>
    <line x1="8"  y1="14" x2="8"  y2="28"/>
    <line x1="12" y1="14" x2="12" y2="28"/>
    <line x1="18" y1="12" x2="18" y2="28"/>
    <line x1="22" y1="12" x2="22" y2="28"/>
    <rect x="10" y="21" width="4" height="7"/>
    <line x1="4" y1="28" x2="28" y2="28"/>
  </svg>
)

/* ── Card data ─────────────────────────────────────────────────────────── */
const CARDS = [
  {
    id: 'card-1',
    status: '// IA CORE',
    Icon: IconBrain,
    title: 'INTELIGENCIA ARTIFICIAL\nCONVERSACIONAL ADAPTATIVA',
    desc: 'El asistente holográfico aprende el nivel de conocimiento del usuario en tiempo real y adapta sus explicaciones, ejemplos y ritmo a cada sesión. No hay dos conversaciones iguales.',
    badge: 'MODELO GPT AVANZADO',
    colSpan: 'col-span-5 md:col-span-5',
    rowSpan: 'row-span-2',
    special: 'violet',
  },
  {
    id: 'card-2',
    status: '// PROYECCIÓN',
    Icon: IconCube,
    title: 'HOLOGRAFÍA 3D\nEN TIEMPO REAL',
    desc: 'Proyecta una figura en el espacio físico sin gafas ni pantallas auxiliares. El asistente existe en tu entorno.',
    badge: null,
    colSpan: 'col-span-5 md:col-span-4',
    rowSpan: 'row-span-1',
    special: null,
  },
  {
    id: 'card-3',
    status: '// INTERACCIÓN',
    Icon: IconWave,
    title: 'CONTROL\n100% VOCAL',
    desc: 'Sin teclados. Sin pantallas. Sin fricción. Solo tu voz.',
    badge: null,
    colSpan: 'col-span-5 md:col-span-3',
    rowSpan: 'row-span-1',
    special: 'minimal',
  },
  {
    id: 'card-4',
    status: '// CONTENIDO',
    Icon: IconGrid,
    title: '6 ÁREAS DE\nAPRENDIZAJE',
    desc: 'Ciencias · Historia\nIdiomas · Arte\nMatemáticas · Programación\n\nAmpliables de forma individual a partir del plan Starter.',
    badge: '+100€ / ÁREA',
    colSpan: 'col-span-5 md:col-span-3',
    rowSpan: 'row-span-2',
    special: null,
  },
  {
    id: 'card-5',
    status: '// SISTEMA',
    Icon: IconSync,
    title: 'ACTUALIZACIONES\nCONTINUAS Y SILENCIOSAS',
    desc: 'El HoloCube mejora mientras duermes. Nuevos modelos de IA y contenidos descargados automáticamente.',
    badge: null,
    colSpan: 'col-span-5 md:col-span-4',
    rowSpan: 'row-span-1',
    special: null,
  },
  {
    id: 'card-6',
    status: '// ACCESIBILIDAD',
    Icon: IconPerson,
    title: 'DISEÑADO PARA TODOS\nLOS PÚBLICOS',
    desc: 'El sistema oral elimina las barreras digitales para personas mayores, usuarios con dificultades visuales o motrices, o quienes prefieren una tecnología más humana.',
    badge: null,
    colSpan: 'col-span-5 md:col-span-5',
    rowSpan: 'row-span-1',
    special: null,
  },
  {
    id: 'card-7',
    status: '// BENCHMARK',
    Icon: null,
    title: 'STATS',
    desc: '',
    badge: null,
    colSpan: 'col-span-10 md:col-span-7',
    rowSpan: 'row-span-1',
    special: 'stats',
  },
  {
    id: 'card-8',
    status: '// ENTORNO',
    Icon: IconBuilding,
    title: 'PARA CASA\nY PARA EL AULA',
    desc: 'El mismo dispositivo escala del uso doméstico a la institución educativa. Un perfil por usuario, múltiples usuarios por HoloCube Pro.',
    badge: 'B2B DISPONIBLE',
    colSpan: 'col-span-10 md:col-span-5',
    rowSpan: 'row-span-1',
    special: null,
  },
]

const STATS = [
  { value: 1800, prefix: '', suffix: '€', label: 'precio de entrada', sub: 'STARTER' },
  { value: 6, prefix: '', suffix: ' ÁREAS', label: 'en versión Pro', sub: 'ACCESO PRO' },
  { value: 100, prefix: '', suffix: '%', label: 'interacción total', sub: 'VOCAL' },
]

function StatCounter({ value, prefix, suffix, label, sub, index }: {
  value: number; prefix: string; suffix: string; label: string; sub: string; index: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const shouldReduce = useReducedMotion()

  useEffect(() => {
    if (shouldReduce) {
      if (ref.current) ref.current.textContent = prefix + value + suffix
      return
    }
    const obj = { val: 0 }
    const anim = gsap.to(obj, {
      val: value,
      duration: 1.4,
      ease: 'power2.out',
      snap: { val: 1 },
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 85%',
        once: true,
      },
      onUpdate() {
        if (ref.current) ref.current.textContent = prefix + Math.round(obj.val) + suffix
      },
    })
    return () => { anim.kill() }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div style={{ textAlign: 'center', flex: 1 }}>
      <div style={{
        fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
        fontSize: 'clamp(1.4rem, 3vw, 2.2rem)',
        fontWeight: 900,
        color: '#fff',
        letterSpacing: '0.05em',
      }}>
        <span ref={ref}>{prefix}0{suffix}</span>
      </div>
      <div style={{
        fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
        fontSize: '0.65rem',
        color: '#00B4FF',
        letterSpacing: '0.2em',
        marginTop: '0.3rem',
      }}>{sub}</div>
      <div style={{
        fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
        fontSize: '0.6rem',
        color: '#7A8499',
        marginTop: '0.2rem',
        letterSpacing: '0.1em',
      }}>{label}</div>
    </div>
  )
}

function FeatureCard({ card, index }: { card: typeof CARDS[0]; index: number }) {
  const shouldReduce = useReducedMotion()

  if (card.special === 'stats') {
    return (
      <motion.div
        initial={shouldReduce ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
        className={`feature-card ${card.colSpan} ${card.rowSpan}`}
        style={{
          background: 'linear-gradient(135deg, rgba(0,180,255,0.07) 0%, rgba(123,79,255,0.07) 100%)',
          border: '1px solid rgba(0,180,255,0.3)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '1.5rem',
        }}
      >
        <div className="hud-tag">{card.status}</div>
        <div style={{ display: 'flex', alignItems: 'stretch', gap: '0', position: 'relative' }}>
          {STATS.map((s, i) => (
            <div key={i} style={{ display: 'flex', flex: 1, alignItems: 'stretch' }}>
              <StatCounter {...s} index={i} />
              {i < STATS.length - 1 && (
                <div style={{ width: 1, background: 'rgba(0,180,255,0.2)', margin: '0 0.5rem' }} />
              )}
            </div>
          ))}
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={shouldReduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      whileHover={shouldReduce ? undefined : { y: -3, borderColor: 'rgba(0,180,255,0.55)' }}
      className={`feature-card ${card.colSpan} ${card.rowSpan}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '0.8rem',
        background: card.special === 'violet'
          ? 'radial-gradient(ellipse at top right, rgba(123,79,255,0.08) 0%, rgba(255,255,255,0.025) 60%)'
          : 'rgba(255,255,255,0.025)',
      }}
    >
      <div className="scan-line" />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span className="hud-tag">{card.status}</span>
        {card.Icon && <card.Icon />}
      </div>

      <h3 style={{
        fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
        fontSize: card.special === 'minimal' ? '1.1rem' : 'clamp(0.9rem, 1.5vw, 1.25rem)',
        fontWeight: 700,
        color: '#fff',
        lineHeight: 1.3,
        letterSpacing: '0.06em',
        whiteSpace: 'pre-line',
      }}>
        {card.title}
      </h3>

      {card.desc && (
        <p style={{
          fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
          fontSize: '0.78rem',
          color: '#7A8499',
          lineHeight: 1.75,
          whiteSpace: 'pre-line',
          flex: 1,
        }}>
          {card.desc}
        </p>
      )}

      {card.badge && (
        <span className="hud-badge" style={{ alignSelf: 'flex-start', marginTop: 'auto' }}>
          {card.badge}
        </span>
      )}
    </motion.div>
  )
}

export default function Features() {
  return (
    <section
      id="capacidades"
      style={{
        background: '#050508',
        padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 6vw, 8rem)',
        position: 'relative',
      }}
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ marginBottom: '3.5rem' }}
      >
        <p className="hud-tag" style={{ marginBottom: '0.75rem' }}>// CAPACIDADES DEL SISTEMA</p>
        <h2 className="section-title glitch-title" data-text="SISTEMA COMPLETO">
          SISTEMA COMPLETO
        </h2>
      </motion.div>

      {/* 12-column masonry grid */}
      <div className="features-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(12, 1fr)',
        gridTemplateRows: 'auto',
        gap: '12px',
      }}>
        {/* Row 1: card-1 (span 5 row 2), card-2 (span 4), card-3 (span 3) */}
        <div style={{ gridColumn: 'span 5', gridRow: 'span 2' }}>
          <FeatureCard card={CARDS[0]} index={0} />
        </div>
        <div style={{ gridColumn: 'span 4', gridRow: 'span 1' }}>
          <FeatureCard card={CARDS[1]} index={1} />
        </div>
        <div style={{ gridColumn: 'span 3', gridRow: 'span 1' }}>
          <FeatureCard card={CARDS[2]} index={2} />
        </div>

        {/* Row 2 (card-1 continues): card-4 (span 3 row 2), card-5 (span 4), */}
        <div style={{ gridColumn: 'span 4', gridRow: 'span 1' }}>
          <FeatureCard card={CARDS[4]} index={4} />
        </div>
        <div style={{ gridColumn: 'span 3', gridRow: 'span 2' }}>
          <FeatureCard card={CARDS[3]} index={3} />
        </div>

        {/* Row 3: card-6 (span 5), card-7 (span 7) */}
        <div style={{ gridColumn: 'span 5', gridRow: 'span 1' }}>
          <FeatureCard card={CARDS[5]} index={5} />
        </div>
        <div style={{ gridColumn: 'span 7', gridRow: 'span 1' }}>
          <FeatureCard card={CARDS[6]} index={6} />
        </div>

        {/* Row 4: card-8 (span 5) — card-4 continues + remaining space */}
        <div style={{ gridColumn: 'span 5', gridRow: 'span 1' }}>
          <FeatureCard card={CARDS[7]} index={7} />
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 1024px) {
          .features-grid {
            grid-template-columns: repeat(8, 1fr) !important;
          }
          .features-grid > div[style*="span 5"] {
            grid-column: span 4 !important;
          }
          .features-grid > div[style*="span 7"] {
            grid-column: span 4 !important;
          }
          .features-grid > div[style*="span 4"] {
            grid-column: span 3 !important;
          }
          .features-grid > div[style*="span 3"] {
            grid-column: span 2 !important;
          }
        }
        @media (max-width: 767px) {
          .features-grid {
            grid-template-columns: 1fr !important;
            gap: 8px !important;
          }
          .features-grid > div {
            grid-column: 1 !important;
            grid-row: auto !important;
          }
          .feature-card {
            padding: 1.2rem !important;
          }
          section#capacidades {
            padding: 3rem 1rem !important;
          }
          #capacidades [style*="marginBottom: '3.5rem'"] {
            margin-bottom: 1.5rem !important;
          }
        }
        @media (max-width: 480px) {
          .feature-card {
            padding: 1rem !important;
          }
          #capacidades [style*="flex"] .StatCounter {
            padding: 0.4rem 0 !important;
          }
        }
      `}</style>
    </section>
  )
}
