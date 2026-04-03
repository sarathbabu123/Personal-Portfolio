import { useState, useRef, useEffect, useCallback, memo } from 'react'
import { motion, useDragControls, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useTerminalStore, CommandEntry } from '../../store/terminalStore'

const HELP_TEXT = `Available commands:
  / or /home      — Overview
  /experience     — Experience
  /projects       — Projects
  /skills         — Skills
  /contact        — Contact
  /help           — Show this help
  /github         — Open GitHub profile
  /linkedin       — Open LinkedIn profile
  /clear          — Clear terminal history
  /matrix         — What's the matrix?
  /stats          — Show GitHub stats
  /about          — Quick bio

Navigation: ↑↓ for history, Tab for autocomplete`

const NAV_COMMANDS: Record<string, string> = {
  '/': '/',
  '/home': '/',
  '/experience': '/experience',
  '/projects': '/projects',
  '/skills': '/skills',
  '/contact': '/contact',
}

const SPECIAL_COMMANDS: Record<string, { action?: () => void; output: string; type: CommandEntry['type'] }> = {
  '/github': {
    action: () => window.open('https://github.com/sarathbabu123', '_blank'),
    output: 'Opening GitHub profile...',
    type: 'success',
  },
  '/linkedin': {
    action: () => window.open('https://www.linkedin.com/in/sarath-babu-p/', '_blank'),
    output: 'Opening LinkedIn profile...',
    type: 'success',
  },
  '/help': { output: HELP_TEXT, type: 'info' },
  '/matrix': {
    output: 'The matrix is everywhere. It is all around us. Even now, in this very room. 💊',
    type: 'success',
  },
  '/stats': {
    output: 'GitHub Stats: 29 public repos · 1 follower · 1 following\nTop langs: Python, TypeScript, JavaScript, HTML\nCreated: Dec 2022\nPortfolio: sarathbabuportfolio.web.app',
    type: 'info',
  },
  '/about': {
    output: 'Sarath Babu P | Computer Science @ Atria University\nFocus: AI-ML, Computer Vision, Full-Stack\nLocation: Kerala ↔ Bengaluru\nEmail: sarathbabuparakkadavu@gmail.com',
    type: 'info',
  },
}

