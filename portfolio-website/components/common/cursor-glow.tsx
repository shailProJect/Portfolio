'use client'

import { useEffect, useRef } from 'react'

export function CursorGlow() {
  const glow = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (glow.current) {
        glow.current.style.left = `${e.clientX}px`
        glow.current.style.top = `${e.clientY}px`
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div
      ref={glow}
      className="pointer-events-none fixed w-96 h-96 rounded-full bg-gradient-to-r from-cyan/20 to-purple/20 blur-3xl -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300 hidden md:block"
      style={{ boxShadow: '0 0 60px rgba(0, 245, 255, 0.2)' }}
    />
  )
}
