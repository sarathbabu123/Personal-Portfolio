import { useRef, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTerminalStore } from '../../store/terminalStore'

const repos = [
  { name: 'Pet-Nurure-App', desc: 'Pet care management app', lang: 'TypeScript' },
  { name: 'MLPipeline', desc: 'End-to-end ML pipeline with data versioning & logging', lang: 'Python' },
  { name: 'DataVersioning-DVC', desc: 'Data versioning with DVC', lang: 'Python' },
  { name: 'SnakeGame-Bot', desc: 'Auto-playing snake game bot', lang: 'Python' },
  { name: 'Face-Embedding-API', desc: 'Face embedding API deployed on Render', lang: 'Python' },
  { name: 'Face-Recognition', desc: 'VGG16 + KNN face recognition system', lang: 'Python' },
  { name: 'Heart-Part-Detection', desc: 'Real-time heart part detection with Mediapipe & OpenCV', lang: 'Python' },
  { name: 'Audio-Caption-System', desc: 'Audio captions for visually impaired (CNN-LSTM + Transformer)', lang: 'Jupyter' },
  { name: 'Fresh-vs-Rotten-Apple', desc: 'Apple quality assessment via CNN', lang: 'Jupyter' },
  { name: 'Cataract-Eye', desc: 'Eye disease classification using YOLO & CNN', lang: 'Jupyter' },
  { name: 'Flight-Delay', desc: 'Flight delay prediction web app', lang: 'HTML' },
  { name: 'LeetCode', desc: 'LeetCode solutions in Python', lang: 'Python' },
]

export default function InteractiveProjects() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
  const { addEntry } = useTerminalStore()

  const langMap: Record<string, string> = {
    Python: '#3572A5',
    TypeScript: '#3178c6',
    HTML: '#e34c26',
    Jupyter: '#DA5B0B',
    Dart: '#00B4AB',
  }

  const openLink = (name: string) => {
    const realMap: Record<string, string> = {
      'Pet-Nurure-App': 'https://github.com/sarathbabu123/Pet-Nurure-App',
      'MLPipeline': 'https://github.com/sarathbabu123/MLPipeline-Verisonining-ExpeimentTracking-EndToEnd',
      'DataVersioning-DVC': 'https://github.com/sarathbabu123/DataVersioning-DVC-TRIAL',
      'SnakeGame-Bot': 'https://github.com/sarathbabu123/SnakeGameBot',
      'Face-Embedding-API': 'https://github.com/sarathbabu123/face-embedding-api',
      'Face-Recognition': 'https://github.com/sarathbabu123/face-recognition',
      'Heart-Part-Detection': 'https://github.com/sarathbabu123/computervision_heartpart_label',
      'Audio-Caption-System': 'https://github.com/sarathbabu123/Audio-Caption-Generation-System-for-Visually-Impaired-People',
      'Fresh-vs-Rotten-Apple': 'https://github.com/sarathbabu123/CNN-for-Fresh-and-Rotten-Apple-Image-Classification',
      'Cataract-Eye': 'https://github.com/sarathbabu123/CataractEyeClassificationUsingYOLOandCNN',
      'Flight-Delay': 'https://github.com/sarathbabu123/flight-delay-prediction',
      'LeetCode': 'https://github.com/sarathbabu123/LeetCode',
    }
    window.open(realMap[name] || `https://github.com/sarathbabu123/${name}`, '_blank')
    addEntry({ input: `github open ${name}`, output: `Opening ${name} on GitHub...`, type: 'success' })
  }

  return (
    <div ref={containerRef} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-8">
      {repos.map((repo, i) => (
        <motion.button
          key={repo.name}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.04 }}
          whileHover={{ scale: 1.05, y: -3 }}
          onMouseEnter={() => setHoveredIdx(i)}
          onMouseLeave={() => setHoveredIdx(null)}
          onClick={() => openLink(repo.name)}
          className="glass-alt rounded-xl p-4 text-left relative overflow-hidden group cursor-pointer border border-dark-700 hover:border-accent/40 transition-all"
        >
          <AnimatePresence>
            {hoveredIdx === i && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-accent"
              />
            )}
          </AnimatePresence>
          <div className="w-3 h-3 rounded-full mb-2" style={{ backgroundColor: langMap[repo.lang] || '#888' }} />
          <h5 className="font-semibold text-dark-50 text-sm truncate">{repo.name}</h5>
          <p className="text-dark-500 text-[10px] mt-1 line-clamp-2">{repo.desc}</p>
        </motion.button>
      ))}
    </div>
  )
}
