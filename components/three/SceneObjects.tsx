'use client'

import { MeshTransmissionMaterial, RoundedBox } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import type { ReactNode } from 'react'
import * as THREE from 'three'
import type { SceneQuality } from './types'

/* ---------------- materials ---------------- */

function Glass({ quality, tint = '#dbe6ff' }: { quality: SceneQuality; tint?: string }) {
  if (quality.tier === 'high') {
    return (
      <MeshTransmissionMaterial
        samples={2}
        resolution={96}
        thickness={0.7}
        roughness={0.06}
        ior={1.45}
        chromaticAberration={0.12}
        anisotropicBlur={0.2}
        distortion={0.1}
        distortionScale={0.3}
        temporalDistortion={0.05}
        color={tint}
        attenuationColor={tint}
        attenuationDistance={2.6}
        background={new THREE.Color('#18233d')}
      />
    )
  }
  return (
    <meshPhysicalMaterial
      color={tint}
      transmission={quality.transmission}
      thickness={0.8}
      roughness={0.12}
      ior={1.45}
      clearcoat={1}
      clearcoatRoughness={0.1}
      iridescence={0.4}
      envMapIntensity={1.5}
      attenuationColor={tint}
      attenuationDistance={2.6}
    />
  )
}

/* ---------------- phone: the Arabic apps ---------------- */

function Phone({ quality }: { quality: SceneQuality }) {
  const apps: [number, number][] = [
    [-0.3, 0.62],
    [0, 0.62],
    [0.3, 0.62],
    [-0.3, 0.24],
    [0, 0.24],
    [0.3, 0.24],
    [-0.3, -0.14],
    [0, -0.14],
    [0.3, -0.14],
  ]
  return (
    <group rotation={[0.05, -0.3, 0.03]}>
      {/* metal frame */}
      <RoundedBox args={[1.2, 2.36, 0.15]} radius={0.155} smoothness={4}>
        <meshStandardMaterial color="#9aa6bd" metalness={1} roughness={0.24} envMapIntensity={1.9} />
      </RoundedBox>
      {/* dark body */}
      <RoundedBox args={[1.14, 2.3, 0.17]} radius={0.14} smoothness={4}>
        <meshPhysicalMaterial
          color="#070c16"
          metalness={0.92}
          roughness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.04}
        />
      </RoundedBox>
      {/* screen */}
      <RoundedBox args={[1.02, 2.16, 0.03]} radius={0.1} smoothness={3} position={[0, 0, 0.092]}>
        <meshStandardMaterial
          color="#0a1a3a"
          emissive="#2f6bff"
          emissiveIntensity={0.8}
          roughness={0.2}
          metalness={0.15}
        />
      </RoundedBox>
      {apps.map(([x, y], i) => (
        <RoundedBox
          key={i}
          args={[0.16, 0.16, 0.02]}
          radius={0.045}
          smoothness={2}
          position={[x, y, 0.108]}
        >
          <meshStandardMaterial
            color="#a9c6ff"
            emissive="#a9c6ff"
            emissiveIntensity={1.1}
            roughness={0.35}
          />
        </RoundedBox>
      ))}
      {/* dock pill */}
      <RoundedBox args={[0.36, 0.06, 0.02]} radius={0.03} smoothness={2} position={[0, -0.9, 0.108]}>
        <meshStandardMaterial color="#d6e4ff" emissive="#d6e4ff" emissiveIntensity={0.7} />
      </RoundedBox>
      {/* notch */}
      <RoundedBox args={[0.3, 0.07, 0.02]} radius={0.03} smoothness={2} position={[0, 1.0, 0.11]}>
        <meshStandardMaterial color="#04070d" roughness={0.4} />
      </RoundedBox>
      {/* glass cover */}
      <RoundedBox args={[1.05, 2.19, 0.02]} radius={0.1} smoothness={3} position={[0, 0, 0.115]}>
        <Glass quality={quality} />
      </RoundedBox>
    </group>
  )
}

/* ---------------- play: the content channels ---------------- */

