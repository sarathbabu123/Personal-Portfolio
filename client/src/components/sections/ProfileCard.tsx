import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaLinkedin, FaGithub, FaEnvelope, FaMapMarkerAlt, FaUniversity, FaBuilding, FaHeart } from 'react-icons/fa'
import { useTerminalStore } from '../../store/terminalStore'

interface GitHubStats {
  followers: number
  following: number
  public_repos: number
  avatar_url: string
  name: string
  blog: string
  company: string
  location: string
}

export default function ProfileCard() {
  const { addEntry } = useTerminalStore()
  const [stats, setStats] = useState<GitHubStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    const cached = localStorage.getItem('gh-stats')
    if (cached) {
      setStats(JSON.parse(cached))
      setLoading(false)
    }

    fetch('https://api.github.com/users/sarathbabu123')
      .then(r => r.json())
      .then(data => {
        const s: GitHubStats = {
          followers: data.followers,
          following: data.following,
          public_repos: data.public_repos,
          avatar_url: data.avatar_url || 'https://avatars.githubusercontent.com/u/120501062?v=4',
          name: data.name || 'Sarath Babu P',
          blog: data.blog || '',
          company: data.company || '',
          location: data.location || 'Kerala ↔ Bengaluru',
        }
        setStats(s)
        localStorage.setItem('gh-stats', JSON.stringify(s))
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [])

  const openLink = (url: string, label: string) => {
    window.open(url, '_blank')
    addEntry({ input: `open ${label}`, output: `Opening ${label}...`, type: 'success' })
  }

  return (
    <motion.aside
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="glass rounded-2xl p-6 w-80 shrink-0 self-start sticky top-24"
    >
      <div className="flex flex-col items-center text-center">
        {/* Avatar with live pulse */}
        <div className="relative mb-4">
          <motion.img
            src={stats?.avatar_url || `https://avatars.githubusercontent.com/u/120501062?v=4`}
            alt="Sarath Babu P"
            className="w-20 h-20 rounded-full border-4 border-dark-700"
            {...(!loading && { animate: { scale: [1, 1.02, 1] } })}
            transition={{ repeat: Infinity, duration: 3 }}
          />
          {!loading && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-dark-950 animate-pulse" />
          )}
        </div>

        {/* Name */}
        <h2 className="text-xl font-bold">{loading ? 'Loading...' : (stats?.name || 'Sarath Babu P')}</h2>
        <p className="text-accent text-sm font-medium">@sarathbabu123</p>

        {/* Bio */}
        <p className="text-dark-400 text-sm text-center my-4">
          {stats ? `${stats.company} | ${stats.location}` : 'AI-ML Engineer & Full-Stack Developer'}
        </p>

        {/* Stats */}
        <div className="flex justify-between border-y border-dark-700 py-3 w-full">
          {[
            { value: loading ? '...' : String(stats?.public_repos ?? 29), label: 'Repos' },
            { value: loading ? '...' : String(stats?.followers ?? 1), label: 'Followers' },
            { value: loading ? '...' : String(stats?.following ?? 1), label: 'Following' },
          ].map(s => (
            <div key={s.label} className="text-center">
              <div className="text-lg font-bold">{s.value}</div>
              <div className="text-xs text-dark-500 uppercase">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Details */}
        <ul className="mt-4 space-y-3 text-sm text-dark-400 w-full">
          <li className="flex items-center gap-2">
            <FaMapMarkerAlt className="text-dark-500 w-4" />
            {stats?.location || 'Kerala ↔ Bengaluru'}
          </li>
          <li className="flex items-center gap-2">
            <FaUniversity className="text-dark-500 w-4" />
            {stats?.company || 'Atria University'}
          </li>
          {stats?.blog && (
            <li className="flex items-center gap-2">
              <FaHeart className="text-dark-500 w-4" />
              <a
                href={stats.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:underline truncate"
              >
                Portfolio
              </a>
            </li>
          )}
        </ul>

        {/* Social links */}
        <div className="flex gap-3 mt-5">
          {[
            { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/sarath-babu-p/', label: 'LinkedIn' },
            { icon: <FaGithub />, href: 'https://github.com/sarathbabu123', label: 'GitHub' },
            { icon: <FaEnvelope />, href: 'mailto:sarathbabuparakkadavu@gmail.com', label: 'Email' },
          ].map(link => (
            <motion.a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, y: -3 }}
              onClick={() => openLink(link.href, link.label)}
              className="w-10 h-10 bg-white/5 border border-dark-700 rounded-lg flex items-center justify-center text-dark-300 hover:bg-accent hover:text-white transition-all cursor-pointer"
            >
              {link.icon}
            </motion.a>
          ))}
          {/* Pin terminal toggle */}
          <motion.button
            whileHover={{ scale: 1.15, y: -3 }}
            onClick={() => setPinned(!pinned)}
            className={`w-10 h-10 border rounded-lg flex items-center justify-center text-lg transition-all cursor-pointer ${
              pinned ? 'bg-accent/20 border-accent text-accent' : 'bg-white/5 border-dark-700 text-dark-300 hover:border-accent/40'
            }`}
            title={pinned ? 'Unpin terminal' : 'Pin terminal'}
          >
            {pinned ? '📌' : '📍'}
          </motion.button>
        </div>

        <AnimatePresence>
          {pinned && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="text-xs text-accent mt-3 font-mono"
            >
              Terminal is pinned — it won't close
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  )
}
