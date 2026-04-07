import { useParams, useNavigate } from 'react-router-dom'
import { useGitHub } from '../hooks/useGitHub'
import Spinner from '../components/Spinner'

export default function RepoDetailPage() {
  const { owner, name } = useParams()
  const navigate = useNavigate()
  const { data: repo, loading } = useGitHub<any>(`/repos/${owner}/${name}`)
  const { data: commits } = useGitHub<any[]>(`/repos/${owner}/${name}/commits`, { per_page: 10 })
  const { data: languages } = useGitHub<Record<string, number>>(`/repos/${owner}/${name}/languages`)

  if (loading) return <Spinner />
  if (!repo) return <p className="text-text-tertiary text-[13px] py-8">Repository not found</p>

  const totalBytes = languages ? Object.values(languages).reduce((a, b) => a + b, 0) : 0

  return (
    <div className="animate-fade-in">
      {/* Back */}
      <button
        onClick={() => navigate('/repos')}
        className="flex items-center gap-2 text-[12px] text-text-tertiary hover:text-accent mb-8 transition-colors duration-200 group"
      >
        <div className="w-6 h-6 rounded-lg glass flex items-center justify-center group-hover:bg-accent-muted transition-colors duration-200">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
            <path d="M7.78 12.53a.75.75 0 0 1-1.06 0L2.47 8.28a.75.75 0 0 1 0-1.06l4.25-4.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042L4.81 7h7.44a.75.75 0 0 1 0 1.5H4.81l2.97 2.97a.75.75 0 0 1 0 1.06Z" />
          </svg>
        </div>
        <span className="font-medium">Back to repositories</span>
      </button>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent-muted flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" className="text-accent">
              <path d="M4 1.5h8a1.5 1.5 0 011.5 1.5v10a1.5 1.5 0 01-1.5 1.5H4a1.5 1.5 0 01-1.5-1.5V3A1.5 1.5 0 014 1.5z" />
              <path d="M5.5 5h5M5.5 7.5h3" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <h1 className="text-[22px] font-bold tracking-[-0.03em]">
              <span className="text-text-tertiary">{owner}/</span>
              <span className="text-text">{name}</span>
            </h1>
            {repo.private && (
              <span className="inline-block text-[9px] font-bold px-2 py-0.5 rounded-lg bg-accent-muted text-accent uppercase tracking-wider mt-1">
                Private
              </span>
            )}
          </div>
        </div>
        {repo.description && (
          <p className="text-[13px] text-text-secondary mt-3 max-w-2xl leading-relaxed">{repo.description}</p>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-3 mb-8">
        <MiniStat label="Stars" value={repo.stargazers_count} color="#f59e0b" />
        <MiniStat label="Forks" value={repo.forks_count} color="#3b82f6" />
        <MiniStat label="Watchers" value={repo.watchers_count} color="#8b5cf6" />
        <MiniStat label="Open Issues" value={repo.open_issues_count} color="#10b981" />
      </div>

      {/* Languages */}
      {languages && totalBytes > 0 && (
        <div className="glass rounded-2xl p-5 mb-6">
          <h2 className="text-[11px] font-semibold text-text-tertiary uppercase tracking-[0.1em] mb-4">
            Languages
          </h2>
          <div className="flex rounded-full h-2 overflow-hidden bg-elevated gap-[2px]">
            {Object.entries(languages).map(([lang, bytes]) => (
              <div
                key={lang}
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(bytes / totalBytes) * 100}%`,
                  backgroundColor: getLangColor(lang),
                  minWidth: 4,
                }}
                title={`${lang}: ${((bytes / totalBytes) * 100).toFixed(1)}%`}
              />
            ))}
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-2 mt-4">
            {Object.entries(languages).map(([lang, bytes]) => (
              <span key={lang} className="flex items-center gap-2 text-[11px] text-text-secondary">
                <span
                  className="w-2.5 h-2.5 rounded-full ring-2"
                  style={{
                    backgroundColor: getLangColor(lang),
                    ringColor: `${getLangColor(lang)}30`,
                  }}
                />
                <span className="font-medium">{lang}</span>
                <span className="text-text-tertiary">{((bytes / totalBytes) * 100).toFixed(1)}%</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Commits */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-glow" />
          <h2 className="text-[11px] font-semibold text-text-tertiary uppercase tracking-[0.1em]">
            Recent Commits
          </h2>
        </div>
        <div className="glass rounded-2xl overflow-hidden">
          {commits?.map((commit: any, i: number) => (
            <div
              key={commit.sha}
              className={`flex items-center gap-3.5 px-5 py-3.5 hover:bg-surface-alt transition-all duration-200 ${
                i > 0 ? 'border-t border-border' : ''
              }`}
            >
              {commit.author?.avatar_url ? (
                <img
                  src={commit.author.avatar_url}
                  alt=""
                  className="w-6 h-6 rounded-full shrink-0"
                />
              ) : (
                <div className="w-6 h-6 rounded-full bg-elevated shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-[12px] text-text truncate font-medium">
                  {commit.commit.message.split('\n')[0]}
                </p>
                <p className="text-[10px] text-text-tertiary mt-0.5">
                  {commit.commit.author?.name} &middot; {formatTimeAgo(commit.commit.author?.date)}
                </p>
              </div>
              <code className="text-[10px] text-accent font-mono shrink-0 bg-accent-muted px-2 py-1 rounded-lg font-semibold">
                {commit.sha.slice(0, 7)}
              </code>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function MiniStat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="glass glass-hover rounded-xl p-4 group">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
        <p className="text-[10px] font-semibold text-text-tertiary uppercase tracking-[0.05em]">{label}</p>
      </div>
      <p className="text-[22px] font-bold tracking-[-0.03em] text-text leading-none">
        {value.toLocaleString()}
      </p>
    </div>
  )
}

const langColorMap: Record<string, string> = {
  TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5',
  Rust: '#dea584', Go: '#00ADD8', Java: '#b07219', Ruby: '#701516',
  'C++': '#f34b7d', C: '#555555', Swift: '#F05138', Kotlin: '#A97BFF',
  PHP: '#4F5D95', HTML: '#e34c26', CSS: '#563d7c', Shell: '#89e051',
}

function getLangColor(lang: string): string {
  return langColorMap[lang] || '#71717a'
}

function formatTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days}d`
  return `${Math.floor(days / 30)}mo`
}
