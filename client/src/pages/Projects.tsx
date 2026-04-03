import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import ProfileCard from '../components/sections/ProfileCard'
import { FaGithub, FaStar, FaCodeBranch, FaExternalLinkAlt } from 'react-icons/fa'
import { FiCode } from 'react-icons/fi'
import { MdFolder } from 'react-icons/md'
import InteractiveProjects from '../components/sections/InteractiveProjects'

export interface RepoData {
  name: string
  description: string
  language: string
  stars: number
  forks: number
  html_url: string
  isFork: boolean
}

const githubRepos: RepoData[] = [
  { name: 'Pet-Nurure-App', description: 'App to take care of pets.', language: 'TypeScript', stars: 0, forks: 0, html_url: 'https://github.com/sarathbabu123/Pet-Nurure-App', isFork: false },
  { name: 'MLPipeline', description: 'End-to-end ML pipeline with data versioning, YAML automation, logging.', language: 'Python', stars: 0, forks: 0, html_url: 'https://github.com/sarathbabu123/MLPipeline-Verisonining-ExpeimentTracking-EndToEnd', isFork: false },
  { name: 'DataVersioning-DVC', description: 'Data versioning with DVC.', language: 'Python', stars: 0, forks: 0, html_url: 'https://github.com/sarathbabu123/DataVersioning-DVC-TRIAL', isFork: false },
  { name: 'SnakeGame-Bot', description: 'Automates the Snake Game using Python.', language: 'Python', stars: 0, forks: 0, html_url: 'https://github.com/sarathbabu123/SnakeGameBot', isFork: false },
  { name: 'Face-Embedding-API', description: 'API for generating face embeddings. Deployed on Render.', language: 'Python', stars: 0, forks: 0, html_url: 'https://github.com/sarathbabu123/face-embedding-api', isFork: false },
  { name: 'Face-Recognition', description: 'Face recognition using VGG16 pretrained model and KNN.', language: 'Python', stars: 0, forks: 0, html_url: 'https://github.com/sarathbabu123/face-recognition', isFork: false },
  { name: 'Heart-Part-Detection', description: 'Real-time heart part detection using Mediapipe & OpenCV.', language: 'Python', stars: 0, forks: 0, html_url: 'https://github.com/sarathbabu123/computervision_heartpart_label', isFork: false },
  { name: 'Audio-Caption-System', description: 'Audio caption generation using CNN-LSTM and Transformers.', language: 'Jupyter Notebook', stars: 0, forks: 0, html_url: 'https://github.com/sarathbabu123/Audio-Caption-Generation-System-for-Visually-Impaired-People', isFork: false },
  { name: 'Fresh-vs-Rotten-Apple', description: 'Fresh & Rotten apple classification using CNN.', language: 'Jupyter Notebook', stars: 0, forks: 0, html_url: 'https://github.com/sarathbabu123/CNN-for-Fresh-and-Rotten-Apple-Image-Classification', isFork: false },
  { name: 'Cataract-Eye-Classification', description: 'Cataract eye classification using YOLO and CNN.', language: 'Jupyter Notebook', stars: 0, forks: 0, html_url: 'https://github.com/sarathbabu123/CataractEyeClassificationUsingYOLOandCNN', isFork: false },
  { name: 'Flight-Delay-Prediction', description: 'Web application for predicting flight delays.', language: 'HTML', stars: 0, forks: 0, html_url: 'https://github.com/sarathbabu123/flight-delay-prediction', isFork: false },
  { name: 'LeetCode', description: 'Collection of LeetCode problem solutions.', language: 'Python', stars: 0, forks: 0, html_url: 'https://github.com/sarathbabu123/LeetCode', isFork: false },
].sort((a, b) => b.stars - a.stars)

const langColors: Record<string, string> = {
  Python: 'bg-yellow-500',
  TypeScript: 'bg-blue-400',
  JavaScript: 'bg-yellow-300',
  HTML: 'bg-orange-500',
  'Jupyter Notebook': 'bg-orange-400',
  Dart: 'bg-cyan-400',
  Go: 'bg-cyan-600',
}

const langColorHex: Record<string, string> = {
  Python: '#3572A5',
  TypeScript: '#3178c6',
  JavaScript: '#f7df1e',
  HTML: '#e34c26',
  'Jupyter Notebook': '#DA5B0B',
  Dart: '#00B4AB',
  Go: '#00ADD8',
}

function TechOrb({ color }: { color: string }) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 2
      ref.current.rotation.z += delta * 1.5
    }
  })
  return (
    <Float speed={3} rotationIntensity={2} floatIntensity={1}>
      <mesh ref={ref}>
        <torusGeometry args={[0.4, 0.06, 8, 20]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} transparent opacity={0.7} />
      </mesh>
    </Float>
  )
}

