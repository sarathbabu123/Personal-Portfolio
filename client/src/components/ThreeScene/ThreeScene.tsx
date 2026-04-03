import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import ParticleField from './ParticleField'
import FloatingShape from './FloatingShape'
import ConnectionNetwork from './ConnectionNetwork'

interface ThreeSceneProps {
  interactive?: boolean
  density?: number
}

export default function ThreeScene({ interactive = false, density = 2000 }: ThreeSceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 75 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
    >
      <ambientLight intensity={0.1} />
      <pointLight position={[10, 10, 10]} intensity={0.5} color="#58a6ff" />
      <pointLight position={[-10, -10, -10]} intensity={0.3} color="#bc8cf2" />
      <ParticleField count={density} />
      <ConnectionNetwork count={40} />
      <FloatingShape />
      {interactive && <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />}
    </Canvas>
  )
}
