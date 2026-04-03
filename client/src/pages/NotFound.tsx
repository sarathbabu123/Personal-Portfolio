import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center glass-alt rounded-2xl p-10 max-w-md"
      >
        <h1 className="text-6xl font-extrabold gradient-text mb-4">404</h1>
        <p className="text-dark-400 text-lg mb-8">This page doesn&apos;t exist — yet.</p>
        <Link
          to="/"
          className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-accent to-accent-purple text-white font-semibold hover:opacity-90 transition-all inline-block cursor-pointer"
        >
          Back to Home
        </Link>
      </motion.div>
    </div>
  )
}
