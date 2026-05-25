'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap } from '@/lib/gsap'

const IMAGES = [
  { src: '/assets/cube-4.webp', alt: 'HoloCube proyectando asistente holográfico — vista frontal' },
  { src: '/assets/cube-1.png',  alt: 'HoloCube con iluminación azul — detalle superior' },
  { src: '/assets/cube-3.webp', alt: 'HoloCube en entorno educativo — perspectiva lateral' },
]

const HOVER_LABELS = [
  'VISTA DEL HOLOCUBE EN TAMAÑO REAL',
  'HOLOCUBE PROYECTANDO LA ANTIGUA ROMA HIPERREALISTA',
  'PLANOS DEL DISEÑO DE HOLOCUBE',
]

function GalleryCell({
  src,
  alt,
  index,
}: {
  src: string; alt: string; index: number
}) {
  const cellRef    = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const textRef    = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cell    = cellRef.current
    const overlay = overlayRef.current
    const text    = textRef.current
    if (!cell || !overlay || !text) return

    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const onEnter = () => {
        gsap.to(overlay, { opacity: 1, duration: 0.35, ease: 'power2.out' })
        gsap.to(text,    { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' })
        gsap.to(cell,    { boxShadow: 'inset 0 0 0 1px #00B4FF', duration: 0.3 })
      }
      const onLeave = () => {
        gsap.to(overlay, { opacity: 0, duration: 0.35, ease: 'power2.in' })
        gsap.to(text,    { y: 16, opacity: 0, duration: 0.3 })
        gsap.to(cell,    { boxShadow: 'inset 0 0 0 0px #00B4FF', duration: 0.3 })
      }
      cell.addEventListener('mouseenter', onEnter)
      cell.addEventListener('mouseleave', onLeave)
      return () => {
        cell.removeEventListener('mouseenter', onEnter)
        cell.removeEventListener('mouseleave', onLeave)
      }
    })
    return () => mm.revert()
  }, [])

  return (
    <motion.div
      ref={cellRef}
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius: 3,
        background: '#080B12',
        aspectRatio: index === 0 ? '2/3' : '4/3',
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        style={{ objectFit: 'cover', mixBlendMode: 'lighten', opacity: 0.85 }}
        sizes="(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 33vw"
      />

      {/* Hover overlay */}
      <div
        ref={overlayRef}
        style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(5,5,8,0.78)',
          opacity: 0,
          display: 'flex',
          alignItems: 'flex-end',
          padding: 'clamp(1rem, 3vw, 2rem)',
        }}
      >
        <div
          ref={textRef}
          style={{ transform: 'translateY(16px)', opacity: 0 }}
        >
          <p className="hud-tag" style={{ marginBottom: '0.4rem' }}>// UNIDAD {index + 1}</p>
          <p style={{
            fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
            fontSize: '0.85rem',
            fontWeight: 700,
            letterSpacing: '0.15em',
            color: '#fff',
          }}>
            {HOVER_LABELS[index]}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Gallery() {
  return (
    <section
      id="galeria"
      style={{
        background: '#050508',
        padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 6vw, 8rem)',
      }}
    >
      {/* Section header with glitch */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ marginBottom: '3rem' }}
      >
        <p className="hud-tag" style={{ marginBottom: '0.75rem' }}>// REGISTRO VISUAL</p>
        <h2
          className="section-title glitch-title"
          data-text="EN OPERACIÓN"
        >
          EN OPERACIÓN
        </h2>
      </motion.div>

      {/* Asymmetric grid — left tall, right stacked */}
      <div className="gallery-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gridTemplateRows: 'repeat(2, 1fr)',
        gap: '8px',
        maxWidth: 1100,
        margin: '0 auto',
      }}>
        <div style={{ gridRow: 'span 2' }}>
          <GalleryCell src={IMAGES[0].src} alt={IMAGES[0].alt} index={0} />
        </div>
        <div>
          <GalleryCell src={IMAGES[1].src} alt={IMAGES[1].alt} index={1} />
        </div>
        <div style={{ gridColumnStart: 2 }}>
          <GalleryCell src={IMAGES[2].src} alt={IMAGES[2].alt} index={2} />
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1024px) {
          .gallery-grid {
            grid-template-columns: 1fr 1fr !important;
            grid-template-rows: auto auto !important;
          }
          .gallery-grid > div:first-child {
            grid-row: span 2 !important;
          }
          .gallery-grid > div:last-child {
            grid-column-start: 2 !important;
          }
        }
        @media (max-width: 767px) {
          #galeria {
            display: none !important;
          }
        }
        @media (max-width: 640px) {
          .gallery-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto !important;
          }
          .gallery-grid > div {
            grid-row: auto !important;
            grid-column: 1 !important;
          }
          #galeria {
            padding: 3rem 1rem !important;
          }
          #galeria [style*="margin-bottom: 3rem"] {
            margin-bottom: 1.5rem !important;
          }
        }
        @media (max-width: 480px) {
          #galeria {
            padding: 2.5rem 0.75rem !important;
          }
        }
      `}</style>
    </section>
  )
}
