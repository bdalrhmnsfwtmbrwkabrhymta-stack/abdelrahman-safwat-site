'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function Phone() {
  return (
    <group rotation={[0.1, -0.35, 0.06]}>
      <mesh>
        <boxGeometry args={[1.05, 2.05, 0.13]} />
        <meshStandardMaterial color="#1b1f2a" metalness={0.75} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.05, 0.072]}>
        <planeGeometry args={[0.9, 1.78]} />
        <meshStandardMaterial color="#2f7ff0" emissive="#1f5fbe" emissiveIntensity={0.55} roughness={0.25} />
      </mesh>
      <mesh position={[-0.28, 0.62, 0.08]}>
        <planeGeometry args={[0.3, 0.3]} />
        <meshStandardMaterial color="#f2564f" emissive="#c0342f" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.22, 0.62, 0.08]}>
        <planeGeometry args={[0.3, 0.12]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0, -0.72, 0.08]}>
        <circleGeometry args={[0.09, 20]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
      </mesh>
    </group>
  )
}

function Book() {
  const pageMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#f7f2e4', roughness: 0.9 }), [])
  const coverMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#c0342f', roughness: 0.55, metalness: 0.08 }), [])
  return (
    <group rotation={[0.32, -0.2, 0]} scale={1.05}>
      {[-1, 1].map((side) => (
        <group key={side} rotation={[0, 0, side * -0.22]}>
          <mesh position={[side * 0.52, 0, 0]}>
            <boxGeometry args={[1.02, 0.06, 1.34]} />
            <primitive object={coverMat} attach="material" />
          </mesh>
          <mesh position={[side * 0.52, 0.08, 0]}>
            <boxGeometry args={[0.96, 0.1, 1.26]} />
            <primitive object={pageMat} attach="material" />
          </mesh>
        </group>
      ))}
      <mesh position={[0, -0.02, 0]}>
        <boxGeometry args={[0.14, 0.12, 1.36]} />
        <meshStandardMaterial color="#8d2a26" roughness={0.6} />
      </mesh>
    </group>
  )
}

function PlayButton() {
  const tri = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-0.3, 0.44)
    shape.lineTo(0.5, 0)
    shape.lineTo(-0.3, -0.44)
    shape.lineTo(-0.3, 0.44)
    const g = new THREE.ExtrudeGeometry(shape, { depth: 0.1, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 })
    g.center()
    return g
  }, [])
  return (
    <group rotation={[0.05, -0.25, 0]}>
      <mesh position={[0, 0, 0.03]}>
        <circleGeometry args={[1.05, 56]} />
        <meshStandardMaterial color="#e0453f" metalness={0.25} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.035]}>
        <ringGeometry args={[0.96, 1.05, 56]} />
        <meshStandardMaterial color="#ffffff" metalness={0.3} roughness={0.28} />
      </mesh>
      <mesh geometry={tri} position={[0.06, 0, 0.1]}>
        <meshStandardMaterial color="#ffffff" roughness={0.35} metalness={0.05} />
      </mesh>
    </group>
  )
}

function Spin({ children }: { children: React.ReactNode }) {
  const g = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!g.current) return
    const t = state.clock.elapsedTime
    g.current.rotation.y = Math.sin(t * 0.45) * 0.35
    g.current.rotation.x = Math.sin(t * 0.3) * 0.08
  })
  return <group ref={g}>{children}</group>
}

export default function CardCanvas({ kind }: { kind: string }) {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0.2, 3.6], fov: 38 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.1} />
      <directionalLight position={[3, 5, 4]} intensity={2.4} color="#ffffff" />
      <directionalLight position={[-4, 2, 2]} intensity={0.9} color="#9fd0ff" />
      <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.6}>
        <Spin>{kind === 'book' ? <Book /> : kind === 'play' ? <PlayButton /> : <Phone />}</Spin>
      </Float>
    </Canvas>
  )
}
