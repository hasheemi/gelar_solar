'use client'

import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

interface DonutData {
  name: string
  value: number
  color: string
}

interface DonutCardProps {
  title: string
  data: DonutData[]
  totalLabel?: string
  totalValue?: string | number
}

// Fallback colors if not provided in data
const DEFAULT_COLORS = ['#0284c7', '#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd']

export function DonutCard({ title, data, totalLabel = 'Total', totalValue }: DonutCardProps) {
  // Calculate total if not explicitly provided
  const computedTotal = React.useMemo(() => {
    if (totalValue !== undefined) return totalValue
    return data.reduce((acc, curr) => acc + curr.value, 0).toFixed(1)
  }, [data, totalValue])

  const hasData = data.some(d => d.value > 0)

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6 flex flex-col h-full">
      <h3 className="text-base font-semibold text-slate-900 mb-6">{title}</h3>

      <div className="flex-1 relative min-h-[240px]">
        {!hasData ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
            <div className="w-32 h-32 rounded-full border-4 border-dashed border-sky-100 flex items-center justify-center mb-4">
              <span className="text-sm">0 kWh</span>
            </div>
            <p className="text-sm">Belum ada data konsumsi</p>
          </div>
        ) : (
          <>
            {/* Center Text Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-8">
              <span className="text-2xl font-bold text-slate-900">{computedTotal}</span>
              <span className="text-xs text-slate-500 font-medium">{totalLabel}</span>
            </div>

            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || DEFAULT_COLORS[index % DEFAULT_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: any) => [`${Number(value).toFixed(1)} kWh/hari`, 'Konsumsi']}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend 
                  verticalAlign="bottom" 
                  height={36} 
                  iconType="circle"
                  formatter={(value) => <span className="text-xs text-slate-600 font-medium ml-1 truncate" style={{ maxWidth: '80px', display: 'inline-block', verticalAlign: 'bottom' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </>
        )}
      </div>
    </div>
  )
}
