'use client'

import { useState } from 'react'
import { PageHeader } from '@/components/layout/PageHeader'
import { VendorCard } from '@/components/koordinator/VendorCard'
import { NetMeteringStepper } from '@/components/koordinator/NetMeteringStepper'
import { ExportPanel } from '@/components/koordinator/ExportPanel'

const vendorSeed = [
  { id:'v1', nama:'SolarNusa Jaya', hargaPerKwp: 7_500_000, area:['Surabaya','Sidoarjo'], rating: 4.8, proyekSelesai: 42 },
  { id:'v2', nama:'Energi Surya Indonesia', hargaPerKwp: 7_200_000, area:['Surabaya','Gresik'], rating: 4.6, proyekSelesai: 28 },
  { id:'v3', nama:'PanelMas Solar', hargaPerKwp: 7_800_000, area:['Jawa Timur'], rating: 4.9, proyekSelesai: 65 },
]

export default function KoordinasiPage() {
  const [activeTab, setActiveTab] = useState<'vendor' | 'pln' | 'export'>('vendor')

  const handleRequestPenawaran = (id: string) => {
    alert(`Request penawaran ke vendor ${id} sedang diproses. Fitur backend menyusul.`)
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Koordinasi Vendor & PLN" />

      {/* Custom Tabs */}
      <div className="bg-slate-100 p-1 rounded-xl inline-flex space-x-1">
        <button 
          onClick={() => setActiveTab('vendor')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'vendor' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Vendor
        </button>
        <button 
          onClick={() => setActiveTab('pln')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'pln' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Net Metering PLN
        </button>
        <button 
          onClick={() => setActiveTab('export')}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'export' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500 hover:text-slate-700'}`}
        >
          Export Laporan
        </button>
      </div>

      <div className="mt-6">
        {activeTab === 'vendor' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vendorSeed.map(vendor => (
                <VendorCard 
                  key={vendor.id} 
                  vendor={vendor} 
                  onRequest={handleRequestPenawaran} 
                />
              ))}
            </div>

            <div className="bg-white rounded-2xl border border-sky-100 p-6 shadow-sm mt-8">
              <h3 className="font-semibold text-slate-900 mb-4">Request for Quotation (RFQ) Terkirim</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 uppercase border-b border-slate-100">
                    <tr>
                      <th className="px-4 py-3 font-medium">Vendor</th>
                      <th className="px-4 py-3 font-medium">Tanggal</th>
                      <th className="px-4 py-3 font-medium">Status</th>
                      <th className="px-4 py-3 font-medium text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-slate-500 italic">
                        Belum ada RFQ terkirim. Klik "Request Penawaran" pada vendor di atas.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pln' && (
          <div className="bg-white rounded-2xl border border-sky-100 p-6 shadow-sm space-y-8">
            <NetMeteringStepper currentStep={1} />
            
            <div className="border border-amber-200 bg-amber-50 rounded-xl p-4 flex gap-4">
              <div className="text-2xl">⚠️</div>
              <div>
                <h4 className="font-semibold text-amber-800 text-sm mb-1">Informasi Penting</h4>
                <p className="text-sm text-amber-700">Proses net metering dapat memakan waktu 1–3 bulan. Pastikan semua persyaratan dokumen sudah lengkap. Hubungi UP3 PLN setempat untuk informasi lebih rinci.</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 mb-4">Checklist Persyaratan Kolektif</h3>
              <div className="space-y-3">
                {['KTP pemilik bangunan', 'Sertifikat/IMB bangunan', 'SPJBTL (kontrak PLN)', 'Single line diagram instalasi', 'Sertifikat panel surya (SNI/IEC)'].map((item, i) => (
                  <label key={i} className="flex items-center space-x-3 p-3 border border-slate-100 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
                    <input type="checkbox" className="rounded border-slate-300 text-sky-500 focus:ring-sky-500 w-5 h-5" />
                    <span className="text-sm text-slate-700">{item}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'export' && (
          <ExportPanel />
        )}
      </div>
    </div>
  )
}