function PlayButton({ quality }: { quality: SceneQuality }) {
  const geometry = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(-0.44, -0.66)
    s.lineTo(0.66, 0)
    s.lineTo(-0.44, 0.66)
    s.lineTo(-0.44, -0.66)
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.24,
      bevelEnabled: true,
      bevelSize: 0.06,
      bevelThickness: 0.06,
      bevelSegments: 4,
      curveSegments: 12,
    })
    g.center()
    return g
  }, [])

  return (
    <group rotation={[0.08, 0.32, -0.04]}>
      <mesh geometry={geometry}>
        <Glass quality={quality} tint="#e7f0ff" />
      </mesh>
      <mesh geometry={geometry} scale={0.5} position={[0, 0, 0.1]}>
        <meshStandardMaterial
          color="#4f8cff"
          emissive="#4f8cff"
          emissiveIntensity={1.35}
          roughness={0.4}
        />
      </mesh>
    </group>
  )
}

/* ---------------- shield + lock: security ---------------- */

function Shield({ quality }: { quality: SceneQuality }) {
  const geometry = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0.86)
    s.bezierCurveTo(0.34, 0.76, 0.62, 0.62, 0.62, 0.34)
    s.bezierCurveTo(0.62, -0.22, 0.3, -0.66, 0, -0.92)
    s.bezierCurveTo(-0.3, -0.66, -0.62, -0.22, -0.62, 0.34)
    s.bezierCurveTo(-0.62, 0.62, -0.34, 0.76, 0, 0.86)
    const g = new THREE.ExtrudeGeometry(s, {
      depth: 0.2,
      bevelEnabled: true,
      bevelSize: 0.05,
      bevelThickness: 0.05,
      bevelSegments: 4,
      curveSegments: 28,
    })
    g.center()
    return g
  }, [])

  return (
    <group rotation={[0.05, -0.22, 0.02]}>
      <mesh geometry={geometry}>
        <Glass quality={quality} tint="#cfe0ff" />
      </mesh>
      <group position={[0, -0.04, 0.15]}>
        <mesh>
          <torusGeometry args={[0.15, 0.038, 10, 22, Math.PI]} />
          <meshStandardMaterial color="#6d63c9" metalness={0.65} roughness={0.35} />
        </mesh>
        <RoundedBox args={[0.4, 0.3, 0.11]} radius={0.05} smoothness={3} position={[0, -0.18, 0]}>
          <meshStandardMaterial color="#5b53b8" metalness={0.55} roughness={0.4} />
        </RoundedBox>
        <RoundedBox args={[0.05, 0.1, 0.02]} radius={0.02} smoothness={2} position={[0, -0.18, 0.07]}>
          <meshStandardMaterial color="#cfd6ff" emissive="#cfd6ff" emissiveIntensity={0.5} />
        </RoundedBox>
      </group>
    </group>
  )
}

/* ---------------- book: متعلم ---------------- */

function Book({ quality }: { quality: SceneQuality }) {
  const half = (side: 1 | -1) => (
    <group rotation={[0, 0, side * 0.36]} position={[side * 0.03, 0, 0]}>
      {/* cover */}
      <RoundedBox
        args={[0.92, 1.2, 0.05]}
        radius={0.02}
        smoothness={2}
        position={[side * 0.47, 0, -0.06]}
      >
        <meshPhysicalMaterial color="#10233f" metalness={0.35} roughness={0.45} clearcoat={0.7} />
      </RoundedBox>
      {/* page block */}
      <RoundedBox
        args={[0.86, 1.14, 0.1]}
        radius={0.012}
        smoothness={2}
        position={[side * 0.47, 0, 0.02]}
      >
        <meshStandardMaterial color="#e9eefc" roughness={0.9} metalness={0} />
      </RoundedBox>
      {/* printed lines on the page */}
      {[0.32, 0.14, -0.04, -0.22, -0.4].map((y, i) => (
        <mesh key={i} position={[side * 0.47, y, 0.075]}>
          <planeGeometry args={[0.62, 0.022]} />
          <meshStandardMaterial color="#8fa0c4" roughness={1} />
        </mesh>
      ))}
    </group>
  )

  return (
    <group rotation={[-0.14, 0.38, 0.06]}>
      {half(1)}
      {half(-1)}
      {/* spine */}
      <RoundedBox args={[0.1, 1.24, 0.14]} radius={0.03} smoothness={3}>
        <Glass quality={quality} tint="#dbe6ff" />
      </RoundedBox>
    </group>
  )
}

/* ---------------- waveform: voice / video content ---------------- */

