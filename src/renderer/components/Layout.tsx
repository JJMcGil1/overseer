import { ReactNode } from 'react'
import Sidebar from './Sidebar'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="h-screen flex bg-bg relative noise-overlay">
      {/* Mesh gradient background */}
      <div className="mesh-bg" />

      <Sidebar />
      <main className="flex-1 overflow-y-auto relative z-10">
        {/* Drag region over content area */}
        <div className="drag-region h-[52px] w-full absolute top-0 left-0 right-0 z-10 pointer-events-auto" />
        <div className="pt-16 px-10 pb-10 max-w-[1200px]">
          {children}
        </div>
      </main>
    </div>
  )
}
