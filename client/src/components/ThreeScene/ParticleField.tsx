import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

interface ParticleFieldProps {
  count?: number
  size?: number
  color?: string
  speed?: number
}

export default function ParticleField({ count = 2000, size = 0.003, color = '#58a6ff', speed = 0.0003 }: ParticleFieldProps) {
  const meshRef = useRef<THREE.Points>(null!)

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 8
      positions[i + 1] = (Math.random() - 0.5) * 8
      positions[i + 2] = (Math.random() - 0.5) * 8
    }
    return positions
  }, [count])

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += speed
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1
    }
  })

  return (
    <Points ref={meshRef} positions={particles} stride={3}>
      <PointMaterial
        transparent
        size={size}
        sizeAttenuation
        depthWrite={false}
        color={color}
        opacity={0.8}
      />
    </Points>
  )
}
