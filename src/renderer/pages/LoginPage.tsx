import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()
  const [token, setToken] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!token.trim()) return
    setLoading(true)
    setError('')
    const result = await login(token.trim())
    if (!result.success) setError(result.error || 'Authentication failed')
    setLoading(false)
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-bg relative overflow-hidden noise-overlay">
      {/* Drag region */}
      <div className="drag-region absolute top-0 left-0 right-0 h-12 z-50" />

      {/* Animated mesh background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute"
          style={{
            width: 800,
            height: 800,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 60%)',
            top: '20%',
            left: '10%',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute"
          style={{
            width: 600,
            height: 600,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 60%)',
            bottom: '10%',
            right: '10%',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute"
          style={{
            width: 400,
            height: 400,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(16,185,129,0.04) 0%, transparent 60%)',
            top: '60%',
            left: '50%',
            filter: 'blur(40px)',
          }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 w-full max-w-[400px] px-8 animate-float-in">
        {/* Logo */}
        <div className="flex flex-col items-center mb-16">
          <div className="relative mb-8">
            {/* Glow behind logo */}
            <div className="absolute inset-0 rounded-lg bg-accent/20 blur-xl scale-150" />
            <div className="relative w-16 h-16 rounded-lg glass flex items-center justify-center border border-accent/20">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-accent">
                <path
                  d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <h1 className="text-[28px] font-bold tracking-[-0.03em] gradient-text">
            Overseer
          </h1>
          <p className="text-text-tertiary text-[13px] mt-2">
            Connect your GitHub account to continue
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label
              htmlFor="token"
              className="block text-[11px] font-semibold text-text-secondary mb-4 uppercase tracking-[0.08em]"
            >
              Personal access token
            </label>
            <div className="relative group">
              <input
                id="token"
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                className="w-full h-14 px-5 glass rounded-lg text-[14px] text-text placeholder:text-text-tertiary/40 focus:outline-none focus:border-accent/30 focus:shadow-[0_0_0_3px_rgba(139,92,246,0.1)] transition-all duration-200"
                autoFocus
              />
              <div className="absolute inset-0 rounded-lg opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ boxShadow: '0 0 20px rgba(139,92,246,0.08)' }} />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2.5 px-4 py-3.5 rounded-lg bg-danger-muted border border-danger/10 animate-float-in">
              <div className="w-1.5 h-1.5 rounded-full bg-danger animate-pulse shrink-0" />
              <p className="text-danger text-[12px]">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || !token.trim()}
            className="relative w-full h-14 text-[14px] font-semibold rounded-lg transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed overflow-hidden group"
            style={{
              background: loading
                ? 'rgba(139,92,246,0.3)'
                : 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
              color: '#fff',
            }}
          >
            {/* Shine effect on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.1), transparent)' }} />
            {loading ? (
              <span className="flex items-center justify-center gap-2.5">
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 16 16" fill="none">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.25" />
                  <path d="M14.5 8a6.5 6.5 0 00-6.5-6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                Connecting...
              </span>
            ) : (
              'Connect to GitHub'
            )}
          </button>
        </form>

        {/* Help */}
        <div className="mt-14 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg glass text-[11px] text-text-tertiary">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" className="opacity-40">
              <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.92 6.085h.001a.749.749 0 1 1-1.342-.67c.169-.339.516-.552.974-.552.785 0 1.357.682 1.357 1.532 0 .484-.145.78-.42 1.032l-.143.128c-.356.326-.544.578-.544 1.055v.047h-.001a.747.747 0 1 1-1.493-.094v-.047c0-.903.388-1.283.758-1.625l.143-.128c.126-.115.18-.2.18-.37 0-.283-.165-.532-.357-.532Zm1.33 5.165a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
            </svg>
            <span>
              Settings &rarr; Developer settings &rarr; Tokens
            </span>
          </div>
          <p className="text-[10px] text-text-tertiary/60 mt-4">
            Required scopes: <span className="text-text-tertiary font-medium">repo</span> &middot; <span className="text-text-tertiary font-medium">read:user</span> &middot; <span className="text-text-tertiary font-medium">read:org</span>
          </p>
        </div>
      </div>
    </div>
  )
}
