import { useState } from 'react'
import { useGitHub } from '../hooks/useGitHub'
import Spinner from '../components/Spinner'

type Filter = 'assigned' | 'created' | 'mentioned'

export default function IssuesPage() {
  const [filter, setFilter] = useState<Filter>('assigned')
  const { data: issues, loading } = useGitHub<any[]>(
    '/issues',
    { filter, state: 'open', per_page: 30, sort: 'updated' },
    [filter]
  )

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-10">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-text-tertiary mb-2">
            Tracking
          </p>
          <h1 className="text-[24px] font-bold tracking-[-0.03em]">Issues</h1>
        </div>
        <SegmentedToggle
          options={['assigned', 'created', 'mentioned'] as Filter[]}
          value={filter}
          onChange={setFilter}
        />
      </div>

      {loading ? (
        <Spinner />
      ) : (
        <div className="glass rounded-lg overflow-hidden">
          {issues?.map((issue: any, i: number) => (
            <div
              key={issue.id}
              className={`flex items-start gap-4 px-6 py-5 hover:bg-surface-alt transition-all duration-200 group ${
                i > 0 ? 'border-t border-border' : ''
              }`}
            >
              <IssueStateIcon state={issue.state} />
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-2">
                  <p className="text-[13px] font-semibold text-text flex-1 group-hover:text-accent transition-colors duration-200">{issue.title}</p>
                  {issue.comments > 0 && (
                    <span className="flex items-center gap-1 text-[10px] text-text-tertiary shrink-0 bg-surface-alt px-2 py-0.5 rounded-lg">
                      <CommentIcon />
                      {issue.comments}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <span className="text-[11px] text-text-tertiary font-medium">
                    {issue.repository?.full_name || 'unknown'}
                  </span>
                  <span className="text-[11px] text-text-tertiary/40">#{issue.number}</span>
                  {issue.labels?.map((label: any) => (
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
                  <span className="text-[10px] text-text-tertiary/50 ml-auto font-medium tabular-nums">
                    {formatTimeAgo(issue.updated_at)}
                  </span>
                </div>
              </div>
            </div>
          ))}
          {issues?.length === 0 && (
            <div className="py-24 text-center">
              <div className="w-14 h-14 rounded-lg glass mx-auto mb-4 flex items-center justify-center">
                <svg width="22" height="22" viewBox="0 0 16 16" fill="none" className="text-text-tertiary/30">
                  <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3" />
                  <path d="M6 9.5a2.5 2.5 0 014 0" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                </svg>
              </div>
              <p className="text-[13px] text-text-tertiary font-medium">No open issues</p>
              <p className="text-[11px] text-text-tertiary/50 mt-1">You're all caught up</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function SegmentedToggle<T extends string>({
  options,
  value,
  onChange,
}: {
  options: T[]
  value: T
  onChange: (v: T) => void
}) {
  return (
    <div className="flex glass rounded-lg p-1 gap-0.5">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-3.5 py-1.5 text-[11px] font-semibold rounded-lg transition-all duration-200 capitalize ${
            value === opt
              ? 'bg-accent text-white shadow-lg shadow-accent/20'
              : 'text-text-tertiary hover:text-text-secondary hover:bg-surface-alt'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

function IssueStateIcon({ state }: { state: string }) {
  const isOpen = state === 'open'
  return (
    <div className="mt-1 shrink-0 relative">
      {isOpen && <div className="absolute inset-0 rounded-full bg-success/30 blur-sm" />}
      <div className={`relative ${isOpen ? 'text-success' : 'text-accent'}`}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          {isOpen ? (
            <>
              <circle cx="8" cy="8" r="5.5" />
              <circle cx="8" cy="8" r="1.5" fill="currentColor" stroke="none" />
            </>
          ) : (
            <>
              <circle cx="8" cy="8" r="5.5" />
              <path d="M5.5 8l1.5 1.5 3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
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
