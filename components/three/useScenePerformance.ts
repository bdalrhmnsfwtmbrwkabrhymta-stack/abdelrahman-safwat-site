'use client'

import { useEffect, useState } from 'react'
import type { SceneQuality } from './types'

const HIGH: SceneQuality = {
  tier: 'high',
  dpr: [1, 1.75],
  transmission: 1,
  dof: true,
  antialias: true,
}

const LOW: SceneQuality = {
  tier: 'low',
  dpr: [0.8, 1.25],
  transmission: 0.55,
  dof: false,
  antialias: false,
}

/**
 * Picks a quality tier once on the client: phones, low core counts and
 * reduced-motion users get the cheap path (no depth of field, lower dpr,
 * weaker glass). Starts LOW so the first paint is never the expensive one.
 */
export function useScenePerformance(): SceneQuality {
  const [quality, setQuality] = useState<SceneQuality>(LOW)

  useEffect(() => {
    const small = window.matchMedia('(max-width: 820px)')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const cores = navigator.hardwareConcurrency ?? 4
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8

    const decide = () => {
      const cheap = small.matches || reduced.matches || cores <= 4 || memory <= 4
      setQuality(cheap ? LOW : HIGH)
    }

    decide()
    small.addEventListener('change', decide)
    reduced.addEventListener('change', decide)
    return () => {
      small.removeEventListener('change', decide)
      reduced.removeEventListener('change', decide)
    }
  }, [])

  return quality
}
