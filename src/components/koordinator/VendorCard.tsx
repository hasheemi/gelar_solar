import { Star, Shield, Zap } from 'lucide-react'
import { formatRupiah } from '@/lib/calculations'

export interface Vendor {
  id: string
  nama: string
  hargaPerKwp: number
  area: string[]
  rating: number
  proyekSelesai: number
}

interface VendorCardProps {
  vendor: Vendor
  onRequest: (id: string) => void
}

export function VendorCard({ vendor, onRequest }: VendorCardProps) {
  return (
    <div className="bg-gradient-to-br from-sky-500 to-sky-700 rounded-2xl text-white p-5 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold">{vendor.nama}</h3>
          <div className="flex items-center text-sky-100 text-xs mt-1 space-x-2">
            <span className="flex items-center"><Star size={12} className="mr-1 text-yellow-300 fill-yellow-300" /> {vendor.rating}</span>
            <span>•</span>
            <span className="truncate max-w-[150px]">{vendor.area.join(', ')}</span>
          </div>
        </div>
        <div className="bg-white/20 p-2 rounded-xl">
          <Zap size={20} className="text-yellow-300" />
        </div>
      </div>

      <div className="mb-5">
        <span className="text-2xl font-bold">{formatRupiah(vendor.hargaPerKwp)}</span>
        <span className="text-sky-200 text-sm"> / kWp</span>
      </div>

      <div className="flex gap-2 mb-5">
        <div className="flex-1 bg-white/10 rounded-xl px-3 py-2 text-center text-xs">
          <div className="font-bold text-lg mb-0.5">{vendor.proyekSelesai}</div>
          <div className="text-sky-200">Proyek Selesai</div>
        </div>
        <div className="flex-1 bg-white/10 rounded-xl px-3 py-2 text-center text-xs flex flex-col items-center justify-center">
          <Shield size={18} className="mb-1 text-green-300" />
          <div className="text-sky-200">Garansi</div>
        </div>
      </div>

      <button 
        onClick={() => onRequest(vendor.id)}
        className="w-full bg-white text-sky-700 hover:bg-sky-50 font-medium py-2.5 rounded-xl transition-colors"
      >
        Request Penawaran
      </button>
    </div>
  )
}
