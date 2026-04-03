import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, OrbitControls } from '@react-three/drei'
import { useState, useRef, useMemo } from 'react'
import * as THREE from 'three'
import ProfileCard from '../components/sections/ProfileCard'

const timeline = [
  {
    date: 'Jul 2024 — Present',
    title: 'Software Engineer — Mooving (SAR)',
    desc: 'Leading initiatives in Computer Vision and AI-ML optimizations for sustainable mobility solutions. Building real-time driver monitoring systems, driver behavior analysis, and route optimization pipelines using OpenCV, PyTorch, and Python.',
    expanded: true,
    color: '#00ff88',
  },
  {
    date: 'Jul 2023 — Jun 2024',
    title: 'AI-ML Intern — Mooving',
    desc: 'Developed real-time driver monitoring systems using OpenCV and PyTorch. Worked on face detection/recognition pipelines, model training with VGG16 pretrained models, and deployment of computer vision solutions.',
    expanded: true,
    color: '#8b5cf6',
  },
  {
    date: '2022 — Present',
    title: 'B.Tech — Computer Science | Atria University, Bengaluru',
    desc: 'Focus areas: Artificial Intelligence, Machine Learning, Computer Vision, Deep Learning, Full-Stack Development. Built 29+ public repositories across Python, TypeScript, Dart, and Go.',
    expanded: true,
    color: '#06b6d4',
  },
]

const techLogos1 = ['Python', 'PyTorch', 'OpenCV', 'TensorFlow']
const techLogos2 = ['FastAPI', 'React', 'Docker', 'Flutter']

function ExperienceOrb({ color }: { color: string }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.5
      ref.current.rotation.y += delta * 0.3
    }
  })
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.6, 1]} />
        <meshStandardMaterial color={color} wireframe transparent opacity={0.6} />
      </mesh>
    </Float>
  )
}

function ExperienceCard3D({ color }: { color: string }) {
  const dataNodes = useMemo(() => {
    const nodes: [number, number, number][] = []
    for (let i = 0; i < 12; i++) {
      nodes.push([
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 2 - 0.5,
      ])
    }
    return nodes
  }, [])

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75 }}
      style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color={color} />
      {dataNodes.map((n, i) => (
        <mesh key={i} position={n}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshStandardMaterial color={color} transparent opacity={0.5} />
        </mesh>
      ))}
      <ExperienceOrb color={color} />
    </Canvas>
  )
}

export default function Experience() {
  const [expanded, setExpanded] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState<'experience' | 'education'>('experience')

  return (
    <>
      <Helmet>
        <title>Experience | Sarath Babu P</title>
        <meta name="description" content="Work experience and education history of Sarath Babu P." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-8 pt-24 pb-20 relative z-10">
        <ProfileCard />
        <div className="flex-1 min-w-0">
          <motion.h2
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold mb-2"
          >
            Experience & <span className="gradient-text">Education</span>
          </motion.h2>
          <p className="text-dark-400 mb-6">My professional and academic journey.</p>

          {/* Tabs */}
          <div className="flex gap-2 mb-8">
            {(['experience', 'education'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border capitalize ${
                  activeTab === tab
                    ? 'bg-accent/20 border-accent text-accent'
                    : 'bg-white/5 border-dark-700 text-dark-400 hover:border-accent/40'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {(activeTab === 'experience' ? timeline.slice(0, 2) : [timeline[2]]).map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={{ y: -2 }}
                  className="glass-alt rounded-xl overflow-hidden relative"
                >
                  {/* 3D background per card */}
                  <div className="h-24 overflow-hidden rounded-t-xl opacity-40">
                    <ExperienceCard3D color={item.color} />
                  </div>
                  <div className="p-5 cursor-pointer" onClick={() => setExpanded(expanded === i ? null : i)}>
                    <span className="inline-block text-xs px-3 py-1 bg-accent/10 text-accent rounded-full mb-2">
                      {item.date}
                    </span>
                    <div className="flex justify-between items-center">
                      <h4 className="text-lg font-semibold text-dark-50">{item.title}</h4>
                      <span className="text-accent text-lg">{expanded === i ? '−' : '+'}</span>
                    </div>
                    <AnimatePresence>
                      {(expanded === i) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="text-dark-400 text-sm mt-3 leading-relaxed">{item.desc}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Tech stack */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-12"
          >
            <h4 className="font-bold text-dark-50 text-lg mb-4">Technologies I work with</h4>
            <div className="mb-3">
              <span className="text-xs text-dark-500 uppercase tracking-wider">Primary stack</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {techLogos1.map(t => (
                  <span key={t} className="px-3 py-1.5 text-sm rounded-full bg-dark-900/80 border border-dark-700 text-dark-300 hover:border-accent hover:text-accent transition-all cursor-default">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <span className="text-xs text-dark-500 uppercase tracking-wider">Secondary stack</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {techLogos2.map(t => (
                  <span key={t} className="px-3 py-1.5 text-sm rounded-full bg-dark-900/80 border border-dark-700 text-dark-300 hover:border-accent hover:text-accent transition-all cursor-default">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  )
}
