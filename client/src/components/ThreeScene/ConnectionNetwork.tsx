import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'

interface ConnectionNetworkProps {
  count?: number
}

export default function ConnectionNetwork({ count = 40 }: ConnectionNetworkProps) {
  const groupRef = useRef<THREE.Group>(null!)

  const positions = useMemo(() => {
    const pos: [number, number, number][] = []
    for (let i = 0; i < count; i++) {
      pos.push([
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4 - 1,
      ])
    }
    return pos
  }, [count])

  const connections = useMemo(() => {
    const lines: [[number, number, number], [number, number, number]][] = []
    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        const dist = Math.sqrt(
          (positions[i][0] - positions[j][0]) ** 2 +
          (positions[i][1] - positions[j][1]) ** 2 +
          (positions[i][2] - positions[j][2]) ** 2
        )
        if (dist < 2.5) {
          lines.push([positions[i], positions[j]])
        }
      }
    }
    return lines
  }, [positions])

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.05) * 0.05
    }
  })

  return (
    <group ref={groupRef}>
      {connections.slice(0, 30).map((line, i) => (
        <Line
          key={i}
          points={line}
          color="#58a6ff"
          lineWidth={0.5}
          transparent
          opacity={0.08}
        />
      ))}
    </group>
  )
}
