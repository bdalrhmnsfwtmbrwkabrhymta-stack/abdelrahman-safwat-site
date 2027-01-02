'use client'

import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Cloud, Clouds } from '@react-three/drei'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { Water } from 'three/examples/jsm/objects/Water.js'

/* ——— سحب المركب بالإيد/الماوس ——— */
const DRAG = { px: 0, py: 0, vx: 0, vy: 0, speed: 0, active: false, touch: false }
const DRAG_RATIO = 0.5
const BOAT_Z = -1.2
/* الحركة مربوطة بعرض الشاشة: نص شاشة سحب = ربع شاشة حركة على الأقل */
function dragWorld(camera: THREE.PerspectiveCamera, size: { width: number; height: number }, baseX: number) {
  const dist = Math.max(0.5, camera.position.z - BOAT_Z)
  const visH = 2 * Math.tan((camera.fov * Math.PI) / 360) * dist
  const visW = visH * (size.width / Math.max(1, size.height))
  const worldPerPx = visW / Math.max(1, size.width)
  const limit = visW * 0.34
  const dx = Math.max(-limit - baseX, Math.min(limit - baseX, DRAG.px * DRAG_RATIO * worldPerPx))
  const dy = Math.max(-0.9, Math.min(1.1, DRAG.py * DRAG_RATIO * 0.45 * worldPerPx))
  return { dx, dy }
}

function DragController() {
  const { gl } = useThree()
  useEffect(() => {
    const el = gl.domElement
    el.style.touchAction = 'pan-y'
    let id: number | null = null
    let lx = 0
    let ly = 0
    let lt = 0

    const onDown = (e: PointerEvent) => {
      id = e.pointerId
      DRAG.active = true
      DRAG.touch = e.pointerType === 'touch'
      lx = e.clientX
      ly = e.clientY
      lt = performance.now()
      try { el.setPointerCapture(e.pointerId) } catch { /* ignore */ }
    }
    const onMove = (e: PointerEvent) => {
      if (!DRAG.active || e.pointerId !== id) return
      const now = performance.now()
      const dx = e.clientX - lx
      const dy = e.clientY - ly
      const dt = Math.max(8, now - lt)
      lx = e.clientX
      ly = e.clientY
      lt = now
      DRAG.px += dx
      DRAG.py -= dy
      DRAG.vx = dx / dt
      DRAG.vy = dy / dt
      DRAG.speed = Math.min(1, Math.abs(dx) / 26 + Math.abs(dy) / 40)
      if (e.cancelable) e.preventDefault()
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerId !== id) return
      DRAG.active = false
      id = null
      try { el.releasePointerCapture(e.pointerId) } catch { /* ignore */ }
    }

    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove, { passive: false })
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [gl])
  return null
}

const BP = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

/* ------------------------------------------------------------------ */
/* sea                                                                 */
/* ------------------------------------------------------------------ */

function Sea() {
  const water = useMemo(() => {
    const geo = new THREE.PlaneGeometry(4000, 4000)
    const normals = new THREE.TextureLoader().load(`${BP}/textures/waternormals.jpg`)
    normals.wrapS = normals.wrapT = THREE.RepeatWrapping
    const w = new Water(geo, {
      textureWidth: 512,
      textureHeight: 512,
      waterNormals: normals,
      sunDirection: new THREE.Vector3(-0.55, 0.42, -0.72).normalize(),
      sunColor: 0xffffff,
      waterColor: 0x0e6fa8,
      distortionScale: 3.0,
      fog: false,
    })
    w.rotation.x = -Math.PI / 2
    const u = (w.material as THREE.ShaderMaterial).uniforms
    if (u.size) u.size.value = 3.2
    return w
  }, [])

  useFrame((_, delta) => {
    const u = (water.material as THREE.ShaderMaterial).uniforms
    if (u.time) u.time.value += delta * 0.45
  })

  return <primitive object={water} position={[0, -0.9, 0]} />
}

/* ------------------------------------------------------------------ */
/* sky + sun + clouds                                                  */
/* ------------------------------------------------------------------ */

function SkyEnv() {
  return <Environment files={`${BP}/hdri/sky-clear.hdr`} background backgroundIntensity={1.35} />
}

