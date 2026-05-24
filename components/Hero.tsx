'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import { gsap } from '@/lib/gsap'
import ParticleField from './ParticleField'
import { section } from 'framer-motion/client'

const TITLE_WORDS = ['HOLOSPHERE', 'TECHNOLOGIES']
const TAGLINE = 'EL FUTURO DEL APRENDIZAJE. PROYECTADO.'

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const textRef      = useRef<HTMLDivElement>(null)
  const taglineRef   = useRef<HTMLParagraphElement>(null)
  const ctaRef       = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const chars = containerRef.current?.querySelectorAll('.char') ?? []
        const tl = gsap.timeline({ delay: 2.8 })

        tl.fromTo(
          chars,
          { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.7, stagger: 0.04, ease: 'power3.out' }
        )
        .fromTo(taglineRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3')
        .fromTo(ctaRef.current,    { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, '-=0.2')
      }, containerRef)
      return () => ctx.revert()
    })

    mm.add('(prefers-reduced-motion: reduce)', () => {
      containerRef.current?.querySelectorAll('.char').forEach((el) => {
        ;(el as HTMLElement).style.opacity = '1'
        ;(el as HTMLElement).style.clipPath = 'inset(0 0% 0 0)'
      })
      if (taglineRef.current) taglineRef.current.style.opacity = '1'
      if (ctaRef.current)     ctaRef.current.style.opacity    = '1'
    })

    return () => mm.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100dvh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: '#050508',
      }}
    >
      {/* ── Perspective grid ── */}
      <div className="perspective-grid" aria-hidden="true">
        <div className="perspective-grid-inner" />
      </div>

      {/* ── Particles ── */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}>
        <ParticleField />
      </div>

      {/* ── Cube halo + image ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: 'clamp(2rem, 10vw, 14rem)',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 'clamp(200px, 30vw, 420px)',
          height: 'clamp(200px, 30vw, 420px)',
        }}
      >
        {/* Halo */}
        <div
          style={{
            position: 'absolute',
            inset: '10%',
            borderRadius: '50%',
            animation: 'pulse-halo 3s ease-in-out infinite',
            zIndex: 0,
          }}
        />

        <Image
          src="/assets/cube-2.png"
          alt="HoloCube — asistente holográfico 3D"
          priority
          width={400}
          height={400}
          style={{
            objectFit: 'contain',
            position: 'relative',
            zIndex: 1,
            scale: 1.8,
            animation: 'float 4s ease-in-out infinite',
            willChange: 'transform',
          }}
          sizes="(max-width: 640px) 60vw, (max-width: 1024px) 35vw, 25vw"
        />
      </div>

      {/* ── Text content ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 3,
          padding: 'clamp(2rem, 8vw, 6rem)',
          maxWidth: 'clamp(320px, 55vw, 680px)',
        }}
      >
        {/* Title words */}
        <div ref={textRef} style={{ marginBottom: '1.5rem', fontSize: 'clamp(1.5rem, 3vw, 3rem)', fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)', fontWeight: 700, lineHeight: 1.1
         }}>
          HOLOSPHERE <br /> TECHNOLOGIES
        </div>

        {/* Tagline — CSS typing effect */}
        <p
          ref={taglineRef}
          style={{
            fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
            fontSize: 'clamp(0.7rem, 1.4vw, 1rem)',
            letterSpacing: '0.2em',
            color: '#00B4FF',
            textTransform: 'uppercase',
            marginBottom: '2.5rem',
            opacity: 0,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
          }}
        >
          {TAGLINE}
        </p>

        {/* CTAs */}
        <div
          ref={ctaRef}
          style={{
            display: 'flex',
            gap: '1rem',
            flexWrap: 'wrap',
            opacity: 0,
          }}
        >
          <a href="#producto" className="btn-primary">
            DESCUBRIR HOLOCUBE
          </a>
          <a href="#versiones" className="btn-outline">
            VER ESPECIFICACIONES
          </a>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="scroll-indicator" aria-hidden="true">
        <div className="scroll-indicator-line" />
        <span className="scroll-indicator-text">SCROLL</span>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          #hero [style*="right: clamp(2rem, 10vw, 14rem)"] {
            width: clamp(140px, 25vw, 320px) !important;
            height: clamp(140px, 25vw, 320px) !important;
          }
        }
        @media (max-width: 767px) {
          #hero {
            flex-direction: column !important;
            justify-content: center !important;
            padding: 5rem 1.2rem 2rem !important;
            min-height: 100dvh !important;
            fontSize: 0.9rem !important;
          }
          #hero [style*="z-index: 3"] {
            max-width: 100% !important;
            padding: 0 !important;
            order: 1 !important;
          }
          #hero [style*="font-size: 3em"] {
            font-size: 1.8em !important;
          }
          #hero [style*="right: clamp(2rem, 10vw, 14rem)"] {
            position: relative !important;
            right: auto !important;
            top: auto !important;
            transform: none !important;
            width: 50vw !important;
            height: 50vw !important;
            margin: 0.5rem auto 0 !important;
            order: 2 !important;
          }
          .scroll-indicator {
            display: none !important;
          }
        }
        @media (max-width: 480px) {
          #hero [style*="font-size: 3em"] {
            font-size: 1.4em !important;
            letter-spacing: 0.08em !important;
          }
          #hero [style*="white-space: nowrap"] {
            white-space: normal !important;
            font-size: 0.6rem !important;
            letter-spacing: 0.12em !important;
          }
          #hero [style*="right: clamp(2rem, 10vw, 14rem)"] {
            width: 55vw !important;
            height: 55vw !important;
          }
        }
      `}</style>
    </section>
  )
}
