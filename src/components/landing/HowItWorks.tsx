'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const steps = [
  {
    no: '01',
    title: 'Buat atau Bergabung ke Paguyuban',
    desc: 'Koordinator wilayah membuat paguyuban digital untuk RT/RW dan membagikan kode undangan ke warga. Hanya butuh 2 menit.',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=800&auto=format&fit=crop',
  },
  {
    no: '02',
    title: 'Input Data Perangkat & Konsumsi Daya',
    desc: 'Setiap warga menginput daftar perangkat elektronik dan jam pemakaian. Sistem otomatis menghitung kebutuhan energi harian.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop',
  },
  {
    no: '03',
    title: 'Koordinator Analisis & Simulasi ROI',
    desc: 'Dashboard agregat menampilkan total kebutuhan kolektif, peta GIS konsumsi, dan simulasi ROI — break-even point, penghematan per bulan.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop',
  },
  {
    no: '04',
    title: 'Pengadaan Kolektif & Instalasi Panel',
    desc: 'Koordinasi dengan vendor panel surya lokal dan pengajuan net metering ke PLN dilakukan secara kolektif untuk efisiensi maksimal.',
    image: 'https://images.unsplash.com/photo-1509391366360-1f9509eeb1e3?q=80&w=800&auto=format&fit=crop',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-gelar-bg scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="max-w-md"
        >
          <span className="text-xs font-semibold tracking-widest text-sky-500 uppercase">
            Step by Step
          </span>
          <h2 className="text-4xl font-bold text-gelar-dark mt-4 leading-tight text-balance">
            Pasang Panel Surya dalam Empat Langkah.
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.no}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="flex flex-col relative group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div
                  className={`flex items-center justify-center flex-shrink-0 ${
                    step.no === '04'
                      ? 'w-10 h-10 rounded-full bg-sky-500 text-white font-bold shadow-lg shadow-sky-500/30'
                      : 'text-2xl font-bold text-slate-300'
                  }`}
                >
                  {step.no}
                </div>
                <h3 className="text-xl font-bold text-gelar-dark group-hover:text-sky-600 transition-colors">
                  {step.title}
                </h3>
              </div>
              <p className="text-gelar-body leading-relaxed mb-6 pl-14">
                {step.desc}
              </p>
              <div className="relative w-full h-56 lg:h-64 rounded-2xl overflow-hidden mt-auto">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {step.no === '04' && (
                  <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-3 shadow-xl">
                    <p className="text-sm font-bold text-green-600">20–30% lebih hemat</p>
                    <p className="text-xs text-gelar-muted">vs. instalasi mandiri</p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
