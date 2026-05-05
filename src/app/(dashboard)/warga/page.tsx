'use client'

import React, { useMemo } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Zap, Sun, Wallet, Users, ArrowRight, MapPin, ClipboardList, CheckCircle2 } from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'
import { StatCard } from '@/components/dashboard/StatCard'
import { DonutCard } from '@/components/dashboard/DonutCard'
import { ROIPersonalCard } from '@/components/warga/ROIPersonalCard'
import { useAuth } from '@/lib/auth-context'
import { useWarga } from '@/hooks/useWarga'
import { usePaguyuban } from '@/hooks/usePaguyuban'
import { useROIPersonal } from '@/hooks/useROIPersonal'
import { formatRupiah } from '@/lib/calculations'
import { SkeletonCard } from '@/components/ui/SkeletonCard'

const CATEGORY_COLORS = {
  pendingin: '#0ea5e9',    // sky-500
  pencahayaan: '#38bdf8',  // sky-400
  elektronik: '#0284c7',   // sky-600
  pompa: '#7dd3fc',        // sky-300
  lainnya: '#e0f2fe',      // sky-100
}

const CATEGORY_LABELS = {
  pendingin: 'Pendingin',
  pencahayaan: 'Pencahayaan',
  elektronik: 'Elektronik',
  pompa: 'Pompa Air',
  lainnya: 'Lainnya',
}

