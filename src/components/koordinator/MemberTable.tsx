import { WargaData } from '@/types'
import { hitungKonsumsiHarian } from '@/lib/calculations'
import { Bell } from 'lucide-react'

interface MemberTableProps {
  anggota: WargaData[]
  onRemind: (uid: string) => void
}

export function MemberTable({ anggota, onRemind }: MemberTableProps) {
  if (anggota.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-8 text-center">
        <div className="w-16 h-16 bg-sky-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-sky-500 text-2xl">👥</span>
        </div>
        <h3 className="text-sm font-semibold text-slate-900 mb-1">Belum ada anggota</h3>
        <p className="text-xs text-slate-500 max-w-[200px] mx-auto">
          Bagikan kode undangan agar warga dapat bergabung ke paguyuban ini.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-sky-100">
            <tr>
              <th className="px-6 py-4 font-medium">Avatar</th>
              <th className="px-6 py-4 font-medium">UID Warga</th>
              <th className="px-6 py-4 font-medium">Daya (VA)</th>
              <th className="px-6 py-4 font-medium">Status Data</th>
              <th className="px-6 py-4 font-medium">kWh/hari</th>
              <th className="px-6 py-4 font-medium">Pin Lokasi</th>
              <th className="px-6 py-4 font-medium text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {anggota.map((warga, idx) => {
              const kwh = hitungKonsumsiHarian(warga.perangkat)
              const getStatusData = (w: WargaData) => {
                if (w.perangkat && w.perangkat.length > 0 && w.lokasi) return 'Lengkap'
                if (w.perangkat && w.perangkat.length > 0) return 'Partial'
                return 'Belum Input'
              }
              const status = getStatusData(warga)

              return (
                <tr key={warga.uid} className="border-b border-sky-50 hover:bg-sky-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-white text-xs font-bold">
                      {warga.uid.substring(0, 2).toUpperCase()}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900">
                    Warga-{idx + 1}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {warga.dayaTerpasang || '-'}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      status === 'Lengkap' ? 'bg-green-100 text-green-700' :
                      status === 'Partial' ? 'bg-amber-100 text-amber-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {kwh > 0 ? kwh.toFixed(1) : '-'}
                  </td>
                  <td className="px-6 py-4">
                    {warga.lokasi ? (
                      <span className="text-green-600 text-lg">📍</span>
                    ) : (
                      <span className="text-slate-300 text-lg">📍</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => onRemind(warga.uid)}
                      className="text-sky-600 hover:text-sky-700 p-2 rounded-lg hover:bg-sky-100 transition-colors"
                      title="Kirim Reminder"
                    >
                      <Bell size={16} />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
