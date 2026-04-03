import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import Hero from './Hero'
import ProfileCard from '../components/sections/ProfileCard'
import FeatureGrid from '../components/sections/FeatureGrid'
import RepoShowcase from '../components/sections/RepoShowcase'

export default function Overview() {
  return (
    <>
      <Helmet>
        <title>Sarath Babu P | AI-ML Engineer & Full-Stack Developer</title>
        <meta name="description" content="AI-ML, Computer Vision, and Full-Stack developer at Atria University." />
      </Helmet>

      <Hero />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-8 pt-16 pb-20 relative z-10"
      >
        <ProfileCard />
        <div className="flex-1 min-w-0">
          <motion.h3
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="text-2xl font-bold mb-4"
          >
            Hi there, I&apos;m Sarath <span className="inline-block animate-wave origin-[70%_70%]">👋</span>
          </motion.h3>
          <p className="text-dark-400 leading-relaxed">
            I&apos;m a computer science engineer dedicated to the intersection of <strong className="text-dark-50">Artificial Intelligence</strong> and <strong className="text-dark-50">Real-world Problem Solving</strong>.
            I build AI-driven applications and full-stack web solutions from concept to production.
          </p>
          <FeatureGrid />
          <RepoShowcase />
        </div>
      </motion.div>
    </>
  )
}
