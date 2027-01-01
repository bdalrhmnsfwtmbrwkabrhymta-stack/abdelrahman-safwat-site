'use client'

import { useEffect, useRef } from 'react'

const WHATSAPP = 'https://wa.me/201007730570'

export default function HeroOverlay() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let raf = 0
    const apply = () => {
      raf = 0
      const track = document.getElementById('hero-track')
      const travel = track ? Math.max(track.offsetHeight - window.innerHeight, 1) : 1
      const p = Math.min(1, Math.max(0, window.scrollY / travel))
      const el = ref.current
      if (!el) return
      const fade = Math.max(0, 1 - p * 2.4)
      el.style.opacity = String(fade)
      el.style.transform = `translateY(${p * -46}px) scale(${1 - p * 0.07})`
      el.style.pointerEvents = fade < 0.2 ? 'none' : 'auto'
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply)
    }
    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div className="hero-vignette" />
      <div className="hero-overlay" ref={ref}>
        <p className="hero-eyebrow">مهندس برمجيات · أندرويد · محتوى تقني</p>
        <h1 className="hero-h1">أبني تطبيقات عربية، وأشرح التقنية ببساطة</h1>
        <p className="hero-sub">
          مهندس برمجيات. أعمل على تطبيقات أندرويد للسوق العربي، وأنتج محتوى تقني على يوتيوب وتيك
          توك.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#works">
            شوف أعمالي
          </a>
          <a className="btn btn-ghost" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            كلّمني على واتساب
          </a>
        </div>
        <p className="hero-credit">من تطوير عبد الرحمن صفوت</p>
      </div>
      <div className="hero-scroll-hint" aria-hidden="true">
        <span />
      </div>
    </>
  )
}
