import { useState } from 'react'
import { FileDown, FileText, LayoutGrid } from 'lucide-react'

export function ExportPanel() {
  const [format, setFormat] = useState<'pdf' | 'excel'>('pdf')
  const [loading, setLoading] = useState(false)
  const [checks, setChecks] = useState({
    dataWarga: true,
    roi: true,
    peta: true,
    vendor: true,
    perangkat: false
  })

  const handleExport = () => {
    setLoading(true)
    // Dummy delay to simulate export
    setTimeout(() => {
      setLoading(false)
      alert(`Laporan ${format.toUpperCase()} berhasil di-generate!`)
    }, 1500)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl border border-sky-100 p-6 shadow-sm">
        <h3 className="font-semibold text-slate-900 mb-4">Pilih Konten Laporan</h3>
        <div className="space-y-3">
          <label className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer">
            <input type="checkbox" checked={checks.dataWarga} onChange={e => setChecks({...checks, dataWarga: e.target.checked})} className="rounded text-sky-500 focus:ring-sky-500 w-4 h-4" />
            <span className="text-sm text-slate-700">Data warga & konsumsi</span>
          </label>
          <label className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer">
            <input type="checkbox" checked={checks.roi} onChange={e => setChecks({...checks, roi: e.target.checked})} className="rounded text-sky-500 focus:ring-sky-500 w-4 h-4" />
            <span className="text-sm text-slate-700">Simulasi ROI kolektif</span>
          </label>
          <label className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer">
            <input type="checkbox" checked={checks.peta} onChange={e => setChecks({...checks, peta: e.target.checked})} className="rounded text-sky-500 focus:ring-sky-500 w-4 h-4" />
            <span className="text-sm text-slate-700">Peta distribusi (screenshot)</span>
          </label>
          <label className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer">
            <input type="checkbox" checked={checks.vendor} onChange={e => setChecks({...checks, vendor: e.target.checked})} className="rounded text-sky-500 focus:ring-sky-500 w-4 h-4" />
            <span className="text-sm text-slate-700">Rekomendasi vendor</span>
          </label>
          <label className="flex items-center space-x-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer">
            <input type="checkbox" checked={checks.perangkat} onChange={e => setChecks({...checks, perangkat: e.target.checked})} className="rounded text-sky-500 focus:ring-sky-500 w-4 h-4" />
            <span className="text-sm text-slate-700">Detail perangkat per rumah</span>
          </label>
        </div>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-2xl border border-sky-100 p-6 shadow-sm">
          <h3 className="font-semibold text-slate-900 mb-4">Format</h3>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setFormat('pdf')}
              className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl transition-colors ${
                format === 'pdf' ? 'border-sky-500 bg-sky-50 text-sky-700' : 'border-slate-100 hover:border-slate-200 text-slate-500'
              }`}
            >
              <FileText size={28} className="mb-2" />
              <span className="text-sm font-medium">PDF Document</span>
            </button>
            <button 
              onClick={() => setFormat('excel')}
              className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl transition-colors ${
                format === 'excel' ? 'border-sky-500 bg-sky-50 text-sky-700' : 'border-slate-100 hover:border-slate-200 text-slate-500'
              }`}
            >
              <LayoutGrid size={28} className="mb-2" />
              <span className="text-sm font-medium">Excel / CSV</span>
            </button>
          </div>
        </div>

        <div className="bg-sky-50 rounded-2xl p-6 text-center border border-sky-100">
          <p className="text-sm text-sky-800 mb-4">
            Laporan akan berisi ringkasan data paguyuban, simulasi ROI, dan informasi lain sesuai pilihan di atas.
          </p>
          <button 
            onClick={handleExport}
            disabled={loading}
            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="animate-pulse">Memproses...</span>
            ) : (
              <>
                <FileDown size={18} className="mr-2" />
                Generate & Download Laporan
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
