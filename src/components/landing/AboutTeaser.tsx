'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { ScrollReveal } from './ScrollReveal'

export default function AboutTeaser() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="flex flex-col items-start">
            <span className="text-xs font-semibold tracking-widest text-sky-500 uppercase">
              Tentang GELAR
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gelar-dark max-w-3xl leading-tight mt-4 text-balance">
              GELAR adalah platform komunitas yang mengubah cara warga Indonesia beralih ke energi surya.
            </h2>
            <p className="text-lg text-gelar-body max-w-2xl mt-6 leading-relaxed">
              Kami percaya transisi energi bukan hanya urusan pemerintah atau korporasi.
              Dengan data konsumsi yang tepat dan koordinasi kolektif, setiap RT/RW
              bisa memasang panel surya lebih cerdas dan lebih hemat.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2} direction="up">
          <div className="mt-16 flex flex-col md:flex-row gap-6 md:gap-4 items-center justify-center lg:justify-start">
            <div className="relative w-64 h-48 md:w-72 md:h-56 rounded-3xl overflow-hidden shadow-2xl rotate-[-3deg] hover:rotate-0 transition-transform duration-300 z-10">
              <Image
                src="https://images.unsplash.com/photo-1592833159057-6901c9a63318?q=80&w=800&auto=format&fit=crop"
                alt="Panel surya atap"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative w-72 h-56 md:w-80 md:h-64 rounded-3xl overflow-hidden shadow-2xl rotate-[2deg] hover:rotate-0 transition-transform duration-300 z-20 md:-ml-8 md:mt-12">
              <Image
                src="https://images.unsplash.com/photo-1529156069898-49953eb1b5ce?q=80&w=800&auto=format&fit=crop"
                alt="Komunitas warga"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative w-56 h-44 md:w-64 md:h-48 rounded-3xl overflow-hidden shadow-2xl rotate-[-2deg] hover:rotate-0 transition-transform duration-300 z-10 md:-ml-8">
              <Image
                src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=800&auto=format&fit=crop"
                alt="Instalasi panel surya"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <Link
            href="/about"
            className="text-sky-600 font-semibold hover:text-sky-500 mt-12 inline-flex items-center gap-2 group transition-colors"
          >
            Selengkapnya tentang kami
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </ScrollReveal>
      </div>
    </section>
  )
}
