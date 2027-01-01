'use client'

import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

/**
 * Scroll drives the camera along a long path: wide and high at the top, then
 * travelling down and into the object cluster. Movement is eased twice (scroll
 * progress is lerped, and the curve is sampled with a smoothstep) so the ride
 * reads as a slow glide rather than a jump.
 */
export default function CameraScrollRig() {
  const { camera } = useThree()
  const progress = useRef(0)

  const path = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.35, 11.4),
        new THREE.Vector3(1.4, 0.95, 9.4),
        new THREE.Vector3(1.9, 0.5, 7.6),
        new THREE.Vector3(-0.9, 0.05, 6.4),
        new THREE.Vector3(-1.4, -0.35, 5.4),
        new THREE.Vector3(0.2, -0.85, 4.6),
      ]),
    [],
  )

  const look = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.15, 0),
        new THREE.Vector3(0.2, 0.1, -1.0),
        new THREE.Vector3(0.35, 0.0, -1.8),
        new THREE.Vector3(-0.15, -0.15, -2.6),
        new THREE.Vector3(-0.3, -0.3, -3.2),
        new THREE.Vector3(0, -0.45, -3.8),
      ]),
    [],
  )

  const scratchPos = useMemo(() => new THREE.Vector3(), [])
  const scratchLook = useMemo(() => new THREE.Vector3(), [])

  useFrame((_, delta) => {
    const track = document.getElementById('hero-track')
    const travel = track ? Math.max(track.offsetHeight - window.innerHeight, 1) : 1
    const raw = Math.min(1, Math.max(0, window.scrollY / travel))

    // frame-rate independent damping, deliberately slow
    const k = 1 - Math.pow(0.0009, delta)
    progress.current += (raw - progress.current) * k
    const eased = progress.current * progress.current * (3 - 2 * progress.current)
    const t = Math.min(0.999, Math.max(0.001, eased))

    path.getPointAt(t, scratchPos)
    look.getPointAt(t, scratchLook)

    camera.position.copy(scratchPos)
    camera.lookAt(scratchLook)
    camera.rotation.z += Math.sin(t * Math.PI) * 0.05
  })

  return null
}
