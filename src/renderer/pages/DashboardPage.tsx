import { useAuth } from '../context/AuthContext'
import { useGitHub } from '../hooks/useGitHub'
import Spinner from '../components/Spinner'

export default function DashboardPage() {
  const { user } = useAuth()
  const { data: events, loading } = useGitHub<any[]>(
    `/users/${user?.login}/received_events`,
    { per_page: 30 }
  )

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-text-tertiary mb-2">
          Command Center
        </p>
        <h1 className="text-[28px] font-bold tracking-[-0.03em] text-text">
          Welcome back, <span className="gradient-text">{user?.name?.split(' ')[0] || user?.login}</span>
        </h1>
      </div>

      {/* Bento grid stats */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        <BentoStat
          label="Repositories"
          value={user?.public_repos || 0}
          icon={
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
              <path d="M4 1.5h8a1.5 1.5 0 011.5 1.5v10a1.5 1.5 0 01-1.5 1.5H4a1.5 1.5 0 01-1.5-1.5V3A1.5 1.5 0 014 1.5z" />
              <path d="M5.5 5h5M5.5 7.5h3" strokeLinecap="round" />
            </svg>
          }
          gradient="from-violet-500/10 to-indigo-500/5"
          accentColor="#8b5cf6"
        />
        <BentoStat
          label="Followers"
          value={user?.followers || 0}
          icon={
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
              <circle cx="6" cy="4.5" r="2.5" />
              <path d="M1.5 14c0-2.485 2.015-4.5 4.5-4.5s4.5 2.015 4.5 4.5" strokeLinecap="round" />
              <path d="M12 6.5v4M14 8.5h-4" strokeLinecap="round" />
            </svg>
          }
          gradient="from-blue-500/10 to-cyan-500/5"
          accentColor="#3b82f6"
        />
        <BentoStat
          label="Following"
          value={user?.following || 0}
          icon={
            <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
              <circle cx="8" cy="4.5" r="2.5" />
              <path d="M3.5 14c0-2.485 2.015-4.5 4.5-4.5s4.5 2.015 4.5 4.5" strokeLinecap="round" />
            </svg>
          }
          gradient="from-emerald-500/10 to-teal-500/5"
          accentColor="#10b981"
        />
      </div>

      {/* Activity feed */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse-glow" />
            <h2 className="text-[11px] font-semibold text-text-tertiary uppercase tracking-[0.1em]">
              Live Activity
            </h2>
          </div>
          <span className="text-[10px] text-text-tertiary/60">
            Last 30 events
          </span>
        </div>
        {loading ? (
          <Spinner />
        ) : (
          <div className="glass rounded-2xl overflow-hidden">
            {events?.map((event: any, i: number) => (
              <ActivityItem key={event.id || i} event={event} index={i} />
            ))}
            {events?.length === 0 && (
              <div className="py-20 text-center">
                <div className="w-12 h-12 rounded-2xl glass mx-auto mb-4 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" className="text-text-tertiary/40">
                    <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm3.25-1a.75.75 0 0 1 .75-.75h5a.75.75 0 0 1 0 1.5h-5A.75.75 0 0 1 4.75 7Z" />
                  </svg>
                </div>
                <p className="text-[13px] text-text-tertiary">No recent activity</p>
                <p className="text-[11px] text-text-tertiary/50 mt-1">Events will appear here as they happen</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function BentoStat({
  label,
  value,
  icon,
  gradient,
  accentColor,
}: {
  label: string
  value: number
  icon: React.ReactNode
  gradient: string
  accentColor: string
}) {
  return (
    <div className={`relative glass glass-hover rounded-2xl p-6 overflow-hidden group animate-float-in`}>
      {/* Gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
      <div className="relative">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
          style={{ background: `${accentColor}15`, color: accentColor }}
        >
          {icon}
        </div>
        <p className="text-[32px] font-bold tracking-[-0.03em] text-text leading-none">
          {value.toLocaleString()}
        </p>
        <p className="text-[11px] font-medium text-text-tertiary mt-2 uppercase tracking-[0.05em]">{label}</p>
      </div>
    </div>
  )
}

function ActivityItem({ event, index }: { event: any; index: number }) {
  const { type, actor, repo, created_at } = event
  const action = getEventAction(type)
  const timeAgo = formatTimeAgo(created_at)
  const color = getEventColor(type)

  return (
    <div
      className={`flex items-center gap-3.5 px-5 py-3.5 hover:bg-surface-alt transition-all duration-200 ${
        index > 0 ? 'border-t border-border' : ''
      }`}
    >
      <div className="relative shrink-0">
        <img
          src={actor?.avatar_url}
          alt={actor?.login}
          className="w-7 h-7 rounded-full"
        />
        <div
          className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-bg flex items-center justify-center"
          style={{ background: color }}
        >
          <EventMiniIcon type={type} />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[12px] truncate">
          <span className="font-semibold text-text">{actor?.login}</span>
          <span className="text-text-tertiary"> {action} </span>
          <span className="font-medium text-text-secondary">{repo?.name}</span>
        </p>
      </div>
      <span className="text-[10px] text-text-tertiary/60 shrink-0 font-medium tabular-nums">{timeAgo}</span>
    </div>
  )
}

function EventMiniIcon({ type }: { type: string }) {
  const iconMap: Record<string, string> = {
    PushEvent: '↑',
    CreateEvent: '+',
    WatchEvent: '★',
    ForkEvent: '⑂',
  }
  return <span className="text-[6px] text-white font-bold leading-none">{iconMap[type] || '·'}</span>
}

function getEventColor(type: string): string {
  const colors: Record<string, string> = {
    PushEvent: '#8b5cf6',
    CreateEvent: '#10b981',
    DeleteEvent: '#ef4444',
    IssuesEvent: '#10b981',
    IssueCommentEvent: '#3b82f6',
    PullRequestEvent: '#8b5cf6',
    PullRequestReviewEvent: '#f59e0b',
    WatchEvent: '#f59e0b',
    ForkEvent: '#3b82f6',
    ReleaseEvent: '#10b981',
  }
  return colors[type] || '#6b7280'
}

function getEventAction(type: string): string {
  const actions: Record<string, string> = {
    PushEvent: 'pushed to',
    CreateEvent: 'created',
    DeleteEvent: 'deleted in',
    IssuesEvent: 'opened issue in',
    IssueCommentEvent: 'commented on',
    PullRequestEvent: 'opened PR in',
    PullRequestReviewEvent: 'reviewed PR in',
    WatchEvent: 'starred',
    ForkEvent: 'forked',
    ReleaseEvent: 'released in',
    PublicEvent: 'made public',
  }
  return actions[type] || 'interacted with'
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
