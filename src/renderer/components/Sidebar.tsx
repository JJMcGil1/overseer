import { NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navItems = [
  { to: '/', label: 'Dashboard', icon: DashboardIcon },
  { to: '/repos', label: 'Repositories', icon: RepoIcon },
  { to: '/issues', label: 'Issues', icon: IssueIcon },
  { to: '/pulls', label: 'Pull Requests', icon: PrIcon },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const location = useLocation()

  return (
    <aside className="w-[260px] h-screen flex flex-col shrink-0 relative z-20 border-r border-border bg-bg/50 backdrop-blur-xl">
      {/* Space for titlebar / traffic lights */}
      <div className="h-[38px] shrink-0" />

      {/* Branding */}
      <div className="px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 rounded-[10px] bg-accent/20 blur-md" />
            <div className="relative w-8 h-8 rounded-[10px] bg-accent-muted flex items-center justify-center border border-accent/20">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="text-accent">
                <path
                  d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <div>
            <span className="text-[13px] font-bold tracking-[-0.02em] text-text">
              Overseer
            </span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse-glow" />
              <span className="text-[10px] text-text-tertiary">Connected</span>
            </div>
          </div>
        </div>
      </div>

      {/* Section label */}
      <div className="px-5 mt-6 mb-3">
        <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-text-tertiary/60">
          Navigation
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1.5">
        {navItems.map(({ to, label, icon: Icon }) => {
          const isActive = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)
          return (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className="no-drag relative flex items-center gap-3 h-10 px-3 rounded-lg text-[13px] transition-all duration-200 group"
              style={{
                background: isActive ? 'var(--color-accent-muted)' : undefined,
                color: isActive ? 'var(--color-accent)' : 'var(--color-text-secondary)',
              }}
            >
              {/* Active indicator bar */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-accent" />
              )}
              <div className={`transition-transform duration-200 ${!isActive ? 'group-hover:scale-110' : ''}`}>
                <Icon active={isActive} />
              </div>
              <span className={`${isActive ? 'font-semibold' : 'font-medium'} transition-colors duration-200 ${!isActive ? 'group-hover:text-text' : ''}`}>
                {label}
              </span>
            </NavLink>
          )
        })}
      </nav>

      {/* User */}
      {user && (
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 px-3 py-3 rounded-lg glass glass-hover cursor-default">
            <div className="relative">
              <img
                src={user.avatar_url}
                alt={user.login}
                className="w-8 h-8 rounded-full ring-2 ring-border"
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-success border-2 border-bg" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[12px] font-semibold text-text truncate leading-tight">
                {user.name || user.login}
              </p>
              <p className="text-[11px] text-text-tertiary truncate leading-tight">
                @{user.login}
              </p>
            </div>
          </div>
          <button
            onClick={logout}
            className="no-drag w-full mt-2 h-8 text-[11px] font-medium text-text-tertiary hover:text-danger rounded-lg hover:bg-danger-muted transition-all duration-200 flex items-center justify-center gap-1.5"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" className="opacity-60">
              <path d="M2 2.75C2 1.784 2.784 1 3.75 1h2.5a.75.75 0 0 1 0 1.5h-2.5a.25.25 0 0 0-.25.25v10.5c0 .138.112.25.25.25h2.5a.75.75 0 0 1 0 1.5h-2.5A1.75 1.75 0 0 1 2 13.25Zm10.44 4.5-1.97-1.97a.749.749 0 0 1 .326-1.275.749.749 0 0 1 .734.215l3.25 3.25a.75.75 0 0 1 0 1.06l-3.25 3.25a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734l1.97-1.97H6.75a.75.75 0 0 1 0-1.5Z" />
            </svg>
            Sign out
          </button>
        </div>
      )}
    </aside>
  )
}

/* ─── Icons ─── */
function DashboardIcon({ active }: { active?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <rect x="1.5" y="1.5" width="5" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
      <rect x="9.5" y="1.5" width="5" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
      <rect x="1.5" y="9.5" width="5" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.2 : 0} />
    </svg>
  )
}

function RepoIcon({ active }: { active?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <path d="M4 1.5h8a1.5 1.5 0 011.5 1.5v10a1.5 1.5 0 01-1.5 1.5H4a1.5 1.5 0 01-1.5-1.5V3A1.5 1.5 0 014 1.5z" stroke="currentColor" strokeWidth="1.3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.15 : 0} />
      <path d="M5.5 5h5M5.5 7.5h3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

function IssueIcon({ active }: { active?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.15 : 0} />
      <circle cx="8" cy="8" r="1.5" fill="currentColor" />
    </svg>
  )
}

function PrIcon({ active }: { active?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
      <circle cx="4.5" cy="4" r="1.5" stroke="currentColor" strokeWidth="1.3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.15 : 0} />
      <circle cx="4.5" cy="12" r="1.5" stroke="currentColor" strokeWidth="1.3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.15 : 0} />
      <circle cx="11.5" cy="12" r="1.5" stroke="currentColor" strokeWidth="1.3" fill={active ? 'currentColor' : 'none'} fillOpacity={active ? 0.15 : 0} />
      <path d="M4.5 5.5v5M11.5 5.5v5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M8 4L11.5 4V5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
