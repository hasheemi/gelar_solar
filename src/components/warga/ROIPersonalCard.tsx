'use client'

import React from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts'
import { formatRupiah } from '@/lib/calculations'
import { ArrowRight } from 'lucide-react'

interface ROIData {
  tahun: number
  mandiri: number
  kolektif: number
}

interface ROIPersonalCardProps {
  breakEvenMandiri: number
  breakEvenKolektif: number
  selisih: number
  chartData: ROIData[]
}

export function ROIPersonalCard({ breakEvenMandiri, breakEvenKolektif, selisih, chartData }: ROIPersonalCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6 flex flex-col h-full">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-base font-semibold text-slate-900">Simulasi ROI Personal</h3>
          <p className="text-xs text-slate-500 mt-1">Perbandingan penghematan 10 tahun</p>
        </div>
        <div className="bg-sky-50 text-sky-700 text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap">
          Hemat {formatRupiah(selisih)}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
          <p className="text-xs font-medium text-slate-500 mb-1">Break-even Mandiri</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-slate-900">{breakEvenMandiri}</span>
            <span className="text-sm font-medium text-slate-500">bulan</span>
          </div>
        </div>
        <div className="bg-sky-50/50 rounded-xl p-4 border border-sky-100">
          <p className="text-xs font-medium text-sky-700 mb-1">Break-even Kolektif</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-sky-600">{breakEvenKolektif}</span>
            <span className="text-sm font-medium text-sky-600">bulan</span>
          </div>
        </div>
      </div>

      <div className="flex-1 min-h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
              dataKey="tahun" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fill: '#64748b' }}
              tickFormatter={(val) => `Thn ${val}`}
            />
            <YAxis 
              hide 
              domain={['dataMin - 1000000', 'dataMax + 1000000']} 
            />
            <Tooltip
              formatter={(value: any, name: any) => [formatRupiah(Number(value)), name === 'mandiri' ? 'Jalur Mandiri' : 'Jalur Kolektif']}
              labelFormatter={(label) => `Tahun ke-${label}`}
              contentStyle={{ borderRadius: '12px', border: '1px solid #e0f2fe', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '12px' }}
            />
            <Legend 
              verticalAlign="top" 
              height={36} 
              iconType="circle" 
              wrapperStyle={{ fontSize: '12px', color: '#64748b' }}
            />
            <Line 
              type="monotone" 
              dataKey="mandiri" 
              name="Mandiri"
              stroke="#94a3b8" 
              strokeWidth={2} 
              dot={{ r: 3, fill: '#94a3b8' }} 
              activeDot={{ r: 5 }} 
            />
            <Line 
              type="monotone" 
              dataKey="kolektif" 
              name="Kolektif"
              stroke="#0ea5e9" 
              strokeWidth={3} 
              dot={{ r: 4, fill: '#0ea5e9' }} 
              activeDot={{ r: 6 }} 
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-4 border-t border-sky-100 flex items-center justify-between">
        <p className="text-[10px] text-slate-400 max-w-[200px]">
          *Estimasi berdasarkan data konsumsi rata-rata, harga panel, dan tarif dasar PLN.
        </p>
        <button className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1 group">
          Lihat Detail <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  )
}