function CloudLayer() {
  return (
    <Clouds texture={`${BP}/textures/cloud.png`} limit={120} range={40}>
      <Cloud position={[-24, 17, -48]} scale={[7, 2, 4]} opacity={0.32} speed={0.1} />
      <Cloud position={[20, 20, -58]} scale={[6, 1.8, 3.5]} opacity={0.26} speed={0.08} />
      <Cloud position={[-4, 26, -74]} scale={[9, 2.4, 5]} opacity={0.18} speed={0.06} />
    </Clouds>
  )
}

function makeFoamTexture(inner: number) {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const ctx = c.getContext('2d') as CanvasRenderingContext2D
  const g = ctx.createRadialGradient(128, 128, 128 * inner, 128, 128, 126)
  g.addColorStop(0, 'rgba(255,255,255,0)')
  g.addColorStop(0.35, 'rgba(255,255,255,0.55)')
  g.addColorStop(0.7, 'rgba(255,255,255,0.9)')
  g.addColorStop(0.9, 'rgba(255,255,255,0.35)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function Foam({
  position,
  size,
  opacity = 0.85,
  stretch = 1,
  rotation = 0,
}: {
  position: [number, number, number]
  size: number
  opacity?: number
  stretch?: number
  rotation?: number
}) {
  const tex = useMemo(() => makeFoamTexture(0.18), [])
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, rotation]} scale={[size * stretch, size, 1]}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial map={tex} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  )
}

/* ------------------------------------------------------------------ */
/* sailboat                                                            */
/* ------------------------------------------------------------------ */

function makeSail(w: number, h: number, belly = 0.26) {
  const seg = 26
  const g = new THREE.PlaneGeometry(w, h, seg, seg)
  const pos = g.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < pos.count; i++) {
    const x0 = pos.getX(i)
    const y = pos.getY(i)
    const u = x0 / w + 0.5
    const v = y / h + 0.5
    // luff (u=0, mast edge) stays dead straight; only the leech is drawn in
    const leech = Math.pow(u, 1.3)
    const x = x0 * (1 - v * 0.92 * leech)
    const nz =
      Math.sin(Math.PI * u) * belly * (0.35 + 0.75 * v) * (1 - v * 0.25) -
      Math.sin(Math.PI * v) * belly * 0.18 * Math.sin(Math.PI * u)
    pos.setXYZ(i, x, y, nz)
  }
  g.computeVertexNormals()
  return g
}

