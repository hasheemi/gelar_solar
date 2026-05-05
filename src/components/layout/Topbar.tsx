'use client'

import { useState, useRef, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'
import { Bell, LayoutDashboard, Map, TrendingUp, Users, Home, Zap, User as UserIcon, LogOut, Settings, Sun, CheckCircle2 } from 'lucide-react'
import { useAuth } from '@/lib/auth-context'
import { auth } from '@/lib/firebase'
import { useNotifications } from '@/hooks/useNotifications'

export function Topbar() {
  const pathname = usePathname()
  const { user } = useAuth()
  const router = useRouter()
  const { notifs, unreadCount, markAsRead, markAllRead } = useNotifications(user?.uid)

  const [showNotifs, setShowNotifs] = useState(false)
  const notifRef = useRef<HTMLDivElement>(null)

  const koordinatorNav = [
    { label: 'Dashboard',  href: '/koordinator',            icon: LayoutDashboard },
    { label: 'Peta GIS',   href: '/koordinator/peta',       icon: Map },
    { label: 'Simulasi ROI', href: '/koordinator/roi',      icon: TrendingUp },
    { label: 'Koordinasi', href: '/koordinator/koordinasi', icon: Users },
  ]
  const wargaNav = [
    { label: 'Dashboard',  href: '/warga',                  icon: Home },
    { label: 'Perangkat',  href: '/warga/perangkat',        icon: Zap },
    { label: 'Status',     href: '/warga/paguyuban',        icon: Users },
    { label: 'Profil',     href: '/warga/profil',           icon: UserIcon },
  ]

  const navItems = user?.role === 'koordinator' ? koordinatorNav : wargaNav

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifs(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = async () => {
    await auth.signOut()
    document.cookie = "__session=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"
    router.push('/login')
  }

  const handleNotifClick = (id: string, read: boolean) => {
    if (!read) markAsRead(id)
    setShowNotifs(false)
  }

  if (!user) return null

  return (
    <header className="bg-white border-b border-gelar-border h-16 px-6 sticky top-0 z-50 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2 text-gelar-primaryDk font-display font-bold text-xl">
          <Sun className="w-6 h-6" />
          <span>GELAR</span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/koordinator' && item.href !== '/warga' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2
                  ${isActive ? 'bg-sky-100 text-sky-700' : 'text-gelar-muted hover:bg-sky-50'}`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative" ref={notifRef}>
          <button 
            onClick={() => setShowNotifs(!showNotifs)}
            className="relative p-2 text-gelar-muted hover:bg-sky-50 rounded-full transition-colors"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            )}
          </button>

          {showNotifs && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-lg border border-sky-100 overflow-hidden z-50">
              <div className="p-4 border-b border-sky-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="font-semibold text-slate-900">Notifikasi</h3>
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="text-xs text-sky-600 hover:text-sky-700 font-medium flex items-center gap-1">
                    <CheckCircle2 size={14} /> Tandai dibaca
                  </button>
                )}
              </div>
              <div className="max-h-[320px] overflow-y-auto">
                {notifs.length === 0 ? (
                  <div className="p-8 text-center text-slate-500 text-sm">
                    Belum ada notifikasi
                  </div>
                ) : (
                  notifs.map(n => (
                    <div 
                      key={n.id} 
                      onClick={() => handleNotifClick(n.id, n.read)}
                      className={`p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors ${!n.read ? 'bg-sky-50/30' : ''}`}
                    >
                      <div className="flex justify-between items-start mb-1">
                        <p className={`text-sm ${!n.read ? 'font-semibold text-slate-900' : 'font-medium text-slate-700'}`}>
                          {n.title}
                        </p>
                        {!n.read && <span className="w-2 h-2 rounded-full bg-sky-500 mt-1.5 shrink-0"></span>}
                      </div>
                      <p className="text-xs text-slate-500 line-clamp-2">{n.body}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
        
        <div className="flex items-center gap-3 pl-4 border-l border-gelar-border">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-medium text-gelar-dark">{user.nama}</div>
            <div className="text-xs text-gelar-muted capitalize">{user.role}</div>
          </div>
          <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
            {user.nama.charAt(0).toUpperCase()}
          </div>
          <button onClick={handleLogout} className="p-2 text-gelar-muted hover:text-red-500 hover:bg-red-50 rounded-full transition-colors ml-2">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}

