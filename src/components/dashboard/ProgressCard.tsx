import { ReactNode } from 'react'

interface ProgressCardProps {
  title: string
  children: ReactNode
}

export function ProgressCard({ title, children }: ProgressCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-5 h-full">
      <h3 className="text-sm font-semibold text-slate-900 mb-4">{title}</h3>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  )
}

interface ProgressBarProps {
  label: string
  value: number
  total?: number
  unit?: string
  color?: string
}

export function ProgressBar({ label, value, total = 100, unit = '%', color = 'sky' }: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / total) * 100))
  
  return (
    <div>
      <div className="flex justify-between text-xs mb-1.5">
        <span className="font-medium text-slate-700">{label}</span>
        <span className="text-slate-500 font-medium">{value}{unit !== '%' ? ` / ${total} ${unit}` : unit}</span>
      </div>
      <div className="bg-slate-100 rounded-full h-2 overflow-hidden">
        <div 
          className={`bg-${color}-500 h-full rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
