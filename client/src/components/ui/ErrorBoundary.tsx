import { Component, ErrorInfo, ReactNode } from 'react'

interface Props { children: ReactNode }
interface State { hasError: boolean; error: Error | null }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null }
  static getDerivedStateFromError(error: Error): State { return { hasError: true, error } }
  componentDidCatch(error: Error, info: ErrorInfo) { console.error('ErrorBoundary:', error, info) }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-dark-950 text-center p-8">
          <div className="glass-alt rounded-2xl p-8 max-w-md">
            <h1 className="text-4xl gradient-text mb-4">Something went wrong</h1>
            <p className="text-dark-300 mb-6">{this.state.error?.message}</p>
            <button onClick={() => this.setState({ hasError: false, error: null })} className="px-6 py-2 bg-accent text-dark-950 rounded-lg font-medium">
              Try Again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
