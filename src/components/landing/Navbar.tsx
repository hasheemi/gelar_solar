'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Sun } from 'lucide-react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', handler, { passive: true })
    // Initial check
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Tentang', path: '/about' },
    { name: 'Cara Kerja', path: '/#how-it-works' },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-sky-100 text-gelar-dark py-3 shadow-sm'
          : 'bg-transparent border-transparent text-white py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 z-50">
          <Sun className="w-6 h-6 text-amber-400" fill="currentColor" />
          <span className={`text-xl font-bold tracking-tight ${scrolled ? 'text-sky-600' : 'text-white'}`}>
            GELAR
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.path || (link.path.includes('#') && pathname === '/')
            return (
              <Link
                key={link.name}
                href={link.path}
                className={`text-sm font-medium transition-colors duration-150 ${
                  scrolled
                    ? isActive
                      ? 'text-sky-600'
                      : 'text-slate-600 hover:text-sky-600'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            )
          })}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center">
          <Link
            href="/login"
            className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-200 hover:scale-[1.03] ${
              scrolled
                ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20 hover:bg-sky-400'
                : 'bg-white text-gelar-dark shadow-md hover:bg-white/90'
            }`}
          >
            Masuk / Daftar
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden z-50 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <X className={`w-6 h-6 ${scrolled || mobileMenuOpen ? 'text-gelar-dark' : 'text-white'}`} />
          ) : (
            <Menu className={`w-6 h-6 ${scrolled ? 'text-gelar-dark' : 'text-white'}`} />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 bg-white z-40 flex flex-col pt-24 px-6 md:hidden transition-transform duration-300 ease-in-out ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <nav className="flex flex-col gap-6 text-lg font-semibold text-gelar-dark">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-sky-100 pb-4"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/login"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 bg-sky-500 text-white text-center rounded-xl py-3 shadow-md"
          >
            Masuk / Daftar
          </Link>
        </nav>
      </div>
    </header>
  )
}
