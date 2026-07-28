import { Component } from 'react'

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('LUXE LIVING application error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-screen place-items-center bg-[#0B0E14] px-6 text-white">
          <section className="w-full max-w-xl rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#d4af37]">
              LUXE LIVING REALTY
            </p>
            <h1 className="text-3xl font-bold">The website encountered an error.</h1>
            <p className="mt-4 leading-relaxed text-gray-300">
              Open the browser console to see the full error, then refresh the page after correcting it.
            </p>
            {this.state.error?.message && (
              <pre className="mt-6 overflow-x-auto rounded-xl bg-black/40 p-4 text-sm text-red-200">
                {this.state.error.message}
              </pre>
            )}
          </section>
        </main>
      )
    }

    return this.props.children
  }
}

export default AppErrorBoundary