function makeSailTexture() {
  const c = document.createElement('canvas')
  c.width = 256
  c.height = 256
  const ctx = c.getContext('2d') as CanvasRenderingContext2D
  ctx.fillStyle = '#fbf8f0'
  ctx.fillRect(0, 0, 256, 256)
  const g = ctx.createLinearGradient(0, 0, 256, 0)
  g.addColorStop(0, 'rgba(0,0,0,0.12)')
  g.addColorStop(0.35, 'rgba(255,255,255,0)')
  g.addColorStop(1, 'rgba(0,0,0,0.07)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 256)
  ctx.lineWidth = 2
  for (let i = 1; i < 5; i++) {
    const y = (256 / 5) * i
    ctx.strokeStyle = 'rgba(120,110,95,0.34)'
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(256, y)
    ctx.stroke()
    ctx.strokeStyle = 'rgba(120,110,95,0.2)'
    ctx.setLineDash([6, 5])
    ctx.beginPath()
    ctx.moveTo(0, y + 4)
    ctx.lineTo(256, y + 4)
    ctx.stroke()
    ctx.setLineDash([])
  }
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

function Sailboat({ x = -4.5 }: { x?: number }) {
  const hull = useMemo(() => {
    const g = new THREE.SphereGeometry(1, 40, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2)
    const pos = g.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i)
      let y = pos.getY(i)
      let z = pos.getZ(i)
      const bow = Math.max(0, x)
      const stern = Math.max(0, -x)
      // narrow the beam toward a pointed bow, slight tuck at the stern
      z *= 1 - 0.72 * bow * bow - 0.2 * stern * stern
      // flat transom: cut the stern square instead of rounding it off
      if (x < -0.82) x = -0.82 + (x + 0.82) * 0.12
      // flatten and lift the keel so the hull reads as a boat, not a bowl
      if (y < -0.5) y = -0.5 + (y + 0.5) * 0.42
      pos.setXYZ(i, x, y, z)
    }
    g.scale(2.45, 1.15, 0.92)
    g.translate(0, 0.06, 0)
    g.computeVertexNormals()
    return g
  }, [])

  const deck = useMemo(() => {
    const g = new THREE.CircleGeometry(1, 32)
    g.scale(2.45, 0.92, 1)
    g.rotateX(-Math.PI / 2)
    return g
  }, [])

  const sailTex = useMemo(() => makeSailTexture(), [])
  const mainSail = useMemo(() => makeSail(2.3, 3.1, 0.22), [])
  const jibSail = useMemo(() => makeSail(1.5, 2.7, 0.16), [])

  const group = useRef<THREE.Group>(null)
  useFrame((state, delta) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    // السحب: المركب بتتحرك مع الإيد، وبترجع لمكانها بنعومة لما الزائر يسيبها
    if (!DRAG.active) {
      const back = Math.pow(0.02, delta / 1.6)
      DRAG.px *= back
      DRAG.py *= back
      DRAG.vx *= back
      DRAG.vy *= back
      DRAG.speed *= back
    }
    const { dx, dy } = dragWorld(state.camera as THREE.PerspectiveCamera, state.size, x)
    const tiltK = DRAG.touch ? 0.5 : 0.35
    const pitchK = DRAG.touch ? 0.3 : 0.22
    const tilt = Math.max(-0.34, Math.min(0.34, -DRAG.vx * tiltK))
    const pitch = Math.max(-0.2, Math.min(0.2, DRAG.vy * pitchK))
    group.current.position.x = x + dx
    group.current.position.y = -0.55 + Math.sin(t * 0.9) * 0.05 + dy * 0.32
    group.current.rotation.z = Math.sin(t * 0.7) * 0.03 + tilt
    group.current.rotation.x = Math.sin(t * 0.55 + 1) * 0.018 + pitch
  })

  return (
    <group ref={group} position={[x, -0.55, -1.2]} rotation={[0, 0.48, 0]} scale={0.52}>
      {/* hull */}
      <mesh geometry={hull}>
        <meshStandardMaterial color="#c0342f" roughness={0.28} metalness={0.35} envMapIntensity={1.1} />
      </mesh>
      {/* white sheer stripe just under the deck */}
      <mesh geometry={hull} scale={[1.006, 0.16, 1.006]} position={[0, 0.02, 0]}>
        <meshStandardMaterial color="#fbf7ef" roughness={0.35} metalness={0.05} envMapIntensity={1} />
      </mesh>
      {/* waterline stripe */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[2.44, 0.9, 1]} position={[0, -0.2, 0]}>
        <torusGeometry args={[1, 0.045, 6, 44]} />
        <meshStandardMaterial color="#8d2520" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* gunwale rim */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[2.4, 0.9, 1]} position={[0, 0.14, 0]}>
        <torusGeometry args={[1, 0.055, 8, 44]} />
        <meshStandardMaterial color="#f2ece0" roughness={0.4} metalness={0.15} envMapIntensity={0.9} />
      </mesh>
      {/* deck */}
      <mesh geometry={deck} position={[0, 0.1, 0]}>
        <meshStandardMaterial color="#c89b6d" roughness={0.62} metalness={0.02} envMapIntensity={0.8} />
      </mesh>
      {/* deck planks */}
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={`plank-${i}`} position={[-1.56 + i * 0.78, 0.115, 0]}>
          <boxGeometry args={[0.72, 0.028, 1.62]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#c89b6d' : '#b8895b'} roughness={0.58} metalness={0.02} envMapIntensity={0.7} />
        </mesh>
      ))}
      {/* railing: posts + top rail */}
      {Array.from({ length: 10 }).map((_, i) => {
        const a = (i / 10) * Math.PI * 2
        return (
          <mesh key={`post-${i}`} position={[Math.cos(a) * 2.28, 0.28, Math.sin(a) * 0.84]}>
            <cylinderGeometry args={[0.022, 0.022, 0.36, 6]} />
            <meshStandardMaterial color="#e8e1d2" roughness={0.5} metalness={0.2} />
          </mesh>
        )
      })}
      <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[2.28, 0.84, 1]} position={[0, 0.46, 0]}>
        <torusGeometry args={[1, 0.026, 6, 40]} />
        <meshStandardMaterial color="#efe8da" roughness={0.45} metalness={0.25} />
      </mesh>
      {/* pennant at the masthead */}
      <mesh position={[0.35, 3.68, 0]} rotation={[0, 0, 0.2]}>
        <planeGeometry args={[0.42, 0.22]} />
        <meshStandardMaterial color="#d8403a" roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
      {/* cabin */}
      <mesh position={[0.15, 0.42, 0]}>
        <boxGeometry args={[1.05, 0.52, 0.72]} />
        <meshStandardMaterial color="#f6f1e6" roughness={0.7} />
      </mesh>
      <mesh position={[0.15, 0.7, 0]}>
        <boxGeometry args={[1.12, 0.08, 0.78]} />
        <meshStandardMaterial color="#e7dfd0" roughness={0.7} />
      </mesh>
      {/* mast */}
      <mesh position={[0.35, 2.0, 0]}>
        <cylinderGeometry args={[0.05, 0.07, 3.6, 10]} />
        <meshStandardMaterial color="#9c7748" roughness={0.85} />
      </mesh>
      {/* boom */}
      <mesh position={[0.35, 0.62, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.035, 0.035, 1.9, 8]} />
        <meshStandardMaterial color="#9c7748" roughness={0.85} />
      </mesh>
      {/* main sail: leading edge on the mast, bellying to the stern */}
      <mesh geometry={mainSail} position={[0.35, 2.15, 0]} rotation={[0, 0.06, 0]}>
        <meshStandardMaterial map={sailTex} color="#d6ceb8" roughness={0.97} metalness={0} side={THREE.DoubleSide} envMapIntensity={0.55} />
      </mesh>
      {/* jib: forward of the mast */}
      <mesh geometry={jibSail} position={[0.35, 2.0, 0]} rotation={[0, -0.05, 0]}>
        <meshStandardMaterial map={sailTex} color="#cfc7b2" roughness={0.98} metalness={0} side={THREE.DoubleSide} envMapIntensity={0.5} />
      </mesh>
      {/* red sail band */}
      <mesh position={[0.35, 1.62, 0.02]}>
        <planeGeometry args={[1.5, 0.16]} />
        <meshStandardMaterial color="#d8403a" roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
      {/* shrouds: masthead down to the deck edges */}
      <mesh position={[0.35, 2.0, 0.62]} rotation={[0.24, 0, 0]}>
        <cylinderGeometry args={[0.009, 0.009, 3.2, 5]} />
        <meshStandardMaterial color="#5c4c3a" />
      </mesh>
      <mesh position={[0.35, 2.0, -0.62]} rotation={[-0.24, 0, 0]}>
        <cylinderGeometry args={[0.009, 0.009, 3.2, 5]} />
        <meshStandardMaterial color="#5c4c3a" />
      </mesh>
      {/* rigging */}
      <mesh position={[1.05, 1.85, 0]} rotation={[0, 0, -0.62]}>
        <cylinderGeometry args={[0.012, 0.012, 2.6, 6]} />
        <meshStandardMaterial color="#6b5a45" />
      </mesh>
      <mesh position={[-0.55, 1.9, 0]} rotation={[0, 0, 0.55]}>
        <cylinderGeometry args={[0.012, 0.012, 2.9, 6]} />
        <meshStandardMaterial color="#6b5a45" />
      </mesh>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/* lighthouse + rocks + mountain                                       */