export default function WargaDashboardPage() {
  const { user } = useAuth()
  const { data: wargaData, loading: loadingWarga, konsumsiHarian, kwpRekomendasi } = useWarga(user?.uid)
  const { paguyuban, anggota, loading: loadingPaguyuban } = usePaguyuban(wargaData?.paguyubanId)

  const roiData = useROIPersonal({ perangkat: wargaData?.perangkat || [] })

  const loading = loadingWarga || loadingPaguyuban

  // Derived Data
  const isDataLengkap = wargaData && wargaData.perangkat.length > 0 && wargaData.lokasi !== null
  const totalAnggota = paguyuban?.targetAnggota || anggota.length || 1
  const anggotaWithData = anggota.filter(a => a.perangkat && a.perangkat.length > 0).length
  const progressDataPct = Math.round((anggotaWithData / totalAnggota) * 100)

  // Donut chart data
  const donutData = useMemo(() => {
    if (!wargaData?.perangkat) return []
    const sums: Record<string, number> = {
      pendingin: 0, pencahayaan: 0, elektronik: 0, pompa: 0, lainnya: 0
    }
    wargaData.perangkat.forEach(p => {
      const kwh = (p.dayaWatt * p.jamPerHari * p.jumlahUnit) / 1000
      sums[p.kategori] += kwh
    })
    return Object.keys(sums)
      .filter(k => sums[k] > 0)
      .map(k => ({
        name: CATEGORY_LABELS[k as keyof typeof CATEGORY_LABELS],
        value: sums[k],
        color: CATEGORY_COLORS[k as keyof typeof CATEGORY_COLORS]
      }))
  }, [wargaData])

  // Top 5 Devices
  const topDevices = useMemo(() => {
    if (!wargaData?.perangkat) return []
    return [...wargaData.perangkat]
      .sort((a, b) => ((b.dayaWatt * b.jamPerHari * b.jumlahUnit) / 1000) - ((a.dayaWatt * a.jamPerHari * a.jumlahUnit) / 1000))
      .slice(0, 5)
  }, [wargaData])

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-16 bg-slate-100 rounded-xl animate-pulse max-w-sm"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <SkeletonCard variant="custom" className="h-[120px]" />
          <SkeletonCard variant="custom" className="h-[120px]" />
          <SkeletonCard variant="custom" className="h-[120px]" />
          <SkeletonCard variant="custom" className="h-[120px]" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5"><SkeletonCard variant="custom" className="h-[300px]" /></div>
          <div className="md:col-span-7"><SkeletonCard variant="custom" className="h-[300px]" /></div>
        </div>
      </div>
    )
  }

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08 } }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={containerVariants}
      className="space-y-6"
    >
      <PageHeader
        title={`Halo, ${user?.nama || 'Warga'}`}
        subtitle={paguyuban ? `${paguyuban.nama} · ${paguyuban.wilayah}` : 'Belum tergabung paguyuban'}
        actions={
          isDataLengkap ? (
            <div className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
              <CheckCircle2 size={14} /> Data Lengkap
            </div>
          ) : (
            <div className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-semibold">
              Belum Lengkap
            </div>
          )
        }
      />

      {/* Onboarding Banner */}
      {!isDataLengkap && (
        <motion.div variants={itemVariants} className="bg-amber-50 border border-amber-200 rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
          <div>
            <h3 className="text-amber-800 font-semibold mb-1">Lengkapi Data Anda</h3>
            <p className="text-amber-700/80 text-sm">Data konsumsi dan lokasi diperlukan untuk simulasi net metering kolektif.</p>
            <div className="flex gap-4 mt-3 text-xs font-medium text-amber-700">
              <div className="flex items-center gap-1">
                {wargaData?.lokasi ? <CheckCircle2 size={14} className="text-emerald-500" /> : <MapPin size={14} className="opacity-50" />}
                Pin Lokasi
              </div>
              <div className="flex items-center gap-1">
                {(wargaData?.perangkat?.length || 0) > 0 ? <CheckCircle2 size={14} className="text-emerald-500" /> : <ClipboardList size={14} className="opacity-50" />}
                Data Perangkat
              </div>
            </div>
          </div>
          <Link href={wargaData?.lokasi ? "/warga/perangkat" : "/warga/profil"}>
            <button className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition-colors whitespace-nowrap">
              Mulai Isi Data →
            </button>
          </Link>
        </motion.div>
      )}

      {/* Row 1 — 4-col stat */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={<Zap size={20} />} label="Konsumsi Harian" value={konsumsiHarian.toFixed(1)} unit="kWh" />
        <StatCard icon={<Sun size={20} />} label="Panel Direkomendasikan" value={kwpRekomendasi.toFixed(2)} unit="kWp" />
        <StatCard icon={<Wallet size={20} />} label="Penghematan Est." value={formatRupiah(roiData.penghematanBulan)} unit="/bulan" />
        <StatCard icon={<Users size={20} />} label="Progres Paguyuban" value={progressDataPct} unit="% data masuk" />
      </motion.div>

      {/* Row 2 — 5+7 grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-5">
          <DonutCard 
            title="Komposisi Konsumsi" 
            data={donutData} 
            totalValue={konsumsiHarian.toFixed(1)} 
            totalLabel="kWh/hari"
          />
        </motion.div>
        <motion.div variants={itemVariants} className="lg:col-span-7">
          <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6 flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-base font-semibold text-slate-900">Perangkat Aktif</h3>
              <Link href="/warga/perangkat" className="text-xs font-semibold text-sky-600 hover:text-sky-700 bg-sky-50 px-3 py-1.5 rounded-lg transition-colors">
                Kelola Perangkat →
              </Link>
            </div>
            
            <div className="flex-1">
              {topDevices.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 py-8">
                  <ClipboardList size={32} className="mb-3 opacity-50" />
                  <p className="text-sm">Belum ada perangkat terdaftar</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {topDevices.map((p) => {
                    const kwh = (p.dayaWatt * p.jamPerHari * p.jumlahUnit) / 1000
                    return (
                      <div key={p.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                            {p.kategori === 'pendingin' && <Zap size={18} />}
                            {p.kategori !== 'pendingin' && <Zap size={18} />} {/* Ideally use category icon map */}
                          </div>
                          <div>
                            <p className="font-medium text-slate-900 text-sm">{p.nama}</p>
                            <p className="text-xs text-slate-500">{p.dayaWatt}W × {p.jamPerHari}j ({p.jumlahUnit} unit)</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-sky-700">{kwh.toFixed(2)}</p>
                          <p className="text-[10px] text-slate-400 font-medium">kWh/hari</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Row 3 — 6+6 grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-6">
          <ROIPersonalCard 
            breakEvenMandiri={roiData.breakEvenMandiri}
            breakEvenKolektif={roiData.breakEvenKolektif}
            selisih={roiData.selisih}
            chartData={roiData.chartData}
          />
        </motion.div>
        
        <motion.div variants={itemVariants} className="lg:col-span-6">
          <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6 h-full flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-base font-semibold text-slate-900">Status Paguyuban</h3>
                <p className="text-xs text-slate-500 mt-1">{paguyuban?.nama}</p>
              </div>
              <div className="bg-sky-50 text-sky-700 text-xs font-semibold px-3 py-1 rounded-full">
                Pengumpulan Data
              </div>
            </div>

            <div className="space-y-6 flex-1">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-slate-700">Warga Terkumpul</span>
                  <span className="text-slate-500">{anggotaWithData} / {totalAnggota}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-sky-500 h-2 rounded-full transition-all" style={{ width: `${progressDataPct}%` }}></div>
                </div>
              </div>

              <div className="relative border-l border-sky-200 ml-2 space-y-4">
                <div className="relative">
                  <div className="absolute -left-[17px] bg-white p-1 rounded-full"><CheckCircle2 className="text-sky-500 bg-white" size={18} /></div>
                  <div className="pl-5">
                    <h4 className="font-medium text-slate-900 text-xs">Paguyuban Dibuat</h4>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -left-[17px] bg-white p-1 rounded-full"><div className="w-3.5 h-3.5 rounded-full bg-sky-500 border-2 border-white shadow-[0_0_0_2px_#bae6fd]"></div></div>
                  <div className="pl-5">
                    <h4 className="font-medium text-sky-700 text-xs">Pengumpulan Data</h4>
                    <p className="text-[10px] text-sky-600 mt-0.5">Sedang berlangsung</p>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -left-[17px] bg-white p-1 rounded-full"><div className="w-3 h-3 rounded-full bg-slate-200 ml-[1px]"></div></div>
                  <div className="pl-5">
                    <h4 className="font-medium text-slate-400 text-xs">Negosiasi Vendor</h4>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-sky-100 flex justify-end">
              <Link href="/warga/paguyuban" className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1 group">
                Lihat Detail <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
