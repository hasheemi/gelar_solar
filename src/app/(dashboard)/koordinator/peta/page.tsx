'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { useAuth } from '@/lib/auth-context'
import { usePaguyuban } from '@/hooks/usePaguyuban'
import dynamic from 'next/dynamic'
import { hitungKonsumsiHarian, hitungKwpRekomendasi } from '@/lib/calculations'

const MapWithNoSSR = dynamic(
  () => import('@/components/koordinator/GISMap'),
  { ssr: false, loading: () => <div className="h-[600px] bg-sky-50 animate-pulse rounded-2xl flex items-center justify-center">Memuat Peta...</div> }
)

export default function PetaPage() {
  const { user } = useAuth()
  const { paguyuban, anggota, loading } = usePaguyuban(user?.paguyubanId)
  const [filterVA, setFilterVA] = useState('Semua VA')
  const [onlyInputted, setOnlyInputted] = useState(false)

  if (loading) return <div className="p-8 animate-pulse text-sky-600">Memuat peta...</div>
  if (!paguyuban) return <div className="p-8 text-center">Data paguyuban tidak ditemukan</div>

  const filteredAnggota = anggota.filter(w => {
    if (filterVA !== 'Semua VA') {
      if (filterVA === '≤900' && w.dayaTerpasang > 900) return false
      if (filterVA === '1300' && w.dayaTerpasang !== 1300) return false
      if (filterVA === '2200' && w.dayaTerpasang !== 2200) return false
      if (filterVA === '≥3500' && w.dayaTerpasang < 3500) return false
    }
    if (onlyInputted && (!w.perangkat || w.perangkat.length === 0)) return false
    return true
  })

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Peta Distribusi Konsumsi Energi"
        subtitle={paguyuban.wilayah}
        actions={
          <button className="bg-white border border-sky-200 text-sky-700 hover:bg-sky-50 px-4 py-2 rounded-xl text-sm font-medium transition-colors">
            Export PNG
          </button>
        }
      />

      <div className="relative">
        {/* Floating Filter Panel */}
        <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-md p-4 rounded-xl border border-slate-100 shadow-md">
          <div className="space-y-3">
            <div>
              <label className="text-xs font-medium text-slate-500 mb-1 block">Filter VA</label>
              <select 
                className="w-full text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                value={filterVA}
                onChange={e => setFilterVA(e.target.value)}
              >
                <option value="Semua VA">Semua VA</option>
                <option value="≤900">≤900 VA</option>
                <option value="1300">1300 VA</option>
                <option value="2200">2200 VA</option>
                <option value="≥3500">≥3500 VA</option>
              </select>
            </div>
            <label className="flex items-center space-x-2 cursor-pointer">
              <input 
                type="checkbox" 
                checked={onlyInputted}
                onChange={e => setOnlyInputted(e.target.checked)}
                className="rounded text-sky-500 focus:ring-sky-500" 
              />
              <span className="text-xs font-medium text-slate-700">Hanya yang sudah input</span>
            </label>
          </div>
        </div>

        <MapWithNoSSR anggota={filteredAnggota} height="h-[600px]" />
      </div>

      <div className="bg-white rounded-2xl border border-sky-100 shadow-sm overflow-hidden mt-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-sky-100">
              <tr>
                <th className="px-6 py-4 font-medium">No</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Daya (VA)</th>
                <th className="px-6 py-4 font-medium">Konsumsi (kWh/hari)</th>
                <th className="px-6 py-4 font-medium">Panel Rek. (kWp)</th>
                <th className="px-6 py-4 font-medium text-center">Lokasi</th>
              </tr>
            </thead>
            <tbody>
              {filteredAnggota.map((warga, idx) => {
                const kwh = hitungKonsumsiHarian(warga.perangkat || [])
                const kwp = hitungKwpRekomendasi(kwh)
                const hasInput = warga.perangkat && warga.perangkat.length > 0
                
                return (
                  <tr key={warga.uid} className="border-b border-slate-50 hover:bg-sky-50/50">
                    <td className="px-6 py-4 font-medium text-slate-900">{idx + 1}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${hasInput ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                        {hasInput ? 'Sudah Input' : 'Belum'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{warga.dayaTerpasang || '-'}</td>
                    <td className="px-6 py-4 font-medium">{hasInput ? kwh.toFixed(1) : '-'}</td>
                    <td className="px-6 py-4 text-sky-600">{hasInput ? kwp.toFixed(2) : '-'}</td>
                    <td className="px-6 py-4 text-center">
                      {warga.lokasi ? '✅' : '❌'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
