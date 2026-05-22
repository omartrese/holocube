'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const FEATURES = [
  {
    num: '[01]',
    title: 'PROYECCIÓN HOLOGRÁFICA 3D',
    desc: 'Genera una figura tridimensional visible en el espacio físico sin hardware adicional. El asistente aparece y desaparece según el contexto de la conversación.',
  },
  {
    num: '[02]',
    title: 'IA CONVERSACIONAL ADAPTATIVA',
    desc: 'Ajusta la complejidad, vocabulario y ritmo de cada explicación al perfil del usuario en tiempo real. Cada sesión es única.',
  },
  {
    num: '[03]',
    title: 'INTERACCIÓN 100% POR VOZ',
    desc: 'Cero fricción digital. Sin tocar pantallas ni teclados. El sistema detecta pausas, preguntas y cambios de tema naturalmente.',
  },
  {
    num: '[04]',
    title: '6 ÁREAS DE CONOCIMIENTO',
    desc: 'Ciencias, Historia, Idiomas, Arte, Matemáticas y Programación. Cada área tiene su propio banco de contenidos curado y actualizable.',
  },
  {
    num: '[05]',
    title: 'ACTUALIZACIONES CONTINUAS',
    desc: 'Nuevos modelos de IA y contenidos descargados automáticamente durante la noche. El dispositivo siempre lleva la versión más reciente.',
  },
  {
    num: '[06]',
    title: 'ACCESIBLE PARA TODOS',
    desc: 'Eliminación total de barreras digitales. Ideal para personas mayores, usuarios con dificultades visuales o motrices, o quienes prefieren interacción oral.',
  },
]

export default function ProductInAction() {
  const sectionRef  = useRef<HTMLElement>(null)
  const pinRef      = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const items = featuresRef.current.filter(Boolean) as HTMLDivElement[]
      if (!pinRef.current || items.length === 0) return

      gsap.set(items, { opacity: 0, x: -24 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: `+=${items.length * 180}`,
          pin: true,
          scrub: 1.5,
          anticipatePin: 1,
        },
      })

      items.forEach((item, i) => {
        tl.to(item, { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' }, i * 0.3)
        if (i < items.length - 1) {
          tl.to(item, { opacity: 0.25, duration: 0.15 }, i * 0.3 + 0.25)
        }
      })

      return () => { tl.kill(); ScrollTrigger.getAll().forEach(t => t.kill()) }
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      const items = featuresRef.current.filter(Boolean) as HTMLDivElement[]
      gsap.set(items, { opacity: 1, x: 0 })
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="producto"
      style={{
        background: '#050508',
        padding: 'clamp(4rem, 8vw, 7rem) 0',
      }}
    >
      {/* Section header */}
      <div style={{ padding: '0 clamp(1.5rem, 6vw, 8rem)', marginBottom: '4rem' }}>
        <p className="hud-tag" style={{ marginBottom: '0.75rem' }}>// PRODUCTO EN ACCIÓN</p>
        <h2 className="section-title">CAPACIDADES DEL SISTEMA</h2>
      </div>

      {/* Pinned container */}
      <div
        ref={pinRef}
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          padding: '0 clamp(1.5rem, 6vw, 8rem)',
          minHeight: '100dvh',
          alignItems: 'center',
        }}
      >
        {/* Left: cube image with reticle */}
        <div
          className="reticle"
          style={{
            position: 'relative',
            aspectRatio: '1 / 1',
            maxWidth: 520,
            margin: '0 auto',
          }}
        >
          <Image
            src="/assets/cube-1.jpg"
            alt="HoloCube — producto con iluminación azul"
            fill
            style={{ objectFit: 'contain', mixBlendMode: 'lighten' }}
            sizes="(max-width: 768px) 90vw, 45vw"
            priority={false}
          />
          {/* Targeting reticle detail lines */}
          <div aria-hidden="true" style={{
            position: 'absolute',
            bottom: '12%', right: '12%',
            width: 60, height: 60,
            border: '1px solid rgba(0,180,255,0.35)',
            borderRadius: '50%',
          }} />
          <div aria-hidden="true" style={{
            position: 'absolute',
            bottom: '14%', right: '14%',
            width: 16, height: 16,
            background: '#00B4FF',
            borderRadius: '50%',
            opacity: 0.4,
            animation: 'pulse-halo 2s ease-in-out infinite',
          }} />
        </div>

        {/* Right: features list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {FEATURES.map((feat, i) => (
            <div
              key={feat.num}
              ref={el => { featuresRef.current[i] = el }}
              style={{ opacity: 0 }}
            >
              <div style={{
                fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
                fontSize: '0.75rem',
                color: '#00B4FF',
                letterSpacing: '0.15em',
                marginBottom: '0.5rem',
              }}>
                {feat.num}
              </div>
              <h3 style={{
                fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
                fontSize: 'clamp(0.85rem, 1.5vw, 1.1rem)',
                fontWeight: 700,
                color: '#fff',
                letterSpacing: '0.06em',
                marginBottom: '0.6rem',
              }}>
                {feat.title}
              </h3>
              <p style={{
                fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
                fontSize: '0.8rem',
                color: '#A0A8B8',
                lineHeight: 1.75,
              }}>
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: linearized, no pin */}
      <style>{`
        @media (max-width: 767px) {
          #producto [style*="gridTemplateColumns: '1fr 1fr'"] {
            grid-template-columns: 1fr !important;
          }
          #producto [style*="opacity: 0"] {
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  )
}
