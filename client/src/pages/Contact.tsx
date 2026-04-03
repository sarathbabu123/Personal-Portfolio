import { useState, FormEvent, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import toast from 'react-hot-toast'
import ProfileCard from '../components/sections/ProfileCard'
import { useTerminalStore } from '../store/terminalStore'
import { FaPaperPlane, FaGithub, FaLinkedin, FaEnvelope, FaCheckCircle, FaSpinner } from 'react-icons/fa'

function Envelope3D() {
  const envRef = useRef<THREE.Group>(null)
  useFrame((_, delta) => {
    if (envRef.current) {
      envRef.current.rotation.y += delta * 0.5
      envRef.current.rotation.x = Math.sin(delta * 2) * 0.1
    }
  })
  return (
    <Canvas camera={{ position: [0, 0, 3], fov: 75 }} style={{ height: '120px' }}>
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 3, 3]} intensity={0.8} color="#00ff88" />
      <pointLight position={[-3, -2, 2]} intensity={0.4} color="#8b5cf6" />
      <Float speed={2} rotationIntensity={0.8} floatIntensity={1}>
        <group ref={envRef}>
          <mesh>
            <boxGeometry args={[0.8, 0.5, 0.3]} />
            <meshStandardMaterial color="#00ff88" wireframe transparent opacity={0.6} />
          </mesh>
          <mesh position={[0, 0, 0.16]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.4, 0.2, 2]} />
            <meshStandardMaterial color="#8b5cf6" transparent opacity={0.4} />
          </mesh>
          {[...Array(8)].map((_, i) => {
            const angle = (i / 8) * Math.PI * 2
            return (
              <mesh key={i} position={[
                Math.cos(angle) * 0.8,
                Math.sin(angle) * 0.5,
                Math.sin(angle) * 0.3,
              ]}>
                <sphereGeometry args={[0.03, 8, 8]} />
                <meshStandardMaterial color="#00ff88" emissive="#00ff88" emissiveIntensity={0.5} />
              </mesh>
            )
          })}
        </group>
      </Float>
    </Canvas>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const { addEntry } = useTerminalStore()

  const validate = () => {
    if (!form.name.trim()) return 'Name is required.'
    if (!/^[^@]+@[^.]+\..+$/.test(form.email)) return 'Please enter a valid email address.'
    if (!form.message.trim()) return 'Message cannot be empty.'
    if (form.message.length < 10) return 'Message must be at least 10 characters.'
    return null
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const error = validate()
    if (error) { toast.error(error); return }

    setSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to send message.')
      setSubmitted(true)
      toast.success('Message sent successfully!')
      addEntry({ input: `mail send to ${form.name}`, output: `Message sent to ${form.email} — will reply from sarathbabuparakkadavu@gmail.com`, type: 'success' })
      setForm({ name: '', email: '', message: '' })
    } catch (err: any) {
      toast.error(err.message || 'Something went wrong.')
      addEntry({ input: `mail ${form.name}`, output: `Failed: ${err.message}`, type: 'error' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <Helmet>
        <title>Contact | Sarath Babu P</title>
        <meta name="description" content="Get in touch with Sarath Babu P." />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-8 pt-24 pb-20 relative z-10">
        <ProfileCard />
        <div className="flex-1 min-w-0">
          {/* 3D Envelope header */}
          <Envelope3D />

          <motion.h2
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-3xl font-bold mb-2"
          >
            Let&apos;s <span className="gradient-text">Connect</span>
          </motion.h2>
          <p className="text-dark-400 mb-8">
            Have a question, collaboration idea, or just want to say hi?
          </p>

          {/* Quick contact links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {[
              { icon: <FaEnvelope />, label: 'Email', value: 'sarathbabuparakkadavu@gmail.com', href: 'mailto:sarathbabuparakkadavu@gmail.com' },
              { icon: <FaGithub />, label: 'GitHub', value: '@sarathbabu123', href: 'https://github.com/sarathbabu123' },
              { icon: <FaLinkedin />, label: 'LinkedIn', value: 'sarath-babu-p', href: 'https://www.linkedin.com/in/sarath-babu-p/' },
            ].map(link => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.label === 'Email' ? undefined : '_blank'}
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.02 }}
                className="glass-alt rounded-xl p-5 flex flex-col items-center gap-2 text-center cursor-pointer group hover:border-accent/40 transition-all"
              >
                <span className="text-xl text-dark-400 group-hover:text-accent transition-colors">{link.icon}</span>
                <span className="text-xs text-dark-500">{link.label}</span>
                <span className="text-sm text-dark-300 group-hover:text-accent transition-colors">{link.value}</span>
              </motion.a>
            ))}
          </div>

          {submitted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-alt rounded-xl p-5 flex items-center gap-3 mb-6 border-2 border-green-500/20"
            >
              <FaCheckCircle className="text-green-400 text-xl" />
              <div>
                <h4 className="font-bold text-dark-50">Message sent!</h4>
                <p className="text-dark-400 text-sm">I&apos;ll get back to you as soon as possible.</p>
              </div>
              <button onClick={() => setSubmitted(false)} className="ml-auto text-dark-500 hover:text-dark-300">
                ×
              </button>
            </motion.div>
          )}

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="glass-alt rounded-2xl p-8 space-y-5"
            noValidate
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-dark-300 mb-2">Name</label>
              <input
                id="name"
                type="text"
                value={form.name}
                onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Your name"
                className="w-full bg-dark-950 border border-dark-700 rounded-lg px-4 py-2.5 outline-none text-dark-50 placeholder:text-dark-600 focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-dark-300 mb-2">Email</label>
              <input
                id="email"
                type="email"
                value={form.email}
                onChange={e => setForm(prev => ({ ...prev, email: e.target.value }))}
                placeholder="you@example.com"
                className="w-full bg-dark-950 border border-dark-700 rounded-lg px-4 py-2.5 outline-none text-dark-50 placeholder:text-dark-600 focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-dark-300 mb-2">Message</label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                placeholder="Tell me about your project or idea..."
                className="w-full bg-dark-950 border border-dark-700 rounded-lg px-4 py-2.5 outline-none text-dark-50 placeholder:text-dark-600 focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-accent to-accent-purple text-white rounded-lg font-semibold hover:opacity-90 hover:shadow-[0_0_20px_rgba(88,166,255,0.3)] transition-all disabled:opacity-50 cursor-pointer"
            >
              {submitting ? <FaSpinner className="animate-spin" /> : <FaPaperPlane />}
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </motion.form>
        </div>
      </div>
    </>
  )
}
