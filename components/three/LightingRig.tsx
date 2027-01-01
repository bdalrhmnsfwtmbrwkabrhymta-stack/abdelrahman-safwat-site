'use client'

import { Environment, Lightformer } from '@react-three/drei'

/**
 * Cinematic rig: a cool key light from above, a warm rim from behind and a
 * procedural lightformer environment (no external HDRI fetch) so the glass
 * surfaces have something to reflect.
 */
export default function LightingRig({ resolution = 128 }: { resolution?: number }) {
  return (
    <>
      <ambientLight intensity={0.35} color="#8ea8ff" />
      <directionalLight
        position={[3.5, 7, 4]}
        intensity={2.4}
        color="#cfe0ff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-5, 1.5, -4]} intensity={1.5} color="#8b5cf6" />
      <pointLight position={[0, -3, 3]} intensity={18} color="#4f8cff" distance={16} decay={2} />

      <Environment resolution={resolution}>
        <Lightformer intensity={3.2} position={[0, 6, -6]} scale={[12, 6, 1]} color="#dce8ff" />
        <Lightformer intensity={1.8} position={[-7, 1, 3]} scale={[6, 6, 1]} color="#4f8cff" />
        <Lightformer intensity={1.4} position={[7, -2, 2]} scale={[6, 6, 1]} color="#8b5cf6" />
        <Lightformer intensity={2.2} position={[0, -6, 1]} scale={[10, 3, 1]} color="#1b3b6f" />
      </Environment>
    </>
  )
}
