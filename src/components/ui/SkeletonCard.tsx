interface SkeletonCardProps {
  variant?: 'stat-card' | 'chart-card' | 'table-row' | 'custom'
  className?: string
}

export function SkeletonCard({ variant = 'stat-card', className = '' }: SkeletonCardProps) {
  if (variant === 'custom') {
    return <div className={`bg-sky-100 animate-pulse rounded-2xl ${className}`}></div>
  }
  if (variant === 'stat-card') {
    return (
      <div className="bg-white rounded-2xl border border-gelar-border shadow-sm p-5 animate-pulse">
        <div className="flex justify-between items-start mb-4">
          <div className="h-4 w-24 bg-sky-100 rounded"></div>
          <div className="w-10 h-10 rounded-xl bg-sky-100"></div>
        </div>
        <div className="flex items-baseline gap-2 mb-2">
          <div className="h-8 w-16 bg-sky-100 rounded"></div>
          <div className="h-4 w-12 bg-sky-100 rounded"></div>
        </div>
        <div className="h-4 w-20 bg-sky-100 rounded mt-2"></div>
      </div>
    )
  }

  if (variant === 'chart-card') {
    return (
      <div className="bg-white rounded-2xl border border-gelar-border shadow-sm p-6 animate-pulse h-[400px]">
        <div className="h-6 w-48 bg-sky-100 rounded mb-6"></div>
        <div className="h-64 w-full bg-sky-50 rounded"></div>
      </div>
    )
  }

  if (variant === 'table-row') {
    return (
      <div className="flex items-center justify-between p-4 border-b border-gelar-border animate-pulse">
        <div className="h-5 w-32 bg-sky-100 rounded"></div>
        <div className="h-5 w-24 bg-sky-100 rounded"></div>
        <div className="h-5 w-16 bg-sky-100 rounded"></div>
        <div className="h-8 w-8 bg-sky-100 rounded-full"></div>
      </div>
    )
  }

  return null
}
