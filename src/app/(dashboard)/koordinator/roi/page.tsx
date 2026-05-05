'use client'

import { useState, useMemo } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { useAuth } from '@/lib/auth-context'
import { usePaguyuban } from '@/hooks/usePaguyuban'
import { useWargaAggregate } from '@/hooks/useWargaAggregate'
import { hitungROI, formatRupiah } from '@/lib/calculations'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'

export default function ROIPage() {
  const { user } = useAuth()
  const { paguyuban, anggota, loading } = usePaguyuban(user?.paguyubanId)
  const aggregate = useWargaAggregate(anggota)
  
  const [params, setParams] = useState({
    hargaListrikKwh: 1444,
    hargaPanelPerKwp: 8000000,
    diskonBulk: 25,
    peakSunHours: 4.8
  })

  const [useAktual, setUseAktual] = useState(true)

  const handleParamChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setParams(prev => ({ ...prev, [name]: parseFloat(value) || 0 }))
  }

  const roi = useMemo(() => {
    // If we have actual data and toggle is true, use average VA from inputted data
    let avgVA = 1300
    let validAnggota = aggregate.sudahInputData
    
    if (useAktual && aggregate.sudahInputData > 0) {
      const totalVA = anggota.reduce((acc, w) => acc + (w.perangkat?.length > 0 ? (w.dayaTerpasang || 1300) : 0), 0)
      avgVA = totalVA / aggregate.sudahInputData
    } else {
      validAnggota = aggregate.totalAnggota || 1
    }

    return hitungROI({
      jumlahRumah: validAnggota,
      avgDayaVA: avgVA,
      hargaListrikKwh: params.hargaListrikKwh,
      hargaPanelPerKwp: params.hargaPanelPerKwp,
      diskonBulk: params.diskonBulk / 100
    })
  }, [aggregate, params, useAktual, anggota])

  // Generate chart data (10 years)
  const chartData = useMemo(() => {
    const data = []
    let akmKolektif = -roi.estimasiBiayaKolektif
    let akmMandiri = -roi.estimasiBiayaMandiri
    const savingYearly = roi.penghematanPerBulan * 12

    for (let year = 0; year <= 10; year++) {
      if (year === 0) {
        data.push({ tahun: `Tahun ${year}`, kolektif: akmKolektif, mandiri: akmMandiri })
      } else {
        akmKolektif += savingYearly
        akmMandiri += savingYearly
        data.push({ tahun: `Tahun ${year}`, kolektif: akmKolektif, mandiri: akmMandiri })
      }
    }
    return data
  }, [roi])

  if (loading) return <div className="p-8 animate-pulse text-sky-600">Memuat kalkulasi...</div>

  return (
    <div className="space-y-6">
      <PageHeader 
        title="Simulasi ROI Kolektif"
        subtitle="Berdasarkan data aktual warga"
        actions={
          <div className="bg-slate-100 p-1 rounded-xl inline-flex">
            <button 
              onClick={() => setUseAktual(false)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${!useAktual ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Proyeksi Awal
            </button>
            <button 
              onClick={() => setUseAktual(true)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${useAktual ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Data Aktual
            </button>
          </div>
        }
      />

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-sky-100 p-5 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Total Biaya Est. Kolektif</div>
          <div className="text-2xl font-bold text-slate-900">{formatRupiah(roi.estimasiBiayaKolektif)}</div>
        </div>
        <div className="bg-white rounded-2xl border border-sky-100 p-5 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Penghematan per Bulan</div>
          <div className="text-2xl font-bold text-green-600">{formatRupiah(roi.penghematanPerBulan)}</div>
        </div>
        <div className="bg-white rounded-2xl border border-sky-100 p-5 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Break-even Point</div>
          <div className="text-2xl font-bold text-sky-600">{roi.breakEvenBulan} <span className="text-base font-medium">bulan</span></div>
          <div className="text-xs text-slate-500 mt-1">~{(roi.breakEvenBulan / 12).toFixed(1)} tahun</div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-sky-100 p-5 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-6">Akumulasi Penghematan (10 Tahun)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="tahun" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(val) => `Rp${(val/1000000).toFixed(0)}M`} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip 
                  formatter={(value: any) => formatRupiah(Number(value) || 0)}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <ReferenceLine y={0} stroke="#f59e0b" strokeDasharray="3 3" />
                <Line type="monotone" dataKey="kolektif" name="Kolektif" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="mandiri" name="Mandiri" stroke="#7dd3fc" strokeWidth={2} strokeDasharray="5 5" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-2xl border border-sky-100 p-5 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-4">Parameter Kalkulasi</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-500 mb-1 block">Harga Listrik (Rp/kWh)</label>
              <input type="number" name="hargaListrikKwh" value={params.hargaListrikKwh} onChange={handleParamChange} className="w-full text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 mb-1 block">Harga Panel (Rp/kWp)</label>
              <input type="number" name="hargaPanelPerKwp" value={params.hargaPanelPerKwp} onChange={handleParamChange} className="w-full text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 mb-1 block">Estimasi Diskon Bulk (%)</label>
              <input type="number" name="diskonBulk" value={params.diskonBulk} onChange={handleParamChange} className="w-full text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 mb-1 block">Peak Sun Hours (jam/hari)</label>
              <input type="number" name="peakSunHours" value={params.peakSunHours} onChange={handleParamChange} step="0.1" className="w-full text-sm bg-white border border-slate-200 rounded-lg px-3 py-2 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500" />
            </div>
            <p className="text-[11px] text-slate-400 mt-4 leading-relaxed">
              *Berdasarkan data {useAktual ? aggregate.sudahInputData : aggregate.totalAnggota} warga yang {useAktual ? 'sudah input' : 'terdaftar'}. Simulasi ini menggunakan asumsi standar. Konsultasikan dengan vendor untuk penawaran aktual.
            </p>
          </div>
        </div>
      </div>

      {/* Table Per Rumah */}
      <div className="bg-white rounded-2xl border border-sky-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-sky-50">
          <h3 className="font-semibold text-slate-900">Detail Perkiraan Per Rumah</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50">
              <tr>
                <th className="px-5 py-3 font-medium">No</th>
                <th className="px-5 py-3 font-medium">Daya (VA)</th>
                <th className="px-5 py-3 font-medium">Konsumsi (kWh/hr)</th>
                <th className="px-5 py-3 font-medium">Panel Rek. (kWp)</th>
                <th className="px-5 py-3 font-medium">Biaya Mandiri</th>
                <th className="px-5 py-3 font-medium">Biaya Kolektif</th>
                <th className="px-5 py-3 font-medium text-right">Selisih</th>
              </tr>
            </thead>
            <tbody>
              {aggregate.dataPerRumah.map((d, i) => {
                const biayaMandiri = d.kwpRek * params.hargaPanelPerKwp
                const biayaKolektif = d.kwpRek * params.hargaPanelPerKwp * (1 - params.diskonBulk / 100)
                const selisih = biayaMandiri - biayaKolektif

                return (
                  <tr key={d.uid} className="border-b border-slate-50 hover:bg-sky-50/50">
                    <td className="px-5 py-3">{i+1}</td>
                    <td className="px-5 py-3">{d.va || '-'}</td>
                    <td className="px-5 py-3">{d.kwhHari.toFixed(1)}</td>
                    <td className="px-5 py-3 font-medium text-sky-600">{d.kwpRek.toFixed(2)}</td>
                    <td className="px-5 py-3">{formatRupiah(biayaMandiri)}</td>
                    <td className="px-5 py-3">{formatRupiah(biayaKolektif)}</td>
                    <td className="px-5 py-3 text-right font-medium text-green-600">-{formatRupiah(selisih)}</td>
                  </tr>
                )
              })}
              {aggregate.dataPerRumah.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-8 text-center text-slate-500">Belum ada data warga</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
