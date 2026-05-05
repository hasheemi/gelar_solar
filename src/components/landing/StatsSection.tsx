'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

function useCountUp(target: number, duration = 1500) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        const start = Date.now()
        const tick = () => {
          const elapsed = Date.now() - start
          const progress = Math.min(elapsed / duration, 1)
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3)
          setCount(Math.round(eased * target))
          if (progress < 1) {
            requestAnimationFrame(tick)
          }
        }
        requestAnimationFrame(tick)
        observer.disconnect()
      },
      { threshold: 0.5 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [target, duration])

  return { count, ref }
}

function CounterStat({ target, suffix = '', label }: { target: number; suffix?: string; label: string }) {
  const { count, ref } = useCountUp(target, 2000)
  return (
    <div ref={ref} className="flex flex-col items-center">
      <span className="text-4xl md:text-5xl font-bold text-white mb-3">
        {count}
        {suffix}
      </span>
      <span className="text-sm text-white/60 font-medium">{label}</span>
    </div>
  )
}

function StaticStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-4xl md:text-5xl font-bold text-white mb-3">
        {value}
      </span>
      <span className="text-sm text-white/60 font-medium">{label}</span>
    </div>
  )
}

export default function StatsSection() {
  return (
    <section className="py-20 bg-gelar-dark">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 text-center"
        >
          <CounterStat target={98} suffix=" MWp" label="PLTS Atap Terpasang Nasional" />
          <StaticStat value="3.600 MWp" label="Target PLTS Nasional 2025" />
          <StaticStat value="20–30%" label="Potensi Penghematan Biaya Kolektif" />
          <StaticStat value="4,5 kWh/m²" label="Rata-rata Radiasi Surya Indonesia/Hari" />
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-xs text-white/30 tracking-wide uppercase">
            Data: Kementerian ESDM 2023 & RUPTL PLN
          </p>
        </motion.div>
      </div>
    </section>
  )
}
