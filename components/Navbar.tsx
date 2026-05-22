'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { label: 'PRODUCTO',  href: '#producto'  },
  { label: 'VERSIONES', href: '#versiones' },
  { label: 'NOSOTROS',  href: '#nosotros'  },
  { label: 'CONTACTO',  href: '#contacto'  },
]

export default function Navbar() {
  const [visible,    setVisible]    = useState(true)
  const [scrolled,   setScrolled]   = useState(false)
  const [menuOpen,   setMenuOpen]   = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 50)
      setVisible(y < lastScrollY.current || y < 80)
      lastScrollY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        animate={{ y: visible ? 0 : -100 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          zIndex: 500,
          padding: '1.1rem clamp(1.5rem, 5vw, 4rem)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: scrolled ? 'rgba(5,5,8,0.82)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(0,180,255,0.08)' : '1px solid transparent',
          transition: 'background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease',
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none' }}
          aria-label="HoloSphere Technologies — inicio"
        >
          <span style={{
            fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
            fontSize: '0.95rem',
            fontWeight: 700,
            letterSpacing: '0.18em',
            color: '#fff',
          }}>
            HOLOSPHERE
          </span>
          {/* orange accent dot */}
          <span style={{
            width: 6, height: 6,
            background: '#FF6B00',
            borderRadius: '50%',
            display: 'inline-block',
            boxShadow: '0 0 8px #FF6B00',
          }} />
        </a>

        {/* Desktop links */}
        <ul style={{
          display: 'flex',
          gap: '2.5rem',
          listStyle: 'none',
          margin: 0,
        }}
          className="hidden md:flex"
        >
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                style={{
                  fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
                  fontSize: '0.72rem',
                  letterSpacing: '0.15em',
                  color: 'rgba(255,255,255,0.65)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#versiones"
          className="btn-outline hidden md:inline-flex"
          style={{ fontSize: '0.68rem' }}
        >
          RESERVAR
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(v => !v)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          className="flex md:hidden"
          style={{
            background: 'none',
            border: 'none',
            padding: '0.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
          }}
        >
          {[0, 1, 2].map(i => (
            <span
              key={i}
              style={{
                display: 'block',
                width: 24,
                height: 1,
                background: '#00B4FF',
                transition: 'transform 0.3s ease, opacity 0.3s ease',
                transform: menuOpen
                  ? i === 0 ? 'translateY(6px) rotate(45deg)'
                  : i === 2 ? 'translateY(-6px) rotate(-45deg)'
                  : 'scaleX(0)'
                  : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Mobile fullscreen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 490,
              background: 'rgba(5,5,8,0.97)',
              backdropFilter: 'blur(16px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2.5rem',
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.4, ease: [0.22,1,0.36,1] }}
                onClick={() => setMenuOpen(false)}
                style={{
                  fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
                  fontSize: 'clamp(1.4rem, 6vw, 2rem)',
                  fontWeight: 700,
                  letterSpacing: '0.15em',
                  color: '#fff',
                  textDecoration: 'none',
                }}
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href="#versiones"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.4, ease: [0.22,1,0.36,1] }}
              className="btn-primary"
              onClick={() => setMenuOpen(false)}
              style={{ marginTop: '1rem' }}
            >
              RESERVAR
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
