'use client'

import { Canvas } from '@react-three/fiber'
import { EffectComposer, DepthOfField } from '@react-three/postprocessing'
import { Suspense, useEffect, useState } from 'react'
import * as THREE from 'three'
import CameraScrollRig from './CameraScrollRig'
import LightingRig from './LightingRig'
import SceneObjects from './SceneObjects'
import { useScenePerformance } from './useScenePerformance'

export default function HeroCanvas() {
  const quality = useScenePerformance()
  const [mounted, setMounted] = useState(false)

  // defer the WebGL context until the document is idle, so text paints first
  useEffect(() => {
    const start = () => setMounted(true)
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
    }
    if (w.requestIdleCallback) {
      w.requestIdleCallback(start, { timeout: 1400 })
    } else {
      const id = window.setTimeout(start, 350)
      return () => window.clearTimeout(id)
    }
  }, [])

  if (!mounted) return null

  return (
    <Canvas
      dpr={quality.dpr}
      gl={{
        antialias: quality.antialias,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
      camera={{ position: [0, 1.15, 9.6], fov: 42, near: 0.1, far: 60 }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        ;(window as Window & { __gl?: THREE.WebGLRenderer }).__gl = gl
      }}
    >
      <fog attach="fog" args={['#05070d', 9, 30]} />
      <Suspense fallback={null}>
        <CameraScrollRig />
        <LightingRig resolution={quality.tier === 'high' ? 192 : 96} />
        <SceneObjects quality={quality} />
        {quality.dof && (
          <EffectComposer multisampling={0}>
            <DepthOfField
              focusDistance={0.05}
              focalLength={0.035}
              bokehScale={3.2}
              height={480}
            />
          </EffectComposer>
        )}
      </Suspense>
    </Canvas>
  )
}
