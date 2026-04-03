import { motion } from 'framer-motion'
import { FaFolderOpen } from 'react-icons/fa'
import { Link } from 'react-router-dom'

export default function RepoShowcase() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.7 }}
    >
      <h4 className="text-dark-50 font-bold text-lg mb-4">Featured Repositories</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { name: 'Project-Solar', desc: 'Sustainable energy monitoring systems.', lang: 'python' },
          { name: 'Gait-Rec', desc: 'Biometric gait recognition via Flutter.', lang: 'dart' },
        ].map((repo) => (
          <Link to="/projects" key={repo.name}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="glass-alt rounded-xl p-4 cursor-pointer group"
            >
              <div className="flex items-center gap-3 mb-2">
                <FaFolderOpen className="text-accent group-hover:text-accent-purple transition-colors" />
                <h5 className="font-semibold text-dark-50">{repo.name}</h5>
              </div>
              <p className="text-dark-400 text-sm">{repo.desc}</p>
            </motion.div>
          </Link>
        ))}
      </div>
    </motion.div>
  )
}
