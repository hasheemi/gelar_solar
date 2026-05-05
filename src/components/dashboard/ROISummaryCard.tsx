import Link from 'next/link'
import { formatRupiah } from '@/lib/calculations'

interface ROISummaryCardProps {
  breakEvenBulan: number
  penghematanPerBulan: number
  selisihHarga: number
}

export function ROISummaryCard({ breakEvenBulan, penghematanPerBulan, selisihHarga }: ROISummaryCardProps) {
  return (
    <div className="bg-gradient-to-br from-sky-500 to-sky-700 rounded-2xl text-white p-5 shadow-sm h-full flex flex-col justify-between">
      <div>
        <h3 className="text-sm font-semibold mb-4 text-sky-50">Simulasi ROI Cepat</h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center bg-white/10 rounded-xl px-3 py-2">
            <span className="text-xs text-sky-100">Break-even Point</span>
            <span className="font-bold">{breakEvenBulan} bulan</span>
          </div>
          
          <div className="flex justify-between items-center bg-white/10 rounded-xl px-3 py-2">
            <span className="text-xs text-sky-100">Penghematan/bulan</span>
            <span className="font-bold">{formatRupiah(penghematanPerBulan)}</span>
          </div>
          
          <div className="flex justify-between items-center bg-white/10 rounded-xl px-3 py-2">
            <span className="text-xs text-sky-100">Selisih Kolektif</span>
            <span className="font-bold text-green-300">{formatRupiah(Math.abs(selisihHarga))}</span>
          </div>
        </div>
      </div>
      
      <Link href="/koordinator/roi" className="mt-5 block text-center w-full bg-white text-sky-600 hover:bg-sky-50 rounded-xl px-4 py-2 text-sm font-medium transition-colors">
        Lihat Detail ROI
      </Link>
    </div>
  )
}