function Waveform({ quality }: { quality: SceneQuality }) {
  const bars = [0.34, 0.66, 1.0, 0.72, 0.46, 0.8, 0.3]
  return (
    <group rotation={[0.06, -0.18, 0]}>
      {bars.map((h, i) => (
        <group key={i} position={[(i - (bars.length - 1) / 2) * 0.23, 0, Math.sin(i) * 0.14]}>
          <RoundedBox args={[0.15, h * 1.15, 0.24]} radius={0.07} smoothness={3}>
            <Glass quality={quality} tint="#cfe0ff" />
          </RoundedBox>
          <RoundedBox args={[0.07, h * 0.9, 0.1]} radius={0.035} smoothness={2}>
            <meshStandardMaterial
              color="#5f97ff"
              emissive="#3f7cff"
              emissiveIntensity={1.2}
              roughness={0.3}
            />
          </RoundedBox>
        </group>
      ))}
    </group>
  )
}

/* ---------------- floating cluster ---------------- */

type PieceProps = {
  position: [number, number, number]
  scale?: number
  speed?: number
  amplitude?: number
  phase?: number
  children: ReactNode
}

function Float({ position, scale = 1, speed = 1, amplitude = 0.08, phase = 0, children }: PieceProps) {
  const ref = useRef<THREE.Group>(null)
  useFrame((state) => {
    const g = ref.current
    if (!g) return
    const t = state.clock.elapsedTime * speed + phase
    g.position.y = position[1] + Math.sin(t) * amplitude
    g.rotation.y = Math.sin(t * 0.5) * 0.07
  })
  return (
    <group ref={ref} position={position} scale={scale}>
      {children}
    </group>
  )
}

export default function SceneObjects({ quality }: { quality: SceneQuality }) {
  const viewport = useThree((s) => s.viewport)
  const mobile = quality.tier === 'low'
  const scale = Math.min(1, Math.max(0.6, viewport.width / 12))

  // keep an 8% safety margin on both sides: never place a piece outside the frame
  const halfW = viewport.width / 2
  const safe = mobile ? halfW * 0.9 : 7.8
  const clampX = (x: number) => Math.max(-safe, Math.min(safe, x * scale * 2.6))

  const pieces = mobile
    ? {
        phone: [clampX(2.2), 1.55, -1.4] as [number, number, number],
        play: [clampX(-2.3), 1.9, -2.2] as [number, number, number],
        shield: [clampX(1.5), -2.05, -3.4] as [number, number, number],
        book: [clampX(-1.6), -2.35, -4.2] as [number, number, number],
        wave: [0, -2.95, -5.2] as [number, number, number],
      }
    : {
        phone: [clampX(3.65), -0.25, 0.6] as [number, number, number],
        play: [clampX(-3.95), 1.05, -0.8] as [number, number, number],
        shield: [clampX(3.35), 2.45, -3.4] as [number, number, number],
        book: [clampX(-3.35), -1.95, -3.7] as [number, number, number],
        wave: [clampX(3.55), -2.35, -4.9] as [number, number, number],
      }

  return (
    <group>
      <Float position={pieces.phone} scale={mobile ? 0.55 : 0.95} speed={0.7} amplitude={0.06}>
        <Phone quality={quality} />
      </Float>

      <Float position={pieces.play} scale={mobile ? 0.5 : 0.9} speed={0.9} amplitude={0.1} phase={1.4}>
        <PlayButton quality={quality} />
      </Float>

      <Float position={pieces.shield} scale={mobile ? 0.55 : 0.92} speed={0.6} amplitude={0.09} phase={0.6}>
        <Shield quality={quality} />
      </Float>

      <Float position={pieces.book} scale={mobile ? 0.52 : 0.94} speed={0.55} amplitude={0.07} phase={2.1}>
        <Book quality={quality} />
      </Float>

      <Float position={pieces.wave} scale={mobile ? 0.6 : 1} speed={0.8} amplitude={0.11} phase={3.2}>
        <Waveform quality={quality} />
      </Float>

      {!mobile && (
        <Float position={[clampX(-2.6), 2.5, -5.8]} scale={0.85} speed={0.5} amplitude={0.12} phase={4.1}>
          <Waveform quality={quality} />
        </Float>
      )}

      {/* soft ground, faded by scene fog so there is no hard horizon */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.6, -3]}>
        <planeGeometry args={[46, 46]} />
        <meshStandardMaterial color="#05080f" roughness={0.9} metalness={0.25} />
      </mesh>
    </group>
  )
}
