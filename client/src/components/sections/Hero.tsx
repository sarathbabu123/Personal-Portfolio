import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="pt-36 pb-16 px-4 text-center relative z-10">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-green-900/40 border border-green-500/30 rounded-full px-4 py-2 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-green-400 text-sm">Available for new opportunities</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold max-w-4xl mx-auto leading-tight mb-6 tracking-tight"
        >
          Engineering the{' '}
          <span className="gradient-text">Future</span>
          {' '}of AI.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg sm:text-xl text-dark-300 max-w-2xl mx-auto mb-6"
        >
          B.Tech @ Atria University | Specialist in AI-ML, Computer Vision, and Full-Stack development
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-8 p-0.5 rounded-2xl inline-block bg-gradient-to-r from-accent to-accent-purple opacity-20"
        >
          <span className="text-xs text-dark-400 px-6 py-3 font-mono bg-dark-950 rounded-2xl">
            Type /projects in the floating terminal to explore →
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}
