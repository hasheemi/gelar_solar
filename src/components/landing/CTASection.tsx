'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ScrollReveal } from './ScrollReveal'

export default function CTASection() {
  return (
    <section className="py-24 bg-gelar-dark relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute -right-32 -top-20 w-96 h-96 bg-sky-700/20 rounded-full blur-3xl" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <ScrollReveal>
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight text-balance">
            Mulai Gerakan Energi Surya di RT/RW Anda Hari Ini.
          </h2>
          <p className="text-lg text-white/70 mt-6 leading-relaxed text-balance">
            Daftarkan komunitas Anda sekarang — gratis, tanpa instalasi,
            langsung bisa simulasi ROI dalam 5 menit.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2} direction="up">
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/register?role=koordinator"
              className="w-full sm:w-auto bg-sky-500 hover:bg-sky-400 text-white rounded-full px-8 py-4 font-semibold text-base shadow-xl shadow-sky-500/20 transition-all hover:scale-[1.02] text-center"
            >
              Daftar sebagai Koordinator
            </Link>
            <Link
              href="/register?role=warga"
              className="w-full sm:w-auto border border-white/30 text-white hover:bg-white/10 rounded-full px-8 py-4 font-semibold text-base transition-all text-center"
            >
              Bergabung sebagai Warga
            </Link>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="mt-12 flex flex-wrap gap-6 justify-center items-center">
            <div className="flex items-center gap-2">
              <span className="text-lg">🔒</span>
              <span className="text-xs text-white/50 font-medium tracking-wide">Gratis selamanya</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">⚡</span>
              <span className="text-xs text-white/50 font-medium tracking-wide">Tanpa instalasi teknis</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">📊</span>
              <span className="text-xs text-white/50 font-medium tracking-wide">Data pribadi aman</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
