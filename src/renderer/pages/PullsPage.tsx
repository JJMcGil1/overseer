import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useGitHub } from '../hooks/useGitHub'
import Spinner from '../components/Spinner'

type Tab = 'authored' | 'review' | 'mentioned'

const tabLabels: Record<Tab, string> = {
  authored: 'Created',
  review: 'Review requested',
  mentioned: 'Mentioned',
}

export default function PullsPage() {
  const { user } = useAuth()
  const [tab, setTab] = useState<Tab>('authored')

  const queries: Record<Tab, string> = {
    authored: `type:pr author:${user?.login} is:open`,
    review: `type:pr review-requested:${user?.login} is:open`,
    mentioned: `type:pr mentions:${user?.login} is:open`,
  }

  const { data, loading } = useGitHub<any>(
    '/search/issues',
    { q: queries[tab], sort: 'updated', per_page: 30 },
    [tab]
  )

  const prs = data?.items || []

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-text-tertiary mb-1">
            Code Review
          </p>
          <h1 className="text-[24px] font-bold tracking-[-0.03em]">Pull Requests</h1>
        </div>
        <div className="flex glass rounded-xl p-1 gap-0.5">
          {(['authored', 'review', 'mentioned'] as Tab[]).map((key) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`px-3.5 py-1.5 text-[11px] font-semibold rounded-lg transition-all duration-200 ${
                tab === key
                  ? 'bg-accent text-white shadow-lg shadow-accent/20'
                  : 'text-text-tertiary hover:text-text-secondary hover:bg-surface-alt'
              }`}
            >
              {tabLabels[key]}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <div className="glass rounded-2xl overflow-hidden">
          {prs.map((pr: any, i: number) => (
            <div
              key={pr.id}
              className={`flex items-start gap-3.5 px-5 py-4 hover:bg-surface-alt transition-all duration-200 group ${
                i > 0 ? 'border-t border-border' : ''
              }`}
            >
              <PrStateIcon merged={pr.pull_request?.merged_at} state={pr.state} />
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-2">
                  <p className="text-[13px] font-semibold text-text flex-1 group-hover:text-accent transition-colors duration-200">{pr.title}</p>
                  {pr.comments > 0 && (
                    <span className="flex items-center gap-1 text-[10px] text-text-tertiary shrink-0 bg-surface-alt px-2 py-0.5 rounded-lg">
                      <CommentIcon />
                      {pr.comments}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <span className="text-[11px] text-text-tertiary font-medium">
                    {extractRepo(pr.repository_url)}
                  </span>
                  <span className="text-[11px] text-text-tertiary/40">#{pr.number}</span>
                  {pr.labels?.map((label: any) => (
                    <span
                      key={label.id}
                      className="text-[9px] px-2 py-0.5 rounded-lg font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: `#${label.color}18`,
                        color: `#${label.color}`,
                      }}
                    >
                      {label.name}
                    </span>
                  ))}
                  {pr.draft && (
                    <span className="text-[9px] px-2 py-0.5 rounded-lg font-bold bg-elevated text-text-tertiary uppercase tracking-wider">
                      Draft
                    </span>
                  )}
                  <span className="text-[10px] text-text-tertiary/50 ml-auto font-medium tabular-nums">
                    {formatTimeAgo(pr.updated_at)}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {prs.length === 0 && (
            <div className="py-24 text-center">
              <div className="w-14 h-14 rounded-2xl glass mx-auto mb-4 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 16 16" fill="none" className="text-text-tertiary/30">
                  <circle cx="4.5" cy="4" r="1.5" stroke="currentColor" strokeWidth="1.3" />
                  <circle cx="4.5" cy="12" r="1.5" stroke="currentColor" strokeWidth="1.3" />
                  <circle cx="11.5" cy="12" r="1.5" stroke="currentColor" strokeWidth="1.3" />
                  <path d="M4.5 5.5v5M11.5 5.5v5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                  <path d="M8 4L11.5 4V5.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-[13px] text-text-tertiary font-medium">No open pull requests</p>
              <p className="text-[11px] text-text-tertiary/50 mt-1">Nothing needs your attention right now</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function PrStateIcon({ merged, state }: { merged?: string; state: string }) {
  const isMerged = !!merged
  const isOpen = state === 'open'
  const color = isMerged ? 'text-accent' : isOpen ? 'text-success' : 'text-danger'

  return (
    <div className="mt-1 shrink-0 relative">
      {isOpen && <div className="absolute inset-0 rounded-full bg-success/30 blur-sm" />}
      <div className={`relative ${color}`}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
          <circle cx="4.5" cy="4" r="1.5" />
          <circle cx="4.5" cy="12" r="1.5" />
          <circle cx="11.5" cy="12" r="1.5" />
          <path d="M4.5 5.5v5M11.5 5.5v5" strokeLinecap="round" />
          <path d="M8 4L11.5 4V5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  )
}

function CommentIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 16 16" fill="currentColor" className="opacity-40">
      <path d="M1 2.75C1 1.784 1.784 1 2.75 1h10.5c.966 0 1.75.784 1.75 1.75v7.5A1.75 1.75 0 0 1 13.25 12H9.06l-2.573 2.573A1.458 1.458 0 0 1 4 13.543V12H2.75A1.75 1.75 0 0 1 1 10.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h4.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z" />
    </svg>
  )
}

function extractRepo(url: string): string {
  const parts = url.split('/')
  return `${parts[parts.length - 2]}/${parts[parts.length - 1]}`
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
