'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number]

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.1, ease: EASE },
  }),
}

export default function Community() {
  return (
    <section
      id="comunidad"
      style={{
        background: '#050508',
        padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 6vw, 8rem)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Violet mesh accent (mirrored to the left) */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: 0, left: 0,
        width: '40%', height: '60%',
        background: 'radial-gradient(ellipse at top left, rgba(123,79,255,0.07) 0%, transparent 70%)',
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
        <h2 className="section-title">LA IMPORTANCIA DE LA COMUNIDAD</h2>
      </motion.div>

      {/* Two-column layout — image left, text right */}
      <div className="community-grid" style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 'clamp(3rem, 6vw, 6rem)',
        alignItems: 'center',
      }}>
        {/* Left — cube logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <Image
            src="/assets/coding.png"
            alt="HoloCube Logo"
            width={400}
            height={400}
            style={{ width: '100%', maxWidth: '90%', aspectRatio: '1', objectFit: 'contain', height: 'auto' }}
          />
        </motion.div>

        {/* Right — text */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {[
            {
              label: '// CREACIÓN COLECTIVA',
              text: 'La verdadera revolución de HoloCube no está solo en su hardware, sino en las manos de quienes lo utilizan. Nuestra plataforma permite que la comunidad diseñe y desarrolle sus propios entornos hiperrealistas, desde simulaciones educativas hasta experiencias artísticas inmersivas.',
            },
            {
              label: '// ECOSISTEMA ABIERTO',
              text: 'Cada entorno creado por la comunidad puede ser compartido y puesto a disposición del público en la red HoloCube. Esto convierte al dispositivo en un ecosistema vivo que crece y se diversifica con cada contribución, ofreciendo un catálogo ilimitado de posibilidades para todos los usuarios.',
            },
            {
              label: '// EMPODERAMIENTO',
              text: 'No somos solo una empresa de tecnología. Somos facilitadores de un movimiento donde cualquier persona puede convertirse en creador de realidades. Al democratizar la creación de entornos hiperrealistas, abrimos las puertas a un futuro donde la imaginación es el único límite.',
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
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1024px) {
          .community-grid {
            gap: 2rem !important;
          }
        }
        @media (max-width: 767px) {
          .community-grid {
            grid-template-columns: 1fr !important;
          }
          #comunidad {
            padding: 3rem 1rem !important;
          }
          #comunidad [style*="margin-bottom: 4rem"] {
            margin-bottom: 2rem !important;
          }
        }
        @media (max-width: 480px) {
          #comunidad {
            padding: 2.5rem 0.75rem !important;
          }
        }
      `}</style>
    </section>
  )
}
