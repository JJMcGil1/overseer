import { ReactNode } from 'react'
import Sidebar from './Sidebar'
import Titlebar from './Titlebar'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="h-screen flex bg-bg relative noise-overlay">
      {/* Mesh gradient background */}
      <div className="mesh-bg" />

      <Titlebar />
      <Sidebar />
      <main className="flex-1 overflow-y-auto relative z-10 pt-[38px]">
        <div className="pt-6 px-12 pb-12 max-w-[1200px]">
          {children}
        </div>
      </main>
    </div>
  )
}
