'use client'

import { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  baseRadius: number
  radius: number
  opacity: number
  phase: number
  hue: number
}

const COLOR_STOPS = [
  { h: 265 },
  { h: 290 },
  { h: 220 },
]

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let animationId: number
    let particles: Particle[] = []
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    const mouse = { x: -9999, y: -9999, active: false }

    const config = {
      count: Math.min(110, Math.floor((window.innerWidth * window.innerHeight) / 18000)),
      connectionDistance: 150,
      cursorRadius: 180,
      maxSpeed: 0.6,
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }
    const onMouseLeave = () => {
      mouse.active = false
      mouse.x = -9999
      mouse.y = -9999
    }
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)

    const seed = () => {
      particles = []
      for (let i = 0; i < config.count; i++) {
        const baseRadius = Math.random() * 1.8 + 0.6
        particles.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          baseRadius,
          radius: baseRadius,
          opacity: Math.random() * 0.5 + 0.25,
          phase: Math.random() * Math.PI * 2,
          hue: COLOR_STOPS[Math.floor(Math.random() * COLOR_STOPS.length)].h,
        })
      }
    }
    seed()

    const orbs = [
      { x: 0.2, y: 0.3, r: 280, h: 265, o: 0.10 },
      { x: 0.85, y: 0.2, r: 220, h: 220, o: 0.08 },
      { x: 0.7, y: 0.85, r: 320, h: 290, o: 0.07 },
    ]

    const drawOrbs = (t: number) => {
      for (const o of orbs) {
        const pulse = reduceMotion ? 0 : Math.sin(t * 0.0006 + o.x * 8) * 0.04
        const grad = ctx.createRadialGradient(
          o.x * window.innerWidth, o.y * window.innerHeight, 0,
          o.x * window.innerWidth, o.y * window.innerHeight, o.r
        )
        grad.addColorStop(0, `hsla(${o.h}, 80%, 60%, ${o.o + pulse})`)
        grad.addColorStop(1, 'hsla(265, 80%, 60%, 0)')
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, window.innerWidth, window.innerHeight)
      }
    }

    const drawStill = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      drawOrbs(0)
      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 90%, 70%, ${p.opacity})`
        ctx.fill()
      }
    }

    if (reduceMotion) {
      drawStill()
      return () => {
        window.removeEventListener('resize', resize)
        window.removeEventListener('mousemove', onMouseMove)
        window.removeEventListener('mouseleave', onMouseLeave)
      }
    }

    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(32, now - last)
      last = now

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      drawOrbs(now)

      for (const p of particles) {
        p.phase += 0.005
        const wobbleX = Math.cos(p.phase) * 0.05
        const wobbleY = Math.sin(p.phase) * 0.05

        if (mouse.active) {
          const dx = mouse.x - p.x
          const dy = mouse.y - p.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < config.cursorRadius && dist > 0.5) {
            const force = (1 - dist / config.cursorRadius) * 0.12
            p.vx += (dx / dist) * force
            p.vy += (dy / dist) * force
          }
        }

        p.vx = Math.max(-config.maxSpeed, Math.min(config.maxSpeed, p.vx * 0.985 + wobbleX))
        p.vy = Math.max(-config.maxSpeed, Math.min(config.maxSpeed, p.vy * 0.985 + wobbleY))

        p.x += p.vx * (dt / 16)
        p.y += p.vy * (dt / 16)

        if (p.x < -20) p.x = window.innerWidth + 20
        if (p.x > window.innerWidth + 20) p.x = -20
        if (p.y < -20) p.y = window.innerHeight + 20
        if (p.y > window.innerHeight + 20) p.y = -20

        p.radius = p.baseRadius + Math.sin(p.phase * 2) * 0.4

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 90%, 70%, ${p.opacity * 0.08})`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 95%, 75%, ${p.opacity})`
        ctx.fill()
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < config.connectionDistance) {
            const alpha = (1 - dist / config.connectionDistance) * 0.28
            const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y)
            grad.addColorStop(0, `hsla(${a.hue}, 90%, 70%, ${alpha})`)
            grad.addColorStop(1, `hsla(${b.hue}, 90%, 70%, ${alpha})`)
            ctx.strokeStyle = grad
            ctx.lineWidth = 0.7
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      animationId = requestAnimationFrame(tick)
    }

    animationId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'linear-gradient(135deg, #0f0f1a 0%, #1a0a2e 50%, #0f0f1a 100%)' }}
    />
  )
}
