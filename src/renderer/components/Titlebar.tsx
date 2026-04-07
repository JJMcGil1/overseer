import { useLocation } from 'react-router-dom'

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/repos': 'Repositories',
  '/issues': 'Issues',
  '/pulls': 'Pull Requests',
}

export default function Titlebar() {
  const location = useLocation()

  const title =
    pageTitles[location.pathname] ||
    (location.pathname.startsWith('/repos/') ? 'Repository' : 'Overseer')

  return (
    <header className="drag-region fixed top-0 left-0 right-0 h-[38px] z-50 flex select-none">
      {/* Sidebar section — traffic lights live here */}
      <div className="w-[260px] shrink-0 border-r border-b border-border bg-bg/50 backdrop-blur-xl" />

      {/* Content section — page title + bottom border */}
      <div className="flex-1 flex items-center border-b border-border bg-bg/70 backdrop-blur-xl">
        <span className="ml-6 text-[12px] font-semibold text-text-secondary tracking-[-0.01em]">
          {title}
        </span>
      </div>
    </header>
  )
}
