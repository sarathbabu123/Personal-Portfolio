import { create } from 'zustand'
import { persist, subscribeWithSelector } from 'zustand/middleware'

export interface CommandEntry {
  input: string
  output: string
  type: 'info' | 'error' | 'success'
}

interface TerminalState {
  visible: boolean
  minimized: boolean
  history: CommandEntry[]
  setVisible: (v: boolean) => void
  toggleMinimized: () => void
  addEntry: (entry: CommandEntry) => void
  clearHistory: () => void
}

export const useTerminalStore = create<TerminalState>()(
  subscribeWithSelector(
    persist(
      (set) => ({
        visible: true,
        minimized: false,
        history: [
          { input: 'npm info sarath-babu-p', output: 'Welcome to my portfolio terminal. Type /help for commands.', type: 'info' },
        ],
        setVisible: (v) => set({ visible: v }),
        toggleMinimized: () => set((state) => ({ minimized: !state.minimized })),
        addEntry: (entry) => set((state) => ({ history: [...state.history, entry] })),
        clearHistory: () => set({
          history: [{ input: 'clear', output: 'Terminal cleared.', type: 'info' }],
        }),
      }),
      {
        name: 'terminal-state',
        partialize: (state) => ({
          minimized: state.minimized,
          history: state.history,
        }),
      },
    ),
  ),
)
