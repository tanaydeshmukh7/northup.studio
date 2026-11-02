import React from 'react'
import { AlertCircle, RefreshCw, ArrowLeft } from 'lucide-react'

export default class RootErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('[Northup Studio RootErrorBoundary Caught Error]:', error, errorInfo)
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null })
    if (typeof window !== 'undefined') {
      window.location.reload()
    }
  }

  handleGoHome = () => {
    this.setState({ hasError: false, error: null })
    if (typeof window !== 'undefined') {
      window.location.href = '/'
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#0B0908] text-[#F5F1EB] flex flex-col items-center justify-center p-6 font-mono select-none antialiased">
          <div className="w-full max-w-lg bg-[#151515] border border-red-500/30 rounded-2xl p-8 sm:p-10 text-center shadow-2xl backdrop-blur-xl">
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/30 text-red-400 mx-auto flex items-center justify-center mb-5 shadow-inner">
              <AlertCircle className="w-7 h-7" />
            </div>

            <span className="text-[10px] uppercase tracking-widest text-[#FF8A3D] font-bold block mb-1">
              Northup Studio Platform
            </span>

            <h1 className="text-lg sm:text-xl font-bold uppercase tracking-wider text-[#F5F1EB] mb-2 font-mono">
              Unexpected Display Exception
            </h1>

            <p className="text-xs text-[#A6A09A] leading-relaxed mb-6 font-mono">
              The application encountered a transient interface exception. Your saved data and lead records remain completely safe.
            </p>

            {this.state.error?.message && (
              <div className="p-3.5 rounded-xl bg-black/60 border border-[#303030] text-left mb-6 overflow-x-auto text-[11px] text-red-300">
                <span className="text-[#8E8681] block text-[9px] uppercase tracking-wider mb-1">Error Diagnostic:</span>
                <code>{this.state.error.message}</code>
              </div>
            )}

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full py-3 rounded-xl bg-[#FF8A3D] hover:bg-[#E96D24] text-black font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#FF8A3D]/20"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reload Application</span>
              </button>

              <button
                type="button"
                onClick={this.handleGoHome}
                className="w-full py-3 rounded-xl bg-[#1D1D1D] hover:bg-[#252525] border border-[#303030] text-[#F5F1EB] text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Portfolio</span>
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
