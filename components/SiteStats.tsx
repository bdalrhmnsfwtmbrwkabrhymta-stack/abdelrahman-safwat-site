'use client'
import { useEffect, useRef, useState } from 'react'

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

function useCountUp(target: number | null, run: boolean) {
  const [val, setVal] = useState(0)
  useEffect(() => {
    if (target === null || !run) return
    let reduce = false
    try {
      reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch {
      reduce = false
    }
    if (reduce || target <= 0) {
      setVal(target)
      return
    }
    let raf = 0
    const dur = 750
    const t0 = performance.now()
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / dur)
      const e = 1 - Math.pow(1 - p, 3)
      setVal(Math.round(target * e))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [target, run])
  return val
}

const EyeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

const DownIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3v12" />
    <path d="M7 11l5 5 5-5" />
    <path d="M4 21h16" />
  </svg>
)

export default function SiteStats() {
  const [c, setC] = useState<Counts>({ visits: null, downloads: null })
  const [show, setShow] = useState(false)
  const [run, setRun] = useState(false)
  const [design, setDesign] = useState('1')
  const box = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('stats')
      if (q === '2' || q === '3') setDesign(q)
    } catch {
      /* ignore */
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
          Promise.all([
            readCount('rassala-download'),
            readCount(base + '/rassala-download'),
            readCount('/rassala-download'),
          ]).then((arr) => {
            const vals = arr.filter((x): x is number => x !== null)
            return vals.length ? Math.max.apply(null, vals) : null
          }),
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

  useEffect(() => {
    if (!show) return
    const el = box.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setRun(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRun(true)
          io.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [show])

  const visits = useCountUp(c.visits, run)
  const downloads = useCountUp(c.downloads, run)

  if (!show) return null

  const v = visits.toLocaleString('en-US')
  const d = downloads.toLocaleString('en-US')

  return (
    <div className={'stats-wrap stats-d' + design} ref={box}>
      {design === '1' && (
        <div className="stats-strip">
          {c.visits !== null && (
            <span className="stat-chip">
              <span className="stat-ico"><EyeIcon /></span>
              <span className="stat-num">{v}</span>
              <span className="stat-label">زيارة</span>
            </span>
          )}
          {c.downloads !== null && (
            <span className="stat-chip">
              <span className="stat-ico"><DownIcon /></span>
              <span className="stat-num">{d}</span>
              <span className="stat-label">تحميل لرسالة</span>
            </span>
          )}
          <span className="stats-note">بدون كوكيز</span>
        </div>
      )}

      {design === '2' && (
        <p className="stats-line">
          {c.visits !== null && (
            <span className="sl-item"><span className="sl-num">{v}</span> زيارة</span>
          )}
          {c.visits !== null && c.downloads !== null && <span className="sl-sep" aria-hidden="true">·</span>}
          {c.downloads !== null && (
            <span className="sl-item"><span className="sl-num">{d}</span> تحميل لرسالة</span>
          )}
          <span className="sl-sep" aria-hidden="true">·</span>
          <span className="sl-muted">بدون كوكيز</span>
        </p>
      )}

      {design === '3' && (
        <div className="stats-card">
          {c.visits !== null && (
            <div className="sc-col">
              <span className="sc-num">{v}</span>
              <span className="sc-label">زيارة</span>
            </div>
          )}
          {c.visits !== null && c.downloads !== null && <span className="sc-div" aria-hidden="true" />}
          {c.downloads !== null && (
            <div className="sc-col">
              <span className="sc-num">{d}</span>
              <span className="sc-label">تحميل لرسالة</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
