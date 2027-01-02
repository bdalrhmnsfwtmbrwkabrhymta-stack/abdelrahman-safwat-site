'use client'
import { useEffect, useState } from 'react'

const CODE = 'https://abdelrahman-safwat.goatcounter.com'

type Counts = { visits: number | null; downloads: number | null }

function readCount(path: string) {
  return fetch(CODE + '/counter/' + encodeURIComponent(path) + '.json', { mode: 'cors' })
    .then((r) => r.json().catch(() => null))
    .then((j) => {
      if (!j) return null
      const raw = j.count !== undefined ? j.count : j
      const n = typeof raw === 'string' ? parseInt(raw.replace(/[^0-9]/g, ''), 10) : Number(raw)
      return Number.isFinite(n) ? n : null
    })
    .catch(() => null)
}

export default function SiteStats() {
  const [c, setC] = useState<Counts>({ visits: null, downloads: null })
  const [show, setShow] = useState(false)
  const [off, setOff] = useState(false)

  useEffect(() => {
    let skipped = false
    try {
      skipped = localStorage.getItem('skipgc') === 't'
    } catch {
      skipped = false
    }
    if (skipped) {
      setOff(true)
      return
    }

    let alive = true
    const path = window.location.pathname
    const base = (path.match(/^\/[^/]+/) || [''])[0]

    const start = () => {
      const main = path.endsWith('/') ? path : path + '/'
      readCount(main).then((v) => {
        if (!alive) return
        const fallback = v === null || v === 0 ? readCount(main.replace(/\/$/, '')) : Promise.resolve(v)
        Promise.all([
          fallback,
          Promise.all([readCount('rassala-download'), readCount(base + '/rassala-download'), readCount('/rassala-download')]).then(
            (arr) => {
              const vals = arr.filter((x): x is number => x !== null)
              return vals.length ? Math.max.apply(null, vals) : null
            }
          ),
        ]).then(([vv, dd]) => {
          if (!alive) return
          setC({ visits: vv, downloads: dd })
          setShow(vv !== null || dd !== null)
        })
      })
    }
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })

    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.('a[href*="rassala.apk"]') as HTMLAnchorElement | null
      if (!el) return
      const gc = (window as unknown as { goatcounter?: { count?: (v: { path: string; event: boolean }) => void } }).goatcounter
      if (gc && typeof gc.count === 'function') gc.count({ path: base + '/rassala-download', event: true })
    }
    document.addEventListener('click', onClick, true)
    return () => {
      alive = false
      document.removeEventListener('click', onClick, true)
    }
  }, [])

  if (off) return null
  if (!show) return null

  return (
    <p style={{ marginTop: '10px', fontSize: '12px', opacity: 0.7, display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', alignItems: 'center' }}>
      <span>الزوار: {c.visits === null ? '—' : c.visits.toLocaleString('ar-EG')}</span>
      <span>تحميلات رسالة: {c.downloads === null ? '—' : c.downloads.toLocaleString('ar-EG')}</span>
      <span>بدون كوكيز</span>
      <button
        type="button"
        onClick={() => {
          try {
            localStorage.setItem('skipgc', 't')
          } catch {
            /* ignore */
          }
          setOff(true)
        }}
        style={{ background: 'none', border: 0, padding: 0, font: 'inherit', color: 'inherit', textDecoration: 'underline', cursor: 'pointer', opacity: 0.8 }}
      >
        إيقاف العدّ عني
      </button>
    </p>
  )
}
