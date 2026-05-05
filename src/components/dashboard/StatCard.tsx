import { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: string | number
  unit?: string
  change?: string
  trend?: 'up' | 'down' | 'flat'
  icon?: ReactNode
}

export function StatCard({ label, value, unit, change, trend, icon }: StatCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-gelar-border shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xs font-medium text-gelar-muted uppercase tracking-wide">{label}</h3>
        {icon && (
          <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
            {icon}
          </div>
        )}
      </div>
      
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-gelar-dark font-display">{value}</span>
        {unit && <span className="text-sm text-gelar-muted font-medium">{unit}</span>}
      </div>

      {change && trend && (
        <div className="mt-2 flex items-center gap-1.5">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full
            ${trend === 'up' ? 'bg-emerald-100 text-emerald-700' : ''}
            ${trend === 'down' ? 'bg-amber-100 text-amber-700' : ''}
            ${trend === 'flat' ? 'bg-slate-100 text-slate-700' : ''}
          `}>
            {change}
          </span>
          <span className="text-xs text-gelar-faint">vs bulan lalu</span>
        </div>
      )}
    </div>
  )
}
