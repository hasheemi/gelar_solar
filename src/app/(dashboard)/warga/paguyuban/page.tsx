'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Circle, Upload, MapPin, ClipboardList, Send, FileText } from 'lucide-react'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/lib/auth-context'
import { useWarga } from '@/hooks/useWarga'
import { usePaguyuban } from '@/hooks/usePaguyuban'
import { hitungKonsumsiHarian, hitungKwpRekomendasi } from '@/lib/calculations'
import { SkeletonCard } from '@/components/ui/SkeletonCard'

export default function WargaPaguyubanPage() {
  const [activeTab, setActiveTab] = useState<'progres' | 'netmetering'>('progres')
  const { user } = useAuth()
  const { data: wargaData, loading: loadingWarga, updateProfil } = useWarga(user?.uid)
  const { paguyuban, anggota, loading: loadingPaguyuban } = usePaguyuban(wargaData?.paguyubanId)

  if (loadingWarga || loadingPaguyuban) {
    return (
      <div className="space-y-6">
        <div className="h-16 bg-slate-100 rounded-xl animate-pulse max-w-sm"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SkeletonCard variant="custom" className="h-[300px]" />
          <SkeletonCard variant="custom" className="h-[300px]" />
        </div>
      </div>
    )
  }

  // Calculate stats
  const totalAnggota = paguyuban?.targetAnggota || anggota.length || 1
  const anggotaWithData = anggota.filter(a => a.perangkat && a.perangkat.length > 0).length
  const anggotaWithLocation = anggota.filter(a => a.lokasi !== null).length
  
  const totalKwh = anggota.reduce((acc, a) => acc + hitungKonsumsiHarian(a.perangkat || []), 0)
  const totalKwpReq = anggota.reduce((acc, a) => acc + hitungKwpRekomendasi(hitungKonsumsiHarian(a.perangkat || [])), 0)

  const progressDataPct = Math.round((anggotaWithData / totalAnggota) * 100)
  const progressLocPct = Math.round((anggotaWithLocation / totalAnggota) * 100)

  // Document checklist state (mocked or from wargaData)
  // For MVP, we will simulate the UI
  const isKtpReady = false
  const isSpjbtlReady = false

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="space-y-6"
    >
      <PageHeader title="Status Paguyuban" />

      {/* Tabs */}
      <div className="flex space-x-2 border-b border-sky-100 mb-6">
        <button
          onClick={() => setActiveTab('progres')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'progres' 
              ? 'border-sky-500 text-sky-600' 
              : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
          }`}
        >
          Progres Bersama
        </button>
        <button
          onClick={() => setActiveTab('netmetering')}
          className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
            activeTab === 'netmetering' 
              ? 'border-sky-500 text-sky-600' 
              : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
          }`}
        >
          Net Metering Saya
        </button>
      </div>

      {activeTab === 'progres' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-8 space-y-6">
            <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-6">Progress Anggota</h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700 flex items-center gap-2"><ClipboardList size={16} className="text-sky-500"/> Input Data Perangkat</span>
                    <span className="text-slate-500">{anggotaWithData} / {totalAnggota} Anggota</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5">
                    <div className="bg-sky-500 h-2.5 rounded-full transition-all" style={{ width: `${progressDataPct}%` }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700 flex items-center gap-2"><MapPin size={16} className="text-emerald-500"/> Pin Lokasi Bangunan</span>
                    <span className="text-slate-500">{anggotaWithLocation} / {totalAnggota} Anggota</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2.5">
                    <div className="bg-emerald-500 h-2.5 rounded-full transition-all" style={{ width: `${progressLocPct}%` }}></div>
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-sky-50 rounded-xl p-4 flex items-center justify-between border border-sky-100">
                <div>
                  <p className="text-xs font-medium text-slate-500 mb-1">Estimasi Total Kebutuhan Paguyuban</p>
                  <p className="text-lg font-bold text-sky-700">
                    {totalKwpReq.toFixed(1)} <span className="text-sm font-medium">kWp Kolektif</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-500 mb-1">Total Konsumsi Harian</p>
                  <p className="text-lg font-bold text-slate-900">
                    {totalKwh.toFixed(1)} <span className="text-sm font-medium">kWh/hari</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-6">Timeline Paguyuban</h3>
              <div className="relative border-l border-sky-200 ml-3 space-y-8">
                <div className="relative">
                  <div className="absolute -left-[21px] bg-white p-1 rounded-full"><CheckCircle2 className="text-sky-500 bg-white" size={24} /></div>
                  <div className="pl-6">
                    <h4 className="font-semibold text-slate-900 text-sm">Paguyuban Dibuat</h4>
                    <p className="text-xs text-slate-500 mt-1">Koordinator menginisiasi paguyuban {paguyuban?.nama}</p>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -left-[21px] bg-white p-1 rounded-full"><Circle className="text-sky-500 fill-sky-100" size={24} /></div>
                  <div className="pl-6">
                    <h4 className="font-semibold text-sky-700 text-sm">Pengumpulan Data Warga</h4>
                    <p className="text-xs text-sky-600 mt-1">{progressDataPct}% data telah terkumpul</p>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -left-[21px] bg-white p-1 rounded-full"><Circle className="text-slate-300" size={24} /></div>
                  <div className="pl-6">
                    <h4 className="font-semibold text-slate-500 text-sm">Negosiasi Vendor & PLN</h4>
                    <p className="text-xs text-slate-400 mt-1">Menunggu data lengkap untuk memulai negosiasi</p>
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -left-[21px] bg-white p-1 rounded-full"><Circle className="text-slate-300" size={24} /></div>
                  <div className="pl-6">
                    <h4 className="font-semibold text-slate-500 text-sm">Instalasi Panel</h4>
                    <p className="text-xs text-slate-400 mt-1">Tahap akhir pemasangan secara kolektif</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6">
              <h3 className="text-sm font-semibold text-slate-900 mb-4">Info Paguyuban</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between pb-3 border-b border-slate-100">
                  <span className="text-slate-500">Nama</span>
                  <span className="font-medium text-slate-900">{paguyuban?.nama || '-'}</span>
                </div>
                <div className="flex justify-between pb-3 border-b border-slate-100">
                  <span className="text-slate-500">Wilayah</span>
                  <span className="font-medium text-slate-900">{paguyuban?.wilayah || '-'}</span>
                </div>
                <div className="flex justify-between pb-3 border-b border-slate-100">
                  <span className="text-slate-500">Kode</span>
                  <span className="font-medium font-mono text-sky-600 bg-sky-50 px-2 py-0.5 rounded">{paguyuban?.kodeUndangan || '-'}</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-sky-500 to-sky-700 rounded-2xl shadow-sm p-6 text-white">
              <h3 className="text-sm font-semibold mb-4 flex items-center gap-2"><Send size={16}/> Pengumuman</h3>
              <div className="bg-white/10 rounded-xl p-4 text-sm border border-white/20">
                <p className="font-medium mb-1 text-sky-50">Pengingat Pengisian Data</p>
                <p className="text-sky-100/80 text-xs mb-2">Mohon bagi bapak/ibu yang belum mengisi perangkat dan lokasi agar segera diselesaikan minggu ini.</p>
                <p className="text-[10px] text-sky-200">- Koordinator</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'netmetering' && (
        <div className="max-w-3xl space-y-6">
          <div className="bg-sky-50 border border-sky-200 text-sky-800 p-4 rounded-xl flex gap-3 text-sm shadow-sm">
            <div className="mt-0.5"><FileText size={18} className="text-sky-600" /></div>
            <div>
              <p className="font-semibold mb-1">Pengajuan Net Metering Kolektif</p>
              <p className="text-sky-700">Koordinator akan mengajukan net metering secara kolektif ke PLN. Siapkan dokumen di bawah ini agar proses berjalan lancar dan cepat.</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6">
            <h3 className="text-xl font-semibold text-slate-900 mb-6">Checklist Dokumen Pribadi</h3>
            
            <div className="space-y-4">
              {/* KTP */}
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-sky-300 transition-colors">
                <div className="flex items-center gap-4">
                  {isKtpReady ? <CheckCircle2 className="text-emerald-500" /> : <Circle className="text-slate-300" />}
                  <div>
                    <h4 className="font-medium text-slate-900 text-sm">Kartu Tanda Penduduk (KTP)</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Sesuai dengan nama pada tagihan listrik</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-2 text-xs h-8">
                  <Upload size={14} /> Upload
                </Button>
              </div>

              {/* SPJBTL */}
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-sky-300 transition-colors">
                <div className="flex items-center gap-4">
                  {isSpjbtlReady ? <CheckCircle2 className="text-emerald-500" /> : <Circle className="text-slate-300" />}
                  <div>
                    <h4 className="font-medium text-slate-900 text-sm">Nomor Kontrak PLN (SPJBTL)</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Masukkan 12 digit ID Pelanggan</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-2 text-xs h-8">
                  Input Nomor
                </Button>
              </div>

              {/* IMB */}
              <div className="flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-sky-300 transition-colors bg-slate-50/50">
                <div className="flex items-center gap-4">
                  <Circle className="text-slate-300" />
                  <div>
                    <h4 className="font-medium text-slate-900 text-sm">Sertifikat / IMB (Opsional)</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Disiapkan jika diminta oleh PLN wilayah tertentu</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="gap-2 text-xs h-8">
                  <Upload size={14} /> Upload
                </Button>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-sky-100 flex justify-end">
              <Button className="bg-sky-500 hover:bg-sky-600 text-white rounded-xl px-6">
                Tandai Dokumen Siap
              </Button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}
