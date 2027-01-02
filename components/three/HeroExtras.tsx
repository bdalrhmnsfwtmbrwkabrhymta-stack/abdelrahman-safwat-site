'use client'

import { useEffect, useRef } from 'react'

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

const GLYPHS = '01{}[]<>/\\|=+-*&^%$#@!?;:()_ابتثجحخدذرزسشصضطظعغفقكلمنهوي'

/**
 * مطر أكواد هادي خلف الاسم، وأيقونتان عائمتان حواليه.
 * الطبقات: الكانفس z-index 1 (فوق البحر، تحت النص)، الأيقونات z-index 3.
 */
export default function HeroExtras() {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const TRAIL = 16

    type Drop = { y: number; speed: number; alpha: number; chars: string[] }
    let drops: Drop[] = []
    let step = 26
    let w = 0
    let h = 0

    const setup = () => {
      w = canvas.clientWidth || window.innerWidth
      h = canvas.clientHeight || window.innerHeight
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const fontSize = w < 640 ? 12 : 15
      step = Math.round(fontSize * 1.85)
      const cols = Math.max(1, Math.floor(w / step))
      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      drops = Array.from({ length: cols }, () => ({
        y: Math.random() * (h + TRAIL * step),
        speed: 0.18 + Math.random() * 0.42,
        alpha: 0.30 + Math.random() * 0.28,
        chars: Array.from({ length: TRAIL }, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]),
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (let c = 0; c < drops.length; c++) {
        const d = drops[c]
        const x = c * step + step / 2
        for (let i = 0; i < TRAIL; i++) {
          const y = d.y - i * step
          if (y < -step || y > h + step) continue
          const fade = 1 - i / TRAIL
          ctx.shadowColor = 'rgba(4, 28, 58, 0.45)'
          ctx.shadowBlur = 7
          ctx.fillStyle = `rgba(255, 255, 255, ${(d.alpha * fade * fade).toFixed(3)})`
          ctx.fillText(d.chars[i], x, y)
          ctx.shadowBlur = 0
        }
        if (!reduce) {
          d.y += d.speed
          if (Math.random() < 0.02) d.chars[Math.floor(Math.random() * TRAIL)] = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          if (d.y - TRAIL * step > h) {
            d.y = -Math.random() * step * 6
            d.speed = 0.18 + Math.random() * 0.42
            d.alpha = 0.30 + Math.random() * 0.28
          }
        }
      }
    }

    setup()
    draw()
    let raf = 0
    const loop = () => {
      draw()
      raf = requestAnimationFrame(loop)
    }
    if (!reduce) raf = requestAnimationFrame(loop)

    const onResize = () => {
      setup()
      draw()
    }
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className="hero-extras" aria-hidden="true">
      <canvas ref={ref} className="code-rain" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="app-float a" src={BP + '/media/rassala-icon.png'} alt="" loading="eager" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="app-float b" src={BP + '/media/mutaalim-icon.png'} alt="" loading="eager" />
    </div>
  )
}
