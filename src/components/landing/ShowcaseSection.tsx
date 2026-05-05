'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronRight, Zap } from 'lucide-react'
import { ScrollReveal } from './ScrollReveal'

const paguyubanShowcase = [
  { nama: 'RT-05 Keputih', kota: 'Surabaya', anggota: 24, status: 'Perencanaan', kwp: 12.4, image: 'https://images.unsplash.com/photo-1592833159155-c62df1b65634?q=80&w=600&auto=format&fit=crop' },
  { nama: 'RT-03 Ciputat', kota: 'Tangerang', anggota: 18, status: 'Aktif', kwp: 9.6, image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?q=80&w=600&auto=format&fit=crop' },
  { nama: 'Blok C Perumnas', kota: 'Bandung', anggota: 32, status: 'Instalasi', kwp: 18.2, image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=600&auto=format&fit=crop' },
  { nama: 'RT-07 Tembalang', kota: 'Semarang', anggota: 15, status: 'Aktif', kwp: 7.8, image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=600&auto=format&fit=crop' },
  { nama: 'Gang Mawar No.1–12', kota: 'Yogyakarta', anggota: 12, status: 'Perencanaan', kwp: 5.5, image: 'https://images.unsplash.com/photo-1559302504-20a233b8fb32?q=80&w=600&auto=format&fit=crop' },
]

const StatusBadge = ({ status }: { status: string }) => {
  let colorClass = ''
  if (status === 'Aktif') colorClass = 'bg-emerald-100 text-emerald-700 border-emerald-200'
  else if (status === 'Instalasi') colorClass = 'bg-sky-100 text-sky-700 border-sky-200'
  else colorClass = 'bg-amber-100 text-amber-700 border-amber-200'

  return (
    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${colorClass} shadow-sm backdrop-blur-md`}>
      {status}
    </span>
  )
}

export default function ShowcaseSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-semibold tracking-widest text-sky-500 uppercase">
                Paguyuban
              </span>
              <h2 className="text-4xl font-bold text-gelar-dark mt-2">
                Komunitas yang Sudah Bergerak.
              </h2>
            </div>
            <Link
              href="/showcase"
              className="text-sky-600 text-sm font-semibold hover:text-sky-500 inline-flex items-center gap-1 group"
            >
              Semua Paguyuban
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </ScrollReveal>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-12 flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar -mx-6 px-6"
        >
          {paguyubanShowcase.map((item, index) => (
            <div
              key={index}
              className="snap-start shrink-0 w-[280px] md:w-[320px] group cursor-pointer hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="h-48 md:h-52 rounded-2xl overflow-hidden relative shadow-md">
                <Image
                  src={item.image}
                  alt={item.nama}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <StatusBadge status={item.status} />
                </div>
              </div>
              <div className="mt-4 px-1">
                <h3 className="text-lg font-bold text-gelar-dark group-hover:text-sky-600 transition-colors">
                  {item.nama}
                </h3>
                <p className="text-sm text-gelar-muted mt-1">
                  {item.kota} &middot; {item.anggota} anggota
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs text-gelar-body font-medium bg-gelar-surface px-3 py-2 rounded-lg border border-gelar-border">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span>Target: {item.kwp} kWp</span>
                </div>
              </div>
            </div>
          ))}
          {/* Fading edge hint for desktop */}
          <div className="shrink-0 w-6 snap-center md:hidden" />
        </motion.div>
      </div>
    </section>
  )
}