/* ------------------------------------------------------------------ */

function SunGlow() {
  const texture = useMemo(() => {
    const size = 256
    const c = document.createElement('canvas')
    c.width = size
    c.height = size
    const ctx = c.getContext('2d')
    if (ctx) {
      const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
      g.addColorStop(0, 'rgba(255,255,235,1)')
      g.addColorStop(0.25, 'rgba(255,245,200,0.75)')
      g.addColorStop(0.6, 'rgba(255,235,180,0.18)')
      g.addColorStop(1, 'rgba(255,235,180,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, size, size)
    }
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])

  return (
    <group>
      <sprite position={[-17, 14, -34]} scale={[17, 17, 1]}>
        <spriteMaterial map={texture} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[-13 + i * 1.5, 9.0 - i * 0.6, -27]} rotation={[0, 0, -0.38 - i * 0.05]}>
          <planeGeometry args={[1.1 + i * 0.5, 22]} />
          <meshBasicMaterial
            color="#fff6d8"
            transparent
            opacity={0.1 - i * 0.02}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  )
}

function Lighthouse({ x = 9.6 }: { x?: number }) {
  return (
    <group position={[x, -1.05, -10]} rotation={[0, -0.35, 0]} scale={1.05}>
      {/* island: big rock with a sandy shelf around its base */}
      <mesh position={[0, -0.25, 0]} scale={[1.6, 0.82, 1.3]}>
        <dodecahedronGeometry args={[1.25, 0]} />
        <meshStandardMaterial color="#9d8f88" roughness={1} flatShading />
      </mesh>
      <mesh position={[0, -0.55, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.15, 0.95, 1]}>
        <circleGeometry args={[2.1, 26]} />
        <meshStandardMaterial color="#e6cfa6" roughness={1} />
      </mesh>
      {/* tower */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.3, 0.45, 3.1, 16]} />
        <meshStandardMaterial color="#fbf6ee" roughness={0.6} />
      </mesh>
      <mesh position={[0, 2.15, 0]}>
        <cylinderGeometry args={[0.36, 0.39, 0.42, 16]} />
        <meshStandardMaterial color="#e0453f" roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.1, 0]}>
        <cylinderGeometry args={[0.42, 0.44, 0.36, 16]} />
        <meshStandardMaterial color="#e0453f" roughness={0.55} />
      </mesh>
      {/* lamp room */}
      <mesh position={[0, 3.2, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.42, 12]} />
        <meshStandardMaterial color="#ffe9a8" emissive="#ffd166" emissiveIntensity={1.4} />
      </mesh>
      <mesh position={[0, 3.52, 0]}>
        <coneGeometry args={[0.34, 0.34, 12]} />
        <meshStandardMaterial color="#e0453f" roughness={0.5} />
      </mesh>
    </group>
  )
}

