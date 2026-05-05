'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { ScrollReveal } from './ScrollReveal'

const testimonials = [
  {
    komunitas: 'RT-05 Keputih, Surabaya',
    no: '01',
    quote: 'Awalnya kami ragu soal biaya. Setelah pakai GELAR, kami lihat langsung bahwa beli bareng bisa hemat hampir 25% dibanding pasang sendiri-sendiri.',
    nama: 'Budi Santoso',
    peran: 'Koordinator RT-05',
    initial: 'B'
  },
  {
    komunitas: 'Blok C Perumnas, Bandung',
    no: '02',
    quote: 'Fitur peta GIS-nya sangat membantu. Kami bisa lihat rumah mana yang konsumsinya tinggi dan perlu panel lebih besar. Data jadi dasar negosiasi yang kuat.',
    nama: 'Dewi Anggraini',
    peran: 'Ketua RW-03',
    initial: 'D'
  },
  {
    komunitas: 'RT-07 Tembalang, Semarang',
    no: '03',
    quote: 'Proses dari input data sampai dapat rekomendasi kapasitas panel cuma butuh 3 hari. Vendor yang kami hubungi pun terkesan dengan laporan yang kami generate.',
    nama: 'Hendra Prabowo',
    peran: 'Warga & Pengguna Aktif',
    initial: 'H'
  },
]

export default function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-24 bg-gelar-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12 relative">
            <span className="text-xs font-semibold tracking-widest text-sky-500 uppercase">
              Testimonial
            </span>
            <h2 className="text-4xl font-bold text-gelar-dark mt-2">
              Dipercaya Komunitas di Berbagai Kota.
            </h2>
            
            {/* Mobile Nav */}
            <div className="flex md:hidden justify-center gap-4 mt-6">
              <button onClick={prevSlide} className="p-2 rounded-full bg-white shadow hover:bg-sky-50 text-sky-600 transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button onClick={nextSlide} className="p-2 rounded-full bg-white shadow hover:bg-sky-50 text-sky-600 transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-3 gap-6 items-stretch">
          {testimonials.map((testi, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.15}>
              <div className="bg-white rounded-3xl p-8 border border-sky-100 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full flex flex-col relative">
                <Quote className="absolute top-8 right-8 w-8 h-8 text-sky-50 opacity-50 rotate-180" />
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-xs font-medium text-gelar-faint">{testi.no}</span>
                  <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-lg">
                    {testi.komunitas.charAt(0)}
                  </div>
                  <span className="text-sm font-semibold text-gelar-dark line-clamp-1">{testi.komunitas}</span>
                </div>
                <div className="h-px bg-sky-50 w-full mb-6" />
                <p className="text-sm md:text-base text-gelar-body leading-relaxed italic flex-1 mb-8">
                  &quot;{testi.quote}&quot;
                </p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold">
                    {testi.initial}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gelar-dark">{testi.nama}</p>
                    <p className="text-xs text-gelar-muted">{testi.peran}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Mobile Carousel */}
        <div className="md:hidden relative mt-8 h-[380px] w-full">
          <AnimatePresence initial={false} custom={currentIndex}>
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute inset-0"
            >
              <div className="bg-white rounded-3xl p-6 border border-sky-100 shadow-lg h-full flex flex-col relative">
                <Quote className="absolute top-6 right-6 w-8 h-8 text-sky-50 opacity-50 rotate-180" />
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-xs font-medium text-gelar-faint">{testimonials[currentIndex].no}</span>
                  <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-lg">
                    {testimonials[currentIndex].komunitas.charAt(0)}
                  </div>
                  <span className="text-sm font-semibold text-gelar-dark pr-8">{testimonials[currentIndex].komunitas}</span>
                </div>
                <div className="h-px bg-sky-50 w-full mb-5" />
                <p className="text-sm text-gelar-body leading-relaxed italic flex-1 mb-6">
                  &quot;{testimonials[currentIndex].quote}&quot;
                </p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-8 h-8 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold">
                    {testimonials[currentIndex].initial}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gelar-dark">{testimonials[currentIndex].nama}</p>
                    <p className="text-xs text-gelar-muted">{testimonials[currentIndex].peran}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
