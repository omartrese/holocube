'use client'

const LINKS = [
  { label: 'Producto',  href: '#producto'  },
  { label: 'Precios',   href: '#versiones' },
  { label: 'Contacto',  href: '#contacto'  },
  { label: 'Legal',     href: '#legal'     },
]

export default function Footer() {
  return (
    <footer
      id="contacto"
      style={{
        background: '#020204',
        borderTop: '1px solid rgba(0,180,255,0.15)',
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1.5rem, 6vw, 8rem)',
        display: 'flex',
        flexDirection: 'column',
        gap: '2.5rem',
      }}
    >
      {/* Top row */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '2rem',
      }}>
        {/* Logo — 3D rotate on hover */}
        <a
          href="#"
          aria-label="HoloSphere Technologies — inicio"
          style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}
        >
          <span
            style={{
              fontFamily: 'var(--font-orbitron, "Orbitron", sans-serif)',
              fontSize: '1.1rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              color: '#fff',
              display: 'inline-block',
              transition: 'transform 0.8s ease',
              transformStyle: 'preserve-3d',
            }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'perspective(400px) rotateY(360deg)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'perspective(400px) rotateY(0deg)')}
          >
            HOLOSPHERE
          </span>
          <span style={{
            fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
            fontSize: '0.6rem',
            letterSpacing: '0.35em',
            color: '#00B4FF',
            opacity: 0.7,
          }}>
            TECHNOLOGIES
          </span>
        </a>

        {/* Nav links */}
        <nav aria-label="Footer navigation">
          <ul style={{
            display: 'flex',
            gap: '2rem',
            listStyle: 'none',
            flexWrap: 'wrap',
          }}>
            {LINKS.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  style={{
                    fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.12em',
                    color: 'rgba(255,255,255,0.5)',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#00B4FF')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Divider */}
      <div style={{ height: 1, background: 'rgba(0,180,255,0.08)' }} />

      {/* Bottom row */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <p style={{
          fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
          fontSize: '0.65rem',
          color: 'rgba(255,255,255,0.3)',
          letterSpacing: '0.08em',
        }}>
          © {new Date().getFullYear()} HoloSphere Technologies S.L. — Getafe, Madrid
        </p>
        <p style={{
          fontFamily: 'var(--font-space-mono, "Space Mono", monospace)',
          fontSize: '0.65rem',
          color: 'rgba(0,180,255,0.35)',
          letterSpacing: '0.08em',
        }}>
          EL FUTURO DEL APRENDIZAJE. PROYECTADO.
        </p>
      </div>

      <style>{`
        @media (max-width: 767px) {
          footer > div:first-of-type {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
          }
          footer > div:first-of-type > a {
            align-items: center !important;
          }
          footer > div:last-of-type {
            flex-direction: column !important;
            text-align: center !important;
          }
        }
        @media (max-width: 480px) {
          footer {
            padding: 2rem 1rem !important;
            gap: 1.5rem !important;
          }
          footer ul {
            flex-direction: column !important;
            align-items: center !important;
            gap: 1rem !important;
          }
        }
      `}</style>
    </footer>
  )
}
