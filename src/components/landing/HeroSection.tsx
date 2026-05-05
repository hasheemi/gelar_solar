'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export default function HeroSection() {
  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  }

  const scrollToHowItWorks = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const elem = document.getElementById('how-it-works')
    if (elem) {
      window.scrollTo({
        top: elem.offsetTop - 80, // Offset for navbar
        behavior: 'smooth',
      })
    }
  }

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center bg-sky-900">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-900 to-slate-900 z-0" />
        <Image
          src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=2072&auto=format&fit=crop"
          alt="Panel surya di atas atap rumah di Indonesia"
          fill
          className="object-cover opacity-40 mix-blend-overlay"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent z-10" />
        {/* Animated blob */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl animate-pulse mix-blend-screen z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-16 pt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200 text-sm font-medium mb-6">
            <span>🌞</span> Platform Energi Surya Komunitas
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[80px] font-bold text-white leading-[1.05] tracking-tight font-display text-balance"
          >
            Wujudkan <br />
            Panel Surya <br />
            Bersama.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-white/80 max-w-lg mt-6 leading-relaxed text-balance"
          >
            GELAR membantu komunitas RT/RW merencanakan, mengkalkulasi, dan mengadakan panel surya secara kolektif — lebih akurat, lebih hemat, lebih mudah.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/register"
              className="bg-sky-500 hover:bg-sky-400 text-white rounded-full px-8 py-4 font-semibold text-base shadow-lg shadow-sky-500/30 transition-all hover:scale-[1.02]"
            >
              Mulai Sekarang
            </Link>
            <a
              href="#how-it-works"
              onClick={scrollToHowItWorks}
              className="border border-white/40 text-white hover:bg-white/10 rounded-full px-8 py-4 font-semibold text-base transition-all"
            >
              Pelajari Lebih Lanjut
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Stats Row (Desktop Only) */}
      <div className="absolute bottom-12 left-0 right-0 px-16 hidden md:flex items-center gap-12 z-20 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-col"
        >
          <span className="text-xl font-bold text-white">4.5–5.1 kWh/m²</span>
          <span className="text-sm text-white/60">Radiasi surya Indonesia/hari</span>
        </motion.div>
        <div className="h-10 w-px bg-white/20" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="flex flex-col"
        >
          <span className="text-xl font-bold text-white">98 MWp</span>
          <span className="text-sm text-white/60">PLTS atap terpasang (2023)</span>
        </motion.div>
        <div className="h-10 w-px bg-white/20" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-col"
        >
          <span className="text-xl font-bold text-white">3.600 MWp</span>
          <span className="text-sm text-white/60">Target PLTS nasional 2025</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
      >
        <a href="#how-it-works" onClick={scrollToHowItWorks} className="text-white/60 hover:text-white transition-colors" aria-label="Scroll down">
          <ArrowDown className="w-6 h-6 animate-bounce" />
        </a>
      </motion.div>
    </section>
  )
}
