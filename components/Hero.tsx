'use client'

import { useRef, useEffect } from 'react'
import { gsap } from '@/lib/gsap'
import ParticleField from './ParticleField'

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

      {/* ── Cube halo + video ── */}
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
          width: 'clamp(260px, 38vw, 560px)',
          height: 'clamp(260px, 38vw, 560px)',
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

        {/* Video — mix-blend-mode: lighten makes black bg disappear */}
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            mixBlendMode: 'lighten',
            position: 'relative',
            zIndex: 1,
            filter: 'drop-shadow(0 0 40px rgba(0,180,255,0.4))',
          }}
        >
          <source src="../assets/cuboGirando.mp4" type="video/mp4" />
          {/* Fallback: CSS animated cube placeholder */}
        </video>

        {/* CSS fallback cube — shows if video not loaded */}
        <div
          style={{
            position: 'absolute',
            inset: '20%',
            border: '1px solid rgba(0,180,255,0.4)',
            borderRadius: '4px',
            boxShadow: '0 0 40px rgba(0,180,255,0.2), inset 0 0 40px rgba(0,180,255,0.05)',
            zIndex: 0,
          }}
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
        <div ref={textRef} style={{ marginBottom: '1.5rem' }}>
          {TITLE_WORDS.map((word, wi) => (
            <div
              key={wi}
              style={{
                display: 'block',
                fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
                fontSize: 'clamp(2.8rem, 8vw, 7.5rem)',
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: '0.06em',
                color: '#fff',
                textShadow: '0 0 40px rgba(0,180,255,0.15)',
              }}
            >
              {word.split('').map((char, ci) => (
                <span
                  key={ci}
                  className="char"
                  style={{
                    display: 'inline-block',
                    clipPath: 'inset(0 100% 0 0)',
                    opacity: 0,
                  }}
                >
                  {char}
                </span>
              ))}
            </div>
          ))}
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
    </section>
  )
}
