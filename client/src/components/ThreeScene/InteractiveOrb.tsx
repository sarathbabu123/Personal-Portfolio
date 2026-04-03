import { useRef, useState, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

export default function InteractiveOrb() {
  const orbRef = useRef<THREE.Mesh>(null!)
  const glowRef = useRef<THREE.Mesh>(null!)
  const { viewport, mouse } = useThree()
  const [hovered, setHovered] = useState(false)

  const material = useMemo(
    () => new THREE.MeshPhysicalMaterial({
      color: hovered ? '#bc8cf2' : '#58a6ff',
      emissive: hovered ? '#bc8cf2' : '#58a6ff',
      emissiveIntensity: hovered ? 0.5 : 0.2,
      metalness: 0.9,
      roughness: 0.1,
      transparent: true,
      opacity: 0.8,
    }),
    [hovered]
  )

  const glowMaterial = useMemo(
    () => new THREE.MeshBasicMaterial({
      color: hovered ? '#bc8cf2' : '#58a6ff',
      transparent: true,
      opacity: hovered ? 0.3 : 0.1,
      side: THREE.BackSide,
    }),
    [hovered]
  )

  useFrame(() => {
    if (orbRef.current) {
      orbRef.current.rotation.x += 0.005
      orbRef.current.rotation.y += 0.008
      const targetX = (mouse.x * viewport.width) / 3
      const targetY = (mouse.y * viewport.height) / 3
      orbRef.current.position.x += (targetX - orbRef.current.position.x) * 0.02
      orbRef.current.position.y += (targetY - orbRef.current.position.y) * 0.02
    }
    if (glowRef.current) {
      glowRef.current.scale.setScalar(hovered ? 1.8 : 1.5)
    }
  })

  return (
    <group>
      <mesh
        ref={orbRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <icosahedronGeometry args={[0.5, 1]} />
        <primitive object={material} attach="material" />
      </mesh>
      <mesh ref={glowRef} geometry={orbRef.current?.geometry}>
        <primitive object={glowMaterial} attach="material" />
      </mesh>
    </group>
  )
}
