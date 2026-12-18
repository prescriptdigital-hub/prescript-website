'use client'

import { useEffect, useRef } from 'react'

interface Flake { x: number; y: number; r: number; speed: number; sway: number; phase: number; alpha: number }

// Soft round snowflakes drawn on a canvas. Pauses off-screen, and stays still for visitors who prefer reduced motion.
export default function SnowCanvas({ density = 1, paused = false }: { density?: number; paused?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const pausedRef = useRef(paused)
  pausedRef.current = paused

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const color = getComputedStyle(document.documentElement).getPropertyValue('--pd-paper').trim() || 'white'
    let flakes: Flake[] = []
    let frame = 0
    let visible = true
    let w = 0
    let h = 0

    const make = (y?: number): Flake => ({
      x: Math.random() * w,
      y: y ?? Math.random() * h,
      r: 0.8 + Math.random() * 2.6,
      speed: 0.25 + Math.random() * 0.9,
      sway: 0.3 + Math.random() * 0.9,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.45 + Math.random() * 0.55,
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      flakes = Array.from({ length: Math.round((w * h) / 6000 * density) }, () => make())
      draw()
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = color
      for (const f of flakes) {
        ctx.globalAlpha = f.alpha
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    const tick = (t: number) => {
      frame = requestAnimationFrame(tick)
      if (!visible || pausedRef.current) return
      for (const f of flakes) {
        f.y += f.speed * (0.6 + f.r / 3)
        f.x += Math.sin(t / 1400 + f.phase) * f.sway * 0.4
        if (f.y > h + 4) Object.assign(f, make(-4))
        if (f.x > w + 4) f.x = -4
        if (f.x < -4) f.x = w + 4
      }
      draw()
    }

    const observer = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
    observer.observe(canvas)
    const onResize = () => resize()
    window.addEventListener('resize', onResize)
    resize()
    if (!still) frame = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', onResize)
    }
  }, [density])

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
}
