'use client'

import { useState } from 'react'
import { Topbar } from '@/components/layout/Topbar'
import { Sidebar } from '@/components/layout/Sidebar'
import { AuthProvider } from '@/lib/auth-context'
import { Menu } from 'lucide-react'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <AuthProvider>
      <div className="min-h-screen bg-gelar-bg flex flex-col">
        <Topbar />
        
        {/* Mobile Sidebar Trigger (only visible when < lg and inside topbar area normally, but we can put a fab or header button. For now we use Topbar which is responsive, wait, Topbar doesn't have the hamburger. Let's add a fixed button for mobile. ) */}
        <button 
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden fixed bottom-6 right-6 z-40 bg-sky-500 text-white p-3 rounded-full shadow-lg"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div className="flex flex-1 overflow-hidden">
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <main className="flex-1 max-w-[1280px] w-full mx-auto p-4 sm:p-6 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </AuthProvider>
  )
}
