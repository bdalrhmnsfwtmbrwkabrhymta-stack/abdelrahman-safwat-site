'use client'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { useScenePerformance } from './useScenePerformance'

const OceanScene = dynamic(() => import('./OceanScene'), { ssr: false })

export default function Hero3D() {
  const quality = useScenePerformance()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const start = () => setMounted(true)
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
    }
    if (w.requestIdleCallback) w.requestIdleCallback(start, { timeout: 1200 })
    else setTimeout(start, 300)
  }, [])

  if (!mounted) return null
  return <OceanScene quality={quality.tier === 'high' ? 'high' : 'low'} />
}
