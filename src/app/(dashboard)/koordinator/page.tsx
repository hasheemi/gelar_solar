'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { usePaguyuban } from '@/hooks/usePaguyuban'
import { useWargaAggregate } from '@/hooks/useWargaAggregate'
import { StatCard } from '@/components/dashboard/StatCard'
import { ProgressCard, ProgressBar } from '@/components/dashboard/ProgressCard'
import { ChartCard } from '@/components/dashboard/ChartCard'
import { ROISummaryCard } from '@/components/dashboard/ROISummaryCard'
import { MemberTable } from '@/components/koordinator/MemberTable'
import { InviteModal } from '@/components/koordinator/InviteModal'
import { PageHeader } from '@/components/layout/PageHeader'
import { Users, Zap, Sun } from 'lucide-react'
import dynamic from 'next/dynamic'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts'
import { hitungROI } from '@/lib/calculations'

const MapWithNoSSR = dynamic(
  () => import('@/components/koordinator/GISMap'),
  { ssr: false, loading: () => <div className="h-[340px] bg-sky-50 animate-pulse rounded-2xl flex items-center justify-center">Memuat Peta...</div> }
)

export default function KoordinatorDashboard() {
  const { user } = useAuth()
  const { paguyuban, anggota, loading } = usePaguyuban(user?.paguyubanId)
  const aggregate = useWargaAggregate(anggota)
  const [isInviteOpen, setIsInviteOpen] = useState(false)

  if (loading) {
    return <div className="p-8 animate-pulse text-sky-600">Memuat dashboard...</div>
  }

  if (!paguyuban) {
    return (
      <div className="p-8 text-center max-w-md mx-auto mt-20">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Anda belum terdaftar dalam paguyuban</h2>
        <p className="text-slate-500">Silakan hubungi admin atau buat paguyuban baru.</p>
      </div>
    )
  }

  const roiData = hitungROI({
    jumlahRumah: aggregate.totalAnggota,
    avgDayaVA: 1300,
    hargaListrikKwh: 1444,
    hargaPanelPerKwp: 8_000_000,
    diskonBulk: 0.25
  })

  // Urutkan data per rumah untuk chart
  const chartData = [...aggregate.dataPerRumah]
    .sort((a, b) => b.kwhHari - a.kwhHari)
    .slice(0, 10)
    .map((d, i) => ({
      name: `Warga-${i+1}`,
      kwh: d.kwhHari
    }))

  return (
    <div className="space-y-6">
      <PageHeader 
        title={`Dashboard — ${paguyuban.nama}`}
        subtitle={`${paguyuban.wilayah} · ${aggregate.totalAnggota} anggota`}
        actions={
          <>
            <button 
              onClick={() => setIsInviteOpen(true)}
              className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
            >
              + Undang Warga
            </button>
            <button className="bg-white border border-sky-200 text-sky-700 hover:bg-sky-50 px-4 py-2 rounded-xl text-sm font-medium transition-colors">
              Buat Laporan
            </button>
          </>
        }
      />

      {/* Row 1 — Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={<Users size={20} />}
          label="Total Anggota"
          value={aggregate.totalAnggota}
          unit="rumah"
        />
        <StatCard 
          icon={<Zap size={20} />}
          label="Konsumsi Kolektif"
          value={aggregate.totalKwhPerHari}
          unit="kWh/hari"
        />
        <StatCard 
          icon={<Sun size={20} />}
          label="Rekomendasi Panel"
          value={aggregate.totalKwpRekomendasi}
          unit="kWp"
        />
      </div>

      {/* Row 2 — Map & Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <div className="bg-white p-5 rounded-2xl border border-sky-100 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900 mb-4">Peta Distribusi (Preview)</h3>
            <MapWithNoSSR anggota={anggota} height="h-[340px]" />
          </div>
        </div>
        <div className="lg:col-span-5">
          <ProgressCard title="Kelengkapan Data Warga">
            <ProgressBar 
              label="Data perangkat input" 
              value={aggregate.sudahInputData} 
              total={aggregate.totalAnggota || 1} 
              unit="warga" 
              color="sky"
            />
            <ProgressBar 
              label="Lokasi terpin di peta" 
              value={aggregate.sudahPinLokasi} 
              total={aggregate.totalAnggota || 1} 
              unit="warga" 
              color="emerald"
            />
            
            <div className="mt-6 pt-4 border-t border-sky-100">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">5 Anggota Terakhir Bergabung</h4>
              <div className="space-y-3">
                {anggota.slice(-5).reverse().map((w, idx) => (
                  <div key={w.uid} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 text-xs font-bold">
                        W{idx+1}
                      </div>
                      <span className="text-sm font-medium text-slate-700">Warga-{idx+1}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      w.perangkat && w.perangkat.length > 0 ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {w.perangkat && w.perangkat.length > 0 ? 'Selesai' : 'Pending'}
                    </span>
                  </div>
                ))}
                {anggota.length === 0 && (
                  <div className="text-sm text-slate-500 italic text-center py-2">Belum ada anggota</div>
                )}
              </div>
            </div>
          </ProgressCard>
        </div>
      </div>

      {/* Row 3 — Charts & ROI */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <ChartCard title="Konsumsi Tertinggi (Top 10)" subtitle="kWh per hari">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0f2fe" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                  <RechartsTooltip 
                    cursor={{ fill: '#f0f9ff' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="kwh" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={30} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-400 text-sm">Belum ada data konsumsi</div>
            )}
          </ChartCard>
        </div>
        <div className="lg:col-span-4">
          <ROISummaryCard 
            breakEvenBulan={roiData.breakEvenBulan || 0}
            penghematanPerBulan={roiData.penghematanPerBulan || 0}
            selisihHarga={roiData.selisihHarga || 0}
          />
        </div>
      </div>

      <InviteModal 
        isOpen={isInviteOpen} 
        onClose={() => setIsInviteOpen(false)} 
        kodeUndangan={paguyuban.kodeUndangan || 'RT5-A4X2K9'}
        namaPaguyuban={paguyuban.nama}
      />
    </div>
  )
}
