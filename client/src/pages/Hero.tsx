import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa'

export default function Hero() {
  const socials = [
    { icon: <FaGithub />, href: 'https://github.com/sarathbabu123', label: 'GitHub' },
    { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/sarath-babu-p/', label: 'LinkedIn' },
    { icon: <FaEnvelope />, href: 'mailto:sarathbabuparakkadavu@gmail.com', label: 'Email' },
  ]

  return (
    <section className="w-full min-h-screen flex items-center justify-center relative">


      {/* Overlay content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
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
          className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 tracking-tight"
        >
          Hi, I&apos;m <span className="gradient-text">Sarath Babu P</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg sm:text-xl text-dark-300 mb-3"
        >
          AI-ML Engineer &amp; Full-Stack Developer
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-md text-dark-400 mb-8"
        >
          B.Tech @ Atria University | Specializing in AI, Computer Vision &amp; Web Development
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -4 }}
              className="w-12 h-12 glass rounded-xl flex items-center justify-center text-xl text-dark-300 hover:text-accent hover:border-accent/30 transition-all cursor-pointer"
            >
              {s.icon}
            </motion.a>
          ))}
          <motion.a
            href="https://sarathbabuportfolio.web.app/"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.15, y: -4 }}
            className="w-12 h-12 glass rounded-xl flex items-center justify-center text-lg text-dark-300 hover:text-accent hover:border-accent/30 transition-all cursor-pointer"
            title="Portfolio"
          >
            <FaDownload />
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-xs text-dark-500 font-mono"
        >
          Open the terminal (bottom-right) and type <span className="text-accent">/projects</span>, <span className="text-accent">/skills</span>, or <span className="text-accent">/help</span> to explore
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 rounded-full border-2 border-dark-400 flex items-start justify-center p-1"
        >
          <motion.div className="w-1 h-2 rounded-full bg-accent" />
        </motion.div>
      </motion.div>
    </section>
  )
}
