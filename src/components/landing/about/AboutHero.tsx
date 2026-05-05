'use client'

import { motion } from 'framer-motion'

export default function AboutHero() {
  return (
    <section className="pt-32 pb-20 bg-gelar-dark min-h-[60vh] relative overflow-hidden flex items-center justify-center">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sky-500/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 flex flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sky-400 text-sm font-semibold tracking-widest uppercase mb-4"
        >
          Tentang GELAR
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-white leading-[1.05] text-balance"
        >
          Gerakan Energi<br className="hidden md:block"/> Lokal, Aksi Nyata.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-white/70 max-w-2xl mt-6 leading-relaxed text-balance"
        >
          GELAR lahir dari keprihatinan sederhana: Indonesia punya potensi surya terbesar di dunia, tapi instalasi panel surya masih sangat lambat. Kami percaya komunitas adalah kunci perubahannya.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden shadow-2xl"
        >
          <div className="bg-gelar-dark/90 backdrop-blur-md py-8 px-6 flex flex-col items-center justify-center text-center transition-colors hover:bg-gelar-dark">
            <span className="text-sm md:text-base font-semibold text-white mb-2">Institut Teknologi Sepuluh Nopember</span>
            <span className="text-xs text-white/40 tracking-wider uppercase">Asal Tim</span>
          </div>
          <div className="bg-gelar-dark/90 backdrop-blur-md py-8 px-6 flex flex-col items-center justify-center text-center transition-colors hover:bg-gelar-dark">
            <span className="text-2xl md:text-3xl font-bold text-white mb-2">4 Orang</span>
            <span className="text-xs text-white/40 tracking-wider uppercase">Anggota Tim GenSos</span>
          </div>
          <div className="bg-gelar-dark/90 backdrop-blur-md py-8 px-6 flex flex-col items-center justify-center text-center transition-colors hover:bg-gelar-dark">
            <span className="text-2xl md:text-3xl font-bold text-sky-400 mb-2">IYREF 2026</span>
            <span className="text-xs text-white/40 tracking-wider uppercase">Konteks Kompetisi</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
