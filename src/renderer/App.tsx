import { Routes, Route } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import Layout from './components/Layout'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import ReposPage from './pages/ReposPage'
import IssuesPage from './pages/IssuesPage'
import PullsPage from './pages/PullsPage'
import RepoDetailPage from './pages/RepoDetailPage'

export default function App() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-bg noise-overlay">
        <div className="mesh-bg" />
        <div className="relative z-10 flex flex-col items-center gap-4 animate-fade-in">
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-accent/20 blur-xl scale-150" />
            <div className="relative w-14 h-14 rounded-2xl glass flex items-center justify-center border border-accent/20">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-accent">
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
          <div className="flex items-center gap-3">
            <svg className="w-4 h-4 animate-spin text-accent" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.1" />
              <path d="M14.5 8a6.5 6.5 0 00-6.5-6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="text-[12px] text-text-tertiary font-medium">Initializing...</span>
          </div>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginPage />
  }

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/repos" element={<ReposPage />} />
        <Route path="/repos/:owner/:name" element={<RepoDetailPage />} />
        <Route path="/issues" element={<IssuesPage />} />
        <Route path="/pulls" element={<PullsPage />} />
      </Routes>
    </Layout>
  )
}
