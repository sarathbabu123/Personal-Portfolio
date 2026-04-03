import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts'
import * as THREE from 'three'
import ProfileCard from '../components/sections/ProfileCard'

const skillData = [
  { subject: 'Python', value: 95, fullMark: 100 },
  { subject: 'AI/ML', value: 90, fullMark: 100 },
  { subject: 'Computer Vision', value: 88, fullMark: 100 },
  { subject: 'Flutter/Dart', value: 75, fullMark: 100 },
  { subject: 'FastAPI/Backend', value: 85, fullMark: 100 },
  { subject: 'React/TypeScript', value: 72, fullMark: 100 },
  { subject: 'MLOps', value: 78, fullMark: 100 },
  { subject: 'Go', value: 60, fullMark: 100 },
]

const skillCategories = [
  { name: 'Languages', items: [{ name: 'Python', level: 95, desc: 'Primary language' }, { name: 'Dart', level: 75, desc: 'Flutter apps' }, { name: 'TypeScript', level: 70, desc: 'Full-stack' }, { name: 'Go', level: 55, desc: 'Learning' }] },
  { name: 'AI & ML', items: [{ name: 'TensorFlow', level: 88 }, { name: 'PyTorch', level: 85 }, { name: 'OpenCV', level: 90 }, { name: 'Transformers/HF', level: 80 }, { name: 'NLP', level: 75 }, { name: 'CNN/CNN-LSTM', level: 88 }] },
  { name: 'Backend & DevOps', items: [{ name: 'FastAPI', level: 85 }, { name: 'Django', level: 80 }, { name: 'Docker', level: 70 }, { name: 'MLOps (DVC, MLflow)', level: 75 }, { name: 'REST APIs', level: 88 }] },
  { name: 'Frontend & Mobile', items: [{ name: 'React', level: 68 }, { name: 'Tailwind CSS', level: 75 }, { name: 'Framer Motion', level: 65 }, { name: 'Flutter', level: 75 }, { name: 'Three.js/R3F', level: 60 }] },
]

const skillColors: Record<string, string> = {
  Python: '#3572A5',
  Dart: '#00B4AB',
  TypeScript: '#3178c6',
  Go: '#00ADD8',
  TensorFlow: '#FF6F00',
  PyTorch: '#EE4C2C',
  OpenCV: '#5C3EE0',
  'Transformers/HF': '#FFD21E',
  NLP: '#8b5cf6',
  'CNN/CNN-LSTM': '#f472b6',
  FastAPI: '#00ff88',
  Django: '#0C4B33',
  Docker: '#2496ED',
  'MLOps (DVC, MLflow)': '#06b6d4',
  'REST APIs': '#58a6ff',
  React: '#61DAFB',
  'Tailwind CSS': '#06B6D4',
  'Framer Motion': '#58a6ff',
  Flutter: '#02569B',
  'Three.js/R3F': '#00ff88',
}

function OrbitingSkills({ categories }: { categories: typeof skillCategories }) {
  const groupRef = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (groupRef.current) groupRef.current.rotation.y = state.clock.elapsedTime * 0.15
  })

  const allSkills = useMemo(() =>
    categories.flatMap(cat => cat.items.map(s => ({ ...s, color: skillColors[s.name] || '#888' }))),
    [categories]
  )

  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 75 }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={0.8} color="#00ff88" />
      <group ref={groupRef}>
        {allSkills.map((skill, i) => {
          const angle = (i / allSkills.length) * Math.PI * 2
          const radius = 2 + (skill.level / 100) * 1
          return (
            <Float key={skill.name} speed={1.5 + i * 0.2} rotationIntensity={0.5} floatIntensity={0.5}>
              <mesh position={[
                Math.cos(angle) * radius,
                Math.sin(angle) * radius * 0.6,
                (Math.random() - 0.5) * 0.5,
              ]}>
                <sphereGeometry args={[0.08 + (skill.level / 100) * 0.18, 16, 16]} />
                <meshStandardMaterial color={skill.color} emissive={skill.color} emissiveIntensity={0.4} transparent opacity={0.8} />
              </mesh>
            </Float>
          )
        })}
      </group>
      <mesh position={[0, 0, -1]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#00ff88" wireframe transparent opacity={0.15} />
      </mesh>
    </Canvas>
  )
}

