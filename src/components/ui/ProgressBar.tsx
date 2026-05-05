'use client'
import { useEffect, useState } from 'react'

interface ProgressBarProps {
  label?: string
  value: number
  total?: number
  unit?: string
  color?: 'sky' | 'emerald' | 'amber' | 'red'
}

export function ProgressBar({ label, value, total = 100, unit = '%', color = 'sky' }: ProgressBarProps) {
  const [fill, setFill] = useState(0)
  
  useEffect(() => {
    const timer = setTimeout(() => {
      const percentage = Math.min(Math.max((value / total) * 100, 0), 100)
      setFill(percentage)
    }, 100)
    return () => clearTimeout(timer)
  }, [value, total])

  const colors = {
    sky: 'bg-sky-500',
    emerald: 'bg-emerald-500',
    amber: 'bg-amber-500',
    red: 'bg-red-500'
  }

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-end mb-1.5">
          <span className="text-sm font-medium text-gelar-muted">{label}</span>
          <span className="text-sm font-bold text-gelar-dark">
            {value}{unit !== '%' && `/${total}`} {unit}
          </span>
        </div>
      )}
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <div 
          className={`h-full ${colors[color]} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${fill}%` }}
        />
      </div>
    </div>
  )
}
