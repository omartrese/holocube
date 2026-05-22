'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'

const LETTERS = 'HOLOSPHERE'.split('')

export default function Loader() {
  const overlayRef = useRef<HTMLDivElement>(null)
  const barRef     = useRef<HTMLDivElement>(null)
  const charsRef   = useRef<(HTMLSpanElement | null)[]>([])
  const [done, setDone] = useState(false)

  useEffect(() => {
    const overlay = overlayRef.current
    const bar     = barRef.current
    const chars   = charsRef.current.filter(Boolean) as HTMLSpanElement[]
    if (!overlay || !bar || chars.length === 0) return

    document.body.style.overflow = 'hidden'

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.55,
          ease: 'power2.inOut',
          onComplete: () => {
            document.body.style.overflow = ''
            setDone(true)
          },
        })
      },
    })

    /* Letter reveal */
    tl.fromTo(
      chars,
      { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
      {
        clipPath: 'inset(0 0% 0 0)',
        opacity: 1,
        duration: 0.55,
        stagger: 0.055,
        ease: 'power3.out',
      }
    )

    /* Progress bar fill */
    tl.fromTo(
      bar,
      { scaleX: 0, opacity: 1 },
      {
        scaleX: 1,
        duration: 1.6,
        ease: 'power2.inOut',
        transformOrigin: 'left center',
      },
      '-=0.2'
    )

    /* Brief hold */
    tl.to({}, { duration: 0.2 })

    return () => { tl.kill() }
  }, [])

  if (done) return null

  return (
    <div
      ref={overlayRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#050508',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '2.5rem',
      }}
    >
      {/* Glowing company name */}
      <div
        style={{
          display: 'flex',
          gap: '0.06em',
          fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
          fontSize: 'clamp(2rem, 6vw, 5rem)',
          fontWeight: 900,
          letterSpacing: '0.15em',
          color: '#fff',
        }}
      >
        {LETTERS.map((char, i) => (
          <span
            key={i}
            ref={el => { charsRef.current[i] = el }}
            style={{
              display: 'inline-block',
              clipPath: 'inset(0 100% 0 0)',
              opacity: 0,
              textShadow: '0 0 30px rgba(0,180,255,0.5)',
            }}
          >
            {char}
          </span>
        ))}
      </div>

      {/* Sub-label */}
      <p
        style={{
          fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
          fontSize: '0.65rem',
          letterSpacing: '0.4em',
          color: '#00B4FF',
          opacity: 0.7,
          textTransform: 'uppercase',
        }}
      >
        TECHNOLOGIES
      </p>

      {/* Progress bar */}
      <div
        style={{
          width: 'clamp(160px, 30vw, 340px)',
          height: '1px',
          background: 'rgba(0,180,255,0.15)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          ref={barRef}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, #00B4FF, #7B4FFF)',
            transform: 'scaleX(0)',
            transformOrigin: 'left center',
          }}
        />
      </div>
    </div>
  )
}