const Terminal = memo(function Terminal() {
  const { visible, minimized, history, setVisible, toggleMinimized, addEntry, clearHistory } = useTerminalStore()
  const [input, setInput] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const location = useLocation()
  const terminalRef = useRef<HTMLDivElement>(null)
  const dragControls = useDragControls()

  // Persist cmd history locally
  const [cmdHistory, setCmdHistory] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('term-cmd-history') || '[]')
    } catch { return [] }
  })
  const [historyIdx, setHistoryIdx] = useState(-1)

  // Persist cmd history to localStorage
  useEffect(() => {
    localStorage.setItem('term-cmd-history', JSON.stringify(cmdHistory))
  }, [cmdHistory])

  // Auto-scroll terminal output
  const outputRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [history])

  // Focus input when terminal opens & unminimizes
  useEffect(() => {
    if (visible && !minimized) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50)
      return () => clearTimeout(timer)
    }
  }, [visible, minimized, location.pathname])

  const executeCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim().toLowerCase()
    if (!trimmed) return

    const newCmdHistory = [...cmdHistory, trimmed]
    if (newCmdHistory.length > 50) newCmdHistory.shift()
    setCmdHistory(newCmdHistory)
    setHistoryIdx(-1)

    if (trimmed === '/clear') {
      clearHistory()
      return
    }

    // Check navigation commands
    const path = NAV_COMMANDS[trimmed]
    if (path) {
      navigate(path)
      addEntry({ input: trimmed, output: `Navigating to ${path === '/' ? 'Overview' : path}...`, type: 'info' })
      return
    }

    // Check special commands
    const special = SPECIAL_COMMANDS[trimmed]
    if (special) {
      special.action?.()
      addEntry({ input: trimmed, output: special.output, type: special.type })
      return
    }

    // Unknown command
    addEntry({
      input: trimmed,
      output: `Command not found: ${trimmed}. Type /help for available commands.`,
      type: 'error',
    })
    toast.error('Unknown command — type /help')
  }, [cmdHistory, navigate, addEntry, clearHistory])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      executeCommand(input)
      setInput('')
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (cmdHistory.length > 0) {
        const newIdx = historyIdx === -1 ? cmdHistory.length - 1 : Math.max(0, historyIdx - 1)
        setHistoryIdx(newIdx)
        setInput(cmdHistory[newIdx])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIdx !== -1) {
        const newIdx = historyIdx + 1
        if (newIdx >= cmdHistory.length) {
          setHistoryIdx(-1)
          setInput('')
        } else {
          setHistoryIdx(newIdx)
          setInput(cmdHistory[newIdx])
        }
      }
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const allCmds = [...Object.keys(NAV_COMMANDS), ...Object.keys(SPECIAL_COMMANDS)]
        .filter(c => c !== '/clear')
      const match = allCmds.find(c => c.startsWith(input.toLowerCase().trim()))
      if (match) setInput(match)
    }
  }

  return (
    <>
      {/* Toggle button when terminal is hidden */}
      <AnimatePresence>
        {!visible && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={() => setVisible(true)}
            className="fixed bottom-6 right-8 z-40 w-12 h-12 bg-dark-900 border border-accent/30 rounded-xl flex items-center justify-center text-accent/80 text-lg shadow-lg hover:bg-accent/20 transition-all hover:scale-110 cursor-pointer"
            aria-label="Open terminal"
          >
            &gt;_
          </motion.button>
        )}
      </AnimatePresence>

      {/* Terminal window */}
      <AnimatePresence>
        {visible && (
          <motion.div
            ref={terminalRef}
            drag
            dragControls={dragControls}
            dragMomentum={false}
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            dragElastic={0}
            dragListener={false}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: minimized ? 1 : 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            className={`fixed z-40 bottom-6 right-8 ${minimized ? 'w-72' : 'w-[520px] max-w-[calc(100vw-2rem)]'}`}
          >
            <div className="bg-dark-950/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden glow">
              {/* Title bar / drag handle */}
              <div
                onPointerDown={(e) => { if (!minimized) dragControls.start(e) }}
                className="flex items-center justify-between bg-dark-900/90 px-4 py-2.5 cursor-grab active:cursor-grabbing select-none"
              >
                <div className="flex items-center gap-2">
                  <button onClick={() => setVisible(false)} className="w-3 h-3 rounded-full bg-[#ff5f56] hover:brightness-125 transition-all" />
                  <button onClick={toggleMinimized} className="w-3 h-3 rounded-full bg-[#ffbd2e] hover:brightness-125 transition-all" />
                  <div className="w-3 h-3 rounded-full bg-[#27c93f] hover:brightness-125 transition-all" />
                </div>
                <span className="text-xs text-dark-400 font-mono hidden sm:block">sarath@portfolio ~ /bash</span>
                <div className="flex items-center gap-2">
                  <button
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={toggleMinimized}
                    className="text-dark-400 hover:text-dark-50 text-xs transition-colors px-1"
                    aria-label={minimized ? 'Expand' : 'Minimize'}
                  >
                    {minimized ? '▲' : '−'}
                  </button>
                </div>
              </div>

              {!minimized && (
                <>
                  {/* Output area */}
                  <div
                    ref={outputRef}
                    className="h-[200px] overflow-y-auto px-4 py-3 font-mono text-sm scroll-smooth"
                  >
                    {history.map((entry, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.15 }}
                        className="mb-2"
                      >
                        <div className="text-accent/80 break-all">
                          <span className="text-[#27c93f]">❯</span> {entry.input}
                        </div>
                        {entry.output && (
                          <pre className={`ml-4 text-xs whitespace-pre-wrap break-words ${
                            entry.type === 'error' ? 'text-red-400' :
                            entry.type === 'success' ? 'text-green-400' :
                            'text-dark-300'
                          }`}>
                            {entry.output}
                          </pre>
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {/* Input area */}
                  <div
                    className="flex items-center gap-2 bg-dark-950 px-4 py-3 border-t border-white/5 cursor-text"
                    onClick={() => inputRef.current?.focus()}
                  >
                    <span className="text-[#27c93f] font-mono">❯</span>
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={e => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Type /help..."
                      className="flex-1 bg-transparent outline-none text-dark-50 font-mono text-sm placeholder:text-dark-600"
                      autoComplete="off"
                      spellCheck={false}
                      aria-label="Terminal input"
                    />
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
})

export default Terminal
