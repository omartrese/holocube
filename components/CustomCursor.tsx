'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mx = 0, my = 0
    let rx = 0, ry = 0
    let raf: number
    let isHovering = false

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
    }

    const tick = () => {
      /* dot follows instantly */
      dot.style.transform  = `translate(${mx - 6}px, ${my - 6}px)`

      /* ring lerps behind */
      rx += (mx - rx) * 0.12
      ry += (my - ry) * 0.12
      ring.style.transform = `translate(${rx - 16}px, ${ry - 16}px) scale(${isHovering ? 1.8 : 1})`

      raf = requestAnimationFrame(tick)
    }

    const onEnter = () => {
      isHovering = true
      dot.style.opacity  = '0'
      ring.style.borderColor = '#00B4FF'
    }
    const onLeave = () => {
      isHovering = false
      dot.style.opacity  = '1'
    }

    const attachHover = () => {
      document.querySelectorAll('button, a, [data-cursor]').forEach(el => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }

    window.addEventListener('mousemove', onMove)
    attachHover()
    raf = requestAnimationFrame(tick)

    /* re-attach on route changes / dynamic content */
    const observer = new MutationObserver(attachHover)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      {/* dot — 12px solid cyan */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: 12, height: 12,
          background: '#00B4FF',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999,
          transition: 'opacity 0.2s ease',
          willChange: 'transform',
          mixBlendMode: 'difference',
        }}
      />
      {/* ring — 32px outline, lerped */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: 32, height: 32,
          border: '1px solid rgba(0,180,255,0.6)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9998,
          transition: 'transform 0.05s linear, scale 0.3s ease, border-color 0.3s ease',
          willChange: 'transform',
        }}
      />

      {/* hide on touch */}
      <style>{`
        @media (pointer: coarse) {
          [data-cursor-dot], [data-cursor-ring] { display: none !important; }
        }
      `}</style>
    </>
  )
}
