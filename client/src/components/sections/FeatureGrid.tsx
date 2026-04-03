import { motion } from 'framer-motion'
import { FaBrain, FaMobileAlt, FaServer } from 'react-icons/fa'

const features = [
  { icon: <FaBrain />, title: 'AI & ML', desc: 'Building neural networks and computer vision models.' },
  { icon: <FaMobileAlt />, title: 'Flutter Dev', desc: 'Crafting seamless mobile experiences with Dart.' },
  { icon: <FaServer />, title: 'Backend', desc: 'Robust server-side logic using Python (FastAPI/Django).' },
]

export default function FeatureGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 my-10">
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 * i + 0.4 }}
          whileHover={{ scale: 1.02, y: -4 }}
          className="glass-alt rounded-xl p-5 cursor-default transition-all"
        >
          <div className="text-accent text-2xl mb-3">{f.icon}</div>
          <h4 className="font-bold text-dark-50">{f.title}</h4>
          <p className="text-dark-400 text-sm mt-1">{f.desc}</p>
        </motion.div>
      ))}
    </div>
  )
}
