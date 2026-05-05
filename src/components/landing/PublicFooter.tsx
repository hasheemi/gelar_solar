import Link from 'next/link'
import { Sun } from 'lucide-react'

export default function PublicFooter() {
  return (
    <footer className="bg-gelar-dark text-white pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 inline-flex">
              <Sun className="w-7 h-7 text-amber-400" fill="currentColor" />
              <span className="text-2xl font-bold tracking-tight text-white">GELAR</span>
            </Link>
            <p className="text-sm text-white/50 mt-4 leading-relaxed pr-4">
              Platform komunitas perencanaan panel surya berbasis data. Mempercepat transisi energi lokal di Indonesia.
            </p>
            <div className="mt-6 flex gap-2">
              <span className="text-xs border border-white/20 rounded-full px-3 py-1 font-medium bg-white/5" title="Sustainable Development Goal 7: Affordable and Clean Energy">
                SDG 7
              </span>
              <span className="text-xs border border-white/20 rounded-full px-3 py-1 font-medium bg-white/5" title="Sustainable Development Goal 11: Sustainable Cities and Communities">
                SDG 11
              </span>
            </div>
          </div>

          {/* Menu Col */}
          <div className="col-span-1 md:col-span-1 md:pl-8">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-6">Platform</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-sm text-white/60 hover:text-white transition-colors">Beranda</Link></li>
              <li><Link href="/about" className="text-sm text-white/60 hover:text-white transition-colors">Tentang</Link></li>
              <li><Link href="/#how-it-works" className="text-sm text-white/60 hover:text-white transition-colors">Cara Kerja</Link></li>
            </ul>
          </div>

          {/* Account Col */}
          <div className="col-span-1 md:col-span-1">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-6">Akun</h4>
            <ul className="space-y-4">
              <li><Link href="/register?role=koordinator" className="text-sm text-white/60 hover:text-white transition-colors">Daftar Koordinator</Link></li>
              <li><Link href="/register?role=warga" className="text-sm text-white/60 hover:text-white transition-colors">Daftar Warga</Link></li>
              <li><Link href="/login" className="text-sm text-white/60 hover:text-white transition-colors">Masuk</Link></li>
            </ul>
          </div>

          {/* Info Col */}
          <div className="col-span-1 md:col-span-1">
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-6">Info</h4>
            <div className="space-y-4 text-sm text-white/60">
              <p>Institut Teknologi Sepuluh Nopember, Surabaya</p>
              <p>Tim GenSos — IYREF 2026</p>
              <div className="pt-2 flex flex-col gap-3">
                <Link href="#" className="hover:text-white transition-colors">Kebijakan Privasi</Link>
                <Link href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</Link>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/30">
          <p>© 2026 GELAR — GenSos Team</p>
          <p>Dibangun untuk IYREF Hackathon 2026</p>
        </div>
      </div>
    </footer>
  )
}
