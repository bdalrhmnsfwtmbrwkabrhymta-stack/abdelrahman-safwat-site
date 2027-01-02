'use client'
import { useEffect } from 'react'

const SELECTOR =
  '.underwater-head, .card-row > *, .panel-head, .channel-grid > *, .contact > *, .statement > *'

export default function Reveal() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const els = Array.from(document.querySelectorAll(SELECTOR)) as HTMLElement[]
    if (els.length === 0) return

    if (reduce) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }

    els.forEach((el) => {
      el.setAttribute('data-reveal', '')
      const parent = el.parentElement
      const idx = parent ? Array.prototype.indexOf.call(parent.children, el) : 0
      el.style.transitionDelay = Math.min(idx, 6) * 60 + 'ms'
    })

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-in')
            io.unobserve(en.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const layer = document.querySelector('.hero-extras') as HTMLElement | null
    const track = document.querySelector('#hero-track') as HTMLElement | null
    if (!layer || !track) return
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        raf = 0
        const rect = track.getBoundingClientRect()
        const progress = Math.min(Math.max(-rect.top / Math.max(rect.height, 1), 0), 1)
        layer.style.transform = 'translate3d(0,' + (-40 * progress).toFixed(1) + 'px,0)'
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  return null
}