function ProjectCard3D({ lang }: { lang: string }) {
  const color = langColorHex[lang] || '#888'
  return (
    <Canvas
      camera={{ position: [0, 0, 3], fov: 75 }}
      style={{ height: '60px', position: 'absolute', bottom: 0, right: 0, pointerEvents: 'none' }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 3, 3]} intensity={0.5} color={color} />
      <TechOrb color={color} />
    </Canvas>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [expanded, setExpanded] = useState<number | null>(null)
  const [view, setView] = useState<'list' | 'interactive'>('list')

  const allLangs = useMemo(() => {
    const langs = new Set(githubRepos.map(r => r.language))
    return ['All', ...Array.from(langs).filter(Boolean).sort()] as string[]
  }, [])

  const filtered = activeFilter === 'All' ? githubRepos : githubRepos.filter(r => r.language === activeFilter)

  return (
    <>
      <Helmet>
        <title>Projects | Sarath Babu P</title>
        <meta name="description" content="View real projects by Sarath Babu P." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-8 pt-24 pb-20 relative z-10">
        <ProfileCard />
        <div className="flex-1 min-w-0">
          <motion.h2
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold mb-2"
          >
            <span className="gradient-text">Projects</span>
          </motion.h2>
          <p className="text-dark-400 mb-6">
            {githubRepos.length} open-source repositories on GitHub. Real projects, real code.
            <a href="https://github.com/sarathbabu123?tab=repositories" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline ml-1">
              View all on GitHub <FaExternalLinkAlt className="text-[10px] inline" />
            </a>
          </p>

          {/* View toggle */}
          <div className="flex gap-2 mb-4">
            <button onClick={() => { setView('list'); setExpanded(null) }} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all border flex items-center gap-1.5 ${view === 'list' ? 'bg-accent/20 border-accent text-accent' : 'bg-white/5 border-dark-700 text-dark-400'}`}>
              <MdFolder /> List View
            </button>
            <button onClick={() => setView('interactive')} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all border flex items-center gap-1.5 ${view === 'interactive' ? 'bg-accent/20 border-accent text-accent' : 'bg-white/5 border-dark-700 text-dark-400'}`}>
              <FiCode /> Interactive View
            </button>
          </div>

          {view === 'interactive' && <InteractiveProjects />}

          {view === 'list' && (
            <>
              {/* Language filter */}
              <div className="flex flex-wrap gap-2 mb-6">
                {allLangs.map(lang => (
                  <button key={lang} onClick={() => { setActiveFilter(lang); setExpanded(null) }}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border flex items-center gap-1.5 ${
                      activeFilter === lang ? 'bg-accent/20 border-accent text-accent' : 'bg-white/5 border-dark-700 text-dark-400 hover:border-accent hover:text-dark-50'
                    }`}>
                    {lang === 'All' ? null : (
                      <span className={`w-2 h-2 rounded-full ${langColors[lang] || 'bg-dark-500'}`} />
                    )}
                    {lang}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div key={activeFilter} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-4">
                  {filtered.map((repo, i) => (
                    <motion.div
                      key={repo.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.06 }}
                      whileHover={{ y: -2, scale: 1.005 }}
                      className="glass-alt rounded-xl overflow-hidden relative"
                      onClick={() => setExpanded(expanded === i ? null : i)}
                    >
                      {/* 3D tech orb per card */}
                      <div className="absolute top-0 right-0 w-20 h-full overflow-hidden opacity-30">
                        <ProjectCard3D lang={repo.language} />
                      </div>
                      <div className="p-5 cursor-pointer">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-3">
                            <div className="text-accent text-xl"><FaGithub /></div>
                            <div>
                              <h4 className="font-bold text-dark-50 flex items-center gap-2">
                                {repo.name}
                                {repo.isFork && <span className="text-xs text-dark-500 px-2 py-0.5 bg-dark-900 rounded-full">fork</span>}
                              </h4>
                              <div className="flex items-center gap-3 mt-1 text-xs text-dark-500">
                                {repo.language && (
                                  <span className="flex items-center gap-1"><span className={`w-2.5 h-2.5 rounded-full ${langColors[repo.language] || 'bg-dark-500'}`} />{repo.language}</span>
                                )}
                                <span className="flex items-center gap-1"><FaStar className="text-yellow-500 text-[10px]" /> {repo.stars}</span>
                                <span className="flex items-center gap-1"><FaCodeBranch className="text-dark-500 text-[10px]" /> {repo.forks}</span>
                              </div>
                            </div>
                          </div>
                          <span className="text-dark-500 text-sm">{expanded === i ? '−' : '+'}</span>
                        </div>
                        <p className="text-dark-400 text-sm mt-2">{repo.description}</p>
                      </div>

                      <AnimatePresence>
                        {expanded === i && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="border-t border-dark-700">
                            <div className="p-5 flex justify-between items-center">
                              <div className="flex items-center gap-2 text-dark-400 text-sm"><FiCode /> Click to view source on GitHub</div>
                              <a href={repo.html_url} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="flex items-center gap-2 text-xs text-accent hover:underline">
                                View Source <FaExternalLinkAlt className="text-[10px]" />
                              </a>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>

              {filtered.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-dark-500 text-lg">No projects match this language filter.</p>
                  <button onClick={() => { setActiveFilter('All'); setExpanded(null) }} className="text-accent mt-2 hover:underline">Clear filter</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </>
  )
}
