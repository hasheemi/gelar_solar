'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { LayoutDashboard, Map, TrendingUp, Users, Home, Zap, User as UserIcon, LogOut, Sun, X } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { auth } from '@/lib/firebase'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()
  const { user } = useAuth()

  const koordinatorNav = [
    { label: 'Dashboard',  href: '/koordinator',            icon: LayoutDashboard },
    { label: 'Peta GIS',   href: '/koordinator/peta',       icon: Map },
    { label: 'Simulasi ROI', href: '/koordinator/roi',      icon: TrendingUp },
    { label: 'Koordinasi', href: '/koordinator/koordinasi', icon: Users },
  ]
  const wargaNav = [
    { label: 'Dashboard',  href: '/warga',                  icon: Home },
    { label: 'Perangkat',  href: '/warga/perangkat',        icon: Zap },
    { label: 'Profil',     href: '/warga/profil',           icon: UserIcon },
  ]

  const navItems = user?.role === 'koordinator' ? koordinatorNav : wargaNav

  if (!user) return null

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Content */}
      <aside className={`fixed top-0 left-0 h-full bg-white w-64 shadow-lg z-50 transform transition-transform duration-300 ease-in-out flex flex-col
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:shadow-none lg:border-r lg:border-gelar-border`}
      >
        <div className="flex items-center justify-between p-6 border-b border-gelar-border lg:hidden">
          <Link href="/" className="flex items-center gap-2 text-gelar-primaryDk font-display font-bold text-xl">
            <Sun className="w-6 h-6" />
            <span>GELAR</span>
          </Link>
          <button onClick={onClose} className="text-gelar-muted hover:text-gelar-dark">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 pb-2 border-b border-gelar-border">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-lg">
              {user.nama.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="text-sm font-bold text-gelar-dark">{user.nama}</div>
              <div className="text-xs text-gelar-muted capitalize mt-1 px-2 py-0.5 bg-sky-50 rounded-full inline-block">
                {user.role}
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/koordinator' && item.href !== '/warga' && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => onClose()}
                  className={`flex items-center gap-3 px-6 py-3 transition-colors text-sm font-medium
                    ${isActive 
                      ? 'bg-sky-50 border-l-2 border-sky-500 text-sky-700' 
                      : 'text-slate-600 hover:bg-sky-50 border-l-2 border-transparent'
                    }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? 'text-sky-500' : 'text-slate-400'}`} />
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-gelar-border">
          <button 
            onClick={() => auth.signOut()}
            className="flex items-center gap-3 px-4 py-2 w-full text-left text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Keluar
          </button>
        </div>
      </aside>
    </>
  )
}
