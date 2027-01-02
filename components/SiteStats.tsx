'use client'
import { useEffect, useState } from 'react'

const CODE = 'https://abdelrahman-safwat.goatcounter.com'

type Counts = { visits: number | null; downloads: number | null }

export default function SiteStats() {
  const [c, setC] = useState<Counts>({ visits: null, downloads: null })
  const [show, setShow] = useState(false)

  useEffect(() => {
    let alive = true
    const read = (path: string) =>
      fetch(CODE + '/counter/' + encodeURIComponent(path) + '.json', { mode: 'cors' })
        .then((r) => r.json().catch(() => null))
        .then((j) => {
          if (!j) return null
          const raw = j.count !== undefined ? j.count : j
          const n = typeof raw === 'string' ? parseInt(raw.replace(/[^0-9]/g, ''), 10) : Number(raw)
          return Number.isFinite(n) ? n : null
        })
        .catch(() => null)

    const start = () => {
      Promise.all([read('/'), read('/rassala-download')]).then(([v, d]) => {
        if (!alive) return
        setC({ visits: v, downloads: d })
        setShow(v !== null || d !== null)
      })
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.('a[href*="rassala.apk"]') as HTMLAnchorElement | null
      if (!el) return
      const gc = (window as unknown as { goatcounter?: { count?: (v: { path: string; event: boolean }) => void } }).goatcounter
      if (gc && typeof gc.count === 'function') gc.count({ path: 'rassala-download', event: true })
    }
    document.addEventListener('click', onClick, true)
    return () => {
      alive = false
      document.removeEventListener('click', onClick, true)
    }
  }, [])

  if (!show) return null

  return (
    <p style={{ marginTop: '10px', fontSize: '12px', opacity: 0.7, display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
      <span>الزوار: {c.visits === null ? '—' : c.visits.toLocaleString('ar-EG')}</span>
      <span>تحميلات رسالة: {c.downloads === null ? '—' : c.downloads.toLocaleString('ar-EG')}</span>
      <span>إحصاء زوار بدون كوكيز</span>
    </p>
  )
}