function HorizonHaze() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = 8
    c.height = 128
    const ctx = c.getContext('2d') as CanvasRenderingContext2D
    const g = ctx.createLinearGradient(0, 0, 0, 128)
    g.addColorStop(0, 'rgba(214,233,244,0)')
    g.addColorStop(0.55, 'rgba(214,233,244,0.35)')
    g.addColorStop(1, 'rgba(226,240,248,0.85)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 8, 128)
    const t = new THREE.CanvasTexture(c)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [])

  return (
    <mesh position={[0, 3.4, -88]}>
      <planeGeometry args={[420, 26]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  )
}

function Mountain() {
  const geo = useMemo(() => {
    const g = new THREE.IcosahedronGeometry(6.5, 2)
    const pos = g.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i)
      const y = pos.getY(i)
      const z = pos.getZ(i)
      const n = Math.sin(x * 0.6) * Math.cos(z * 0.5) * 0.5 + Math.sin(y * 0.9) * 0.3
      pos.setXYZ(i, x * (1 + n * 0.06), y * (1 + n * 0.1), z * (1 + n * 0.06))
    }
    g.computeVertexNormals()
    return g
  }, [])

  return (
    <mesh geometry={geo} position={[-30, -2.8, -70]} scale={[2.3, 1.7, 1.8]} rotation={[0, 0.6, 0]}>
      <meshStandardMaterial color="#6d95b8" roughness={1} flatShading envMapIntensity={0.3} />
    </mesh>
  )
}

/* ------------------------------------------------------------------ */
/* camera rig                                                          */
/* ------------------------------------------------------------------ */

function CameraRig({ narrow }: { narrow: boolean }) {
  const { camera } = useThree()
  const p = useRef(0)

  useFrame((_, delta) => {
    const track = document.getElementById('hero-track')
    const travel = track ? Math.max(track.offsetHeight - window.innerHeight, 1) : 1
    const raw = Math.min(1, Math.max(0, window.scrollY / travel))
    const k = 1 - Math.pow(0.0025, delta)
    p.current += (raw - p.current) * k
    const t = p.current * p.current * (3 - 2 * p.current)

    // start above the water looking at the boat, then dive under the surface
    const back = narrow ? 7.5 : 0
    camera.position.set(
      THREE.MathUtils.lerp(0.2, 0.1, t),
      THREE.MathUtils.lerp(4.2, -6.4, t) + (narrow ? 0.8 : 0),
      THREE.MathUtils.lerp(13.6, 7.6, t) + back,
    )
    camera.lookAt(0, THREE.MathUtils.lerp(1.9, -3.4, t), THREE.MathUtils.lerp(0, -6, t))
  })

  return null
}

