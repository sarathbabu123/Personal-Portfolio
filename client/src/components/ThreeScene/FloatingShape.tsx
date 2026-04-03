import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'

export default function FloatingShape() {
  const torusRef = useRef<Mesh>(null!)
  const icoRef = useRef<Mesh>(null!)
  const octaRef = useRef<Mesh>(null!)

  const torusGeo = useMemo(() => new THREE.TorusGeometry(0.6, 0.2, 16, 100), [])
  const icoGeo = useMemo(() => new THREE.IcosahedronGeometry(0.4, 0), [])
  const octaGeo = useMemo(() => new THREE.OctahedronGeometry(0.3, 0), [])

  const wireMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#58a6ff', wireframe: true, transparent: true, opacity: 0.15 }),
    []
  )

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.15
      torusRef.current.rotation.y = t * 0.1
      torusRef.current.position.x = Math.sin(t * 0.3) * 0.5
      torusRef.current.position.y = Math.cos(t * 0.2) * 0.3
    }
    if (icoRef.current) {
      icoRef.current.rotation.y = -t * 0.2
      icoRef.current.rotation.z = t * 0.1
      icoRef.current.position.x = -Math.sin(t * 0.25) * 0.8
      icoRef.current.position.y = Math.cos(t * 0.35) * 0.5
    }
    if (octaRef.current) {
      octaRef.current.rotation.x = t * 0.25
      octaRef.current.rotation.y = -t * 0.15
      octaRef.current.position.x = Math.cos(t * 0.4) * 0.7
      octaRef.current.position.y = Math.sin(t * 0.3) * 0.4
    }
  })

  return (
    <>
      <mesh ref={torusRef} position={[0, 0, -1]} geometry={torusGeo} material={wireMat} />
      <mesh ref={icoRef} position={[0, 0, -1]} geometry={icoGeo} material={wireMat.clone()} />
      <mesh ref={octaRef} position={[0, 0, -1]} geometry={octaGeo} material={wireMat.clone()} />
    </>
  )
}
