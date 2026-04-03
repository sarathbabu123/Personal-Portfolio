import { memo, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'

// Particle cloud that reacts to mouse
function ParticleField() {
  const ref = useRef<THREE.Points>(null)
  const velocities = useMemo(() => {
    const arr = new Float32Array(4000 * 3)
    for (let i = 0; i < 4000 * 3; i++) {
      arr[i] = (Math.random() - 0.5) * 0.001
    }
    return arr
  }, [])

  const sphere = useMemo(() => {
    const positions = new Float32Array(4000 * 3)
    for (let i = 0; i < 4000 * 3; i += 3) {
      const r = 1.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i] = r * Math.sin(phi) * Math.cos(theta)
      positions[i + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i + 2] = r * Math.cos(phi)
    }
    return positions
  }, [])

  useFrame((state, delta) => {
    if (!ref.current) return
    const mesh = ref.current
    const pos = mesh.geometry.attributes.position

    const mouse = state.pointer
    for (let i = 0; i < pos.count; i++) {
      const ix = i * 3
      const iy = i * 3 + 1
      const iz = i * 3 + 2

      velocities[ix] += mouse.x * 0.0005
      velocities[iy] += mouse.y * 0.0005
      velocities[ix] *= 0.98
      velocities[iy] *= 0.98

      pos.array[ix] += velocities[ix]
      pos.array[iy] += velocities[iy]

      const dist = Math.sqrt(
        pos.array[ix] ** 2 + pos.array[iy] ** 2 + pos.array[iz] ** 2
      )
      if (dist > 1.7) {
        pos.array[ix] *= 0.99
        pos.array[iy] *= 0.99
        pos.array[iz] *= 0.99
      }
    }
    pos.needsUpdate = true
    mesh.rotation.y += delta * 0.05
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00ff88"
          size={0.0025}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.8}
        />
      </Points>
    </group>
  )
}

function FloatingShapes() {
  const mesh1 = useRef<THREE.Mesh>(null)
  const mesh2 = useRef<THREE.Mesh>(null)
  const mesh3 = useRef<THREE.Mesh>(null)

  useFrame((state, delta) => {
    if (mesh1.current) mesh1.current.rotation.x += delta * 0.2
    if (mesh2.current) mesh2.current.rotation.y += delta * 0.3
    if (mesh3.current) mesh3.current.rotation.z += delta * 0.15
    const t = state.clock.elapsedTime * 0.5
    ;[mesh1, mesh2, mesh3].forEach((r) => {
      if (r.current) r.current.position.y += Math.sin(t) * 0.001
    })
  })

  return (
    <>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh ref={mesh1} position={[-3, 1.5, -2]}>
          <icosahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial color="#00ff88" wireframe transparent opacity={0.4} />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.8}>
        <mesh ref={mesh2} position={[3, -0.5, -3]}>
          <torusKnotGeometry args={[0.4, 0.12, 100, 16]} />
          <meshStandardMaterial color="#8b5cf6" wireframe transparent opacity={0.35} />
        </mesh>
      </Float>
      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.2}>
        <mesh ref={mesh3} position={[2, 2, -1]}>
          <octahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="#06b6d4" wireframe transparent opacity={0.5} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.5}>
        <mesh position={[-2, -1, -4]}>
          <dodecahedronGeometry args={[0.3, 0]} />
          <meshStandardMaterial color="#f472b6" wireframe transparent opacity={0.3} />
        </mesh>
      </Float>
      <Float speed={2.2} rotationIntensity={0.7} floatIntensity={1.5}>
        <mesh position={[0, 3, -3]}>
          <tetrahedronGeometry args={[0.35, 0]} />
          <meshStandardMaterial color="#fbbf24" wireframe transparent opacity={0.3} />
        </mesh>
      </Float>
    </>
  )
}

function CameraRig() {
  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.5
    state.camera.position.x = Math.sin(t) * 0.4 + (state.pointer?.x || 0) * 0.25
    state.camera.position.y = Math.cos(t * 0.7) * 0.2 + (state.pointer?.y || 0) * 0.15
    state.camera.position.z = 5
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00ff88" />
      <pointLight position={[-10, -5, 5]} intensity={0.5} color="#8b5cf6" />
      <ParticleField />
      <FloatingShapes />
      <CameraRig />
    </>
  )
}

export const ThreeBackground = memo(function ThreeBackground() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <Scene />
    </Canvas>
  )
})
