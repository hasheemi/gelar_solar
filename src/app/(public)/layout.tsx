import { ReactNode } from 'react'
import Navbar from '@/components/landing/Navbar'
import PublicFooter from '@/components/landing/PublicFooter'

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-gelar-bg">
      <Navbar />
      <main className="flex-1 w-full relative">
        {children}
      </main>
      <PublicFooter />
    </div>
  )
}
