import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGitHub } from '../hooks/useGitHub'
import Spinner from '../components/Spinner'

const langColors: Record<string, string> = {
  TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5',
  Rust: '#dea584', Go: '#00ADD8', Java: '#b07219', Ruby: '#701516',
  'C++': '#f34b7d', C: '#555555', Swift: '#F05138', Kotlin: '#A97BFF',
  PHP: '#4F5D95', HTML: '#e34c26', CSS: '#563d7c', Shell: '#89e051',
}

export default function ReposPage() {
  const [search, setSearch] = useState('')
  const { data: repos, loading } = useGitHub<any[]>('/user/repos', {
    sort: 'updated',
    per_page: 50,
    affiliation: 'owner,collaborator,organization_member',
  })
  const navigate = useNavigate()

  const filtered = repos?.filter(
    (r: any) =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.description?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-text-tertiary mb-1">
            Workspace
          </p>
          <h1 className="text-[24px] font-bold tracking-[-0.03em]">Repositories</h1>
        </div>
        <div className="relative group">
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="currentColor"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-tertiary/50 pointer-events-none transition-colors duration-200 group-focus-within:text-accent"
          >
            <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z" />
          </svg>
          <input
            type="text"
            placeholder="Search repositories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 pl-9 pr-4 glass rounded-xl text-[12px] text-text placeholder:text-text-tertiary/40 focus:outline-none focus:border-accent/30 focus:shadow-[0_0_0_3px_rgba(139,92,246,0.1)] w-56 transition-all duration-200"
          />
        </div>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {filtered?.map((repo: any, i: number) => (
            <button
              key={repo.id}
              onClick={() => navigate(`/repos/${repo.full_name}`)}
              className={`text-left glass glass-hover glow-border rounded-2xl p-6 group animate-float-in stagger-${Math.min(i % 6, 5) + 1}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-accent-subtle flex items-center justify-center shrink-0">
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" className="text-text-secondary group-hover:text-accent transition-colors duration-200">
                      <path d="M4 1.5h8a1.5 1.5 0 011.5 1.5v10a1.5 1.5 0 01-1.5 1.5H4a1.5 1.5 0 01-1.5-1.5V3A1.5 1.5 0 014 1.5z" />
                      <path d="M5.5 5h5M5.5 7.5h3" strokeLinecap="round" />
                    </svg>
                  </div>
                  <h3 className="text-[13px] font-semibold text-text group-hover:text-accent transition-colors duration-200 truncate">
                    {repo.name}
                  </h3>
                </div>
                {repo.private && (
                  <span className="text-[9px] font-bold px-2 py-1 rounded-lg bg-accent-muted text-accent uppercase tracking-wider shrink-0">
                    Private
                  </span>
                )}
              </div>

              {repo.description && (
                <p className="text-[12px] text-text-tertiary mt-3 line-clamp-2 leading-relaxed pl-[42px]">
                  {repo.description}
                </p>
              )}

              <div className="flex items-center gap-4 mt-4 text-[11px] text-text-secondary pl-[42px]">
                {repo.language && (
                  <span className="flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full ring-2"
                      style={{
                        backgroundColor: langColors[repo.language] || '#71717a',
                        ringColor: `${langColors[repo.language] || '#71717a'}30`,
                      }}
                    />
                    <span className="font-medium">{repo.language}</span>
                  </span>
                )}
                <span className="flex items-center gap-1 text-text-tertiary">
                  <StarIcon />
                  {repo.stargazers_count}
                </span>
                {repo.forks_count > 0 && (
                  <span className="flex items-center gap-1 text-text-tertiary">
                    <ForkIcon />
                    {repo.forks_count}
                  </span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}

      {!loading && filtered?.length === 0 && (
        <div className="py-24 text-center">
          <div className="w-14 h-14 rounded-2xl glass mx-auto mb-4 flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 16 16" fill="currentColor" className="text-text-tertiary/30">
              <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z" />
            </svg>
          </div>
          <p className="text-[13px] text-text-tertiary font-medium">No repositories found</p>
          <p className="text-[11px] text-text-tertiary/50 mt-1">Try a different search term</p>
        </div>
      )}
    </div>
  )
}

function StarIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="opacity-40">
      <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
    </svg>
  )
}

function ForkIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor" className="opacity-40">
      <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
    </svg>
  )
}