/* ------------------------------------------------------------------ */

function BoatFoam({ x }: { x: number }) {
  const g = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!g.current) return
    const t = state.clock.elapsedTime
    const { dx, dy } = dragWorld(state.camera as THREE.PerspectiveCamera, state.size, x)
    g.current.position.x = x + dx * 0.94
    g.current.position.y = -0.88 + dy * 0.18 + Math.sin(t * 1.1) * 0.012
    const s = 1 + Math.min(1, DRAG.speed) * 0.3
    g.current.scale.set(s, 1, s)
  })
  return (
    <group ref={g} position={[x, -0.88, -1.1]}>
      <Foam position={[0.05, 0, 0]} size={2.3} stretch={1.3} opacity={0.85} />
    </group>
  )
}

const SPARKS = [
  { r: 2.35, a: 0.35, y: 0.35, s: 0.05 },
  { r: 2.75, a: 1.35, y: 0.95, s: 0.042 },
  { r: 2.15, a: 2.25, y: 0.62, s: 0.058 },
  { r: 2.95, a: 3.15, y: 1.2, s: 0.04 },
  { r: 2.5, a: 4.1, y: 0.48, s: 0.05 },
  { r: 3.15, a: 5.05, y: 0.85, s: 0.038 },
  { r: 2.65, a: 5.9, y: 1.35, s: 0.046 },
]

function BoatSparks({ x }: { x: number }) {
  const g = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!g.current) return
    const t = state.clock.elapsedTime
    const { dx, dy } = dragWorld(state.camera as THREE.PerspectiveCamera, state.size, x)
    g.current.position.x = x + dx
    g.current.position.y = dy * 0.4
    g.current.rotation.y = t * 0.22
    g.current.scale.setScalar(1 + Math.min(1, DRAG.speed) * 0.22)
  })
  return (
    <group ref={g}>
      {SPARKS.map((it, i) => (
        <mesh key={i} position={[Math.cos(it.a) * it.r, it.y, Math.sin(it.a) * it.r * 0.5]}>
          <sphereGeometry args={[it.s, 10, 10]} />
          <meshStandardMaterial color="#ffe6b0" emissive="#f4c574" emissiveIntensity={1.5} roughness={0.4} />
        </mesh>
      ))}
    </group>
  )
}

function SceneContents() {
  const { size } = useThree()
  const narrow = size.width / size.height < 0.85
  const boatX = narrow ? -1.1 : -4.5
  const lightX = narrow ? 4.2 : 9.6
  return (
    <>
      <ambientLight intensity={1.15} color="#dff1ff" />
      <directionalLight position={[8, 14, 6]} intensity={1.9} color="#fff4d6" />
      <directionalLight position={[-9, 4, -6]} intensity={0.9} color="#a9d8ff" />
      <SkyEnv />
      <Sea />
      <HorizonHaze />
      <Lighthouse x={lightX} />
      <Sailboat x={boatX} />
      {/* foam collars + wake so the hulls sit IN the water */}
      <BoatFoam x={boatX} />
      <BoatSparks x={boatX} />
      <Foam position={[lightX, -0.86, -10]} size={3.2} opacity={0.8} />
      <Foam position={[lightX, -0.855, -9.2]} size={3.2} stretch={1.5} rotation={0.2} opacity={0.22} />
      {/* distant coastline rocks to break the horizon line */}
      
      
      
      <DragController />
      <CameraRig narrow={narrow} />
    </>
  )
}

export default function OceanScene({ quality }: { quality: 'low' | 'high' }) {
  return (
    <Canvas
      dpr={quality === 'high' ? [1, 1.7] : [0.9, 1.3]}
      gl={{ antialias: quality === 'high', alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: [0.2, 4.2, 13.6], fov: 46, near: 0.1, far: 2000 }}
      onCreated={({ gl }) => {
        ;(window as Window & { __gl?: THREE.WebGLRenderer }).__gl = gl
      }}
    >
      <SceneContents />
    </Canvas>
  )
}