export default function Skills() {
  const [view, setView] = useState<'radar' | 'grid' | 'bars' | '3d' | null>(null)

  const flatSkills = useMemo(() => skillCategories.flatMap(c => c.items), [])

  return (
    <>
      <Helmet><title>Skills | Sarath Babu P</title><meta name="description" content="Technical skills and expertise." /></Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-8 pt-24 pb-20 relative z-10">
        <ProfileCard />
        <div className="flex-1 min-w-0">
          <motion.h2 initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="text-3xl font-bold mb-2">
            Technical <span className="gradient-text">Arsenal</span>
          </motion.h2>
          <p className="text-dark-400 mb-6">Tools and technologies I use to build things.</p>

          {/* View toggles */}
          <div className="flex gap-2 mb-8">
            {(['radar', 'grid', 'bars', '3d'] as const).map(v => (
              <button key={v} onClick={() => setView(v)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border capitalize ${
                  view === v ? 'bg-accent/20 border-accent text-accent' : 'bg-white/5 border-dark-700 text-dark-400 hover:border-accent/40'
                }`}>{v}</button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {view === 'radar' && (
              <motion.div key="radar" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="glass-alt rounded-2xl p-6 h-[420px]">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={skillData}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#8b949e', fontSize: 12 }} />
                    <Radar name="Skills" dataKey="value" stroke="#58a6ff" strokeWidth={2} fill="#58a6ff" fillOpacity={0.2} />
                  </RadarChart>
                </ResponsiveContainer>
              </motion.div>
            )}

            {view === 'grid' && (
              <motion.div key="grid" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {skillCategories.map((cat, ci) => (
                  <motion.div key={cat.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: ci * 0.1 }} className="glass-alt rounded-xl p-5">
                    <h4 className="font-bold text-dark-50 mb-3">{cat.name}</h4>
                    <div className="flex flex-wrap gap-2">
                      {cat.items.map(item => (
                        <span key={item.name} className="px-3 py-1.5 text-sm rounded-full bg-dark-900/80 border border-dark-700 text-dark-300 hover:border-accent hover:text-accent transition-all cursor-default">
                          {item.name}
                          <span className="text-[10px] text-dark-500 ml-1">{('level' in item) ? (item as any).level + '%' : ''}</span>
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {view === 'bars' && (
              <motion.div key="bars" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">
                {skillCategories.map((cat, ci) => (
                  <motion.div key={cat.name} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ci * 0.1 }}>
                    <h4 className="font-bold text-dark-50 mb-3 text-sm">{cat.name}</h4>
                    <div className="space-y-3">
                      {cat.items.map(skill => (
                        <Bar key={skill.name} name={skill.name} level={'level' in skill ? (skill as any).level : 70} color={skillColors[skill.name] || '#58a6ff'} />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {view === '3d' && (
              <motion.div key="3d" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="glass-alt rounded-2xl overflow-hidden h-[450px]">
                <OrbitingSkills categories={skillCategories} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Languages used across repos */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-12 glass-alt rounded-xl p-5">
            <h4 className="font-bold text-dark-50 mb-3">Languages across my repos</h4>
            <div className="flex flex-wrap gap-3">
              {['Python', 'TypeScript', 'HTML', 'JavaScript', 'Dart', 'Go'].map(lang => {
                const colors: Record<string, string> = { Python: 'bg-yellow-500', TypeScript: 'bg-blue-400', HTML: 'bg-orange-500', JavaScript: 'bg-yellow-300', Dart: 'bg-cyan-400', Go: 'bg-cyan-600' }
                return (
                  <span key={lang} className="flex items-center gap-2 text-sm text-dark-300">
                    <span className={`w-3 h-3 rounded-full ${colors[lang] || 'bg-dark-500'}`} />
                    {lang}
                  </span>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  )
}

function Bar({ name, level, color }: { name: string; level: number; color: string }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div className="flex items-center gap-3" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <span className="text-sm text-dark-300 w-36 shrink-0">{name}</span>
      <div className="flex-1 h-3 bg-dark-900 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}88)`, width: `${level}%` }}
        />
      </div>
      <AnimatePresence>
        {hovered && (
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs text-dark-400 w-10 text-right">{level}%</motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}
