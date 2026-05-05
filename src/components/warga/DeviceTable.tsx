'use client'

import React, { useState } from 'react'
import { Wind, Lightbulb, Monitor, Droplets, Package, Edit2, Trash2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Perangkat } from '@/types'
import { hitungKonsumsiHarian, hitungTagihanBulanan, hitungKwpRekomendasi, formatRupiah } from '@/lib/calculations'

const kategoriIcon = {
  pendingin: <Wind size={16} />,
  pencahayaan: <Lightbulb size={16} />,
  elektronik: <Monitor size={16} />,
  pompa: <Droplets size={16} />,
  lainnya: <Package size={16} />,
}

interface DeviceTableProps {
  perangkat: Perangkat[]
  onDelete: (id: string) => Promise<void>
  // onEdit: (id: string, data: Partial<Perangkat>) => Promise<void> // Not strictly required for MVP, but good to have
}

export function DeviceTable({ perangkat, onDelete }: DeviceTableProps) {
  const [isDeleting, setIsDeleting] = useState<string | null>(null)

  // Sort by kWh desc
  const sortedPerangkat = [...perangkat].sort((a, b) => {
    const kwhA = (a.dayaWatt * a.jamPerHari * a.jumlahUnit) / 1000
    const kwhB = (b.dayaWatt * b.jamPerHari * b.jumlahUnit) / 1000
    return kwhB - kwhA
  })

  const totalKwh = hitungKonsumsiHarian(perangkat)
  const estTagihan = hitungTagihanBulanan(totalKwh)
  const recPanel = hitungKwpRekomendasi(totalKwh)

  const handleDelete = async (id: string) => {
    if (!window.confirm('Yakin ingin menghapus perangkat ini?')) return
    setIsDeleting(id)
    await onDelete(id)
    setIsDeleting(null)
  }

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="p-6 border-b border-sky-100 bg-slate-50/50">
        <h3 className="text-xl font-semibold text-slate-900">Daftar Perangkat</h3>
      </div>

      <div className="overflow-x-auto flex-1">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-sky-100">
            <tr>
              <th className="px-6 py-4 font-medium">Perangkat</th>
              <th className="px-6 py-4 font-medium">Daya (W)</th>
              <th className="px-6 py-4 font-medium">Jam/hari</th>
              <th className="px-6 py-4 font-medium">Unit</th>
              <th className="px-6 py-4 font-medium">kWh/hari</th>
              <th className="px-6 py-4 font-medium text-right">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {sortedPerangkat.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    <div className="flex flex-col items-center justify-center">
                      <div className="w-16 h-16 bg-sky-50 rounded-full flex items-center justify-center text-sky-300 mb-3">
                        <Monitor size={32} />
                      </div>
                      <p>Belum ada perangkat. Tambahkan di form sebelah kiri.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                sortedPerangkat.map((p) => {
                  const kwh = (p.dayaWatt * p.jamPerHari * p.jumlahUnit) / 1000
                  return (
                    <motion.tr
                      key={p.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      className="border-b border-sky-50 hover:bg-sky-50/50 transition-colors"
                    >
                      <td className="px-6 py-4 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center text-sky-600">
                          {kategoriIcon[p.kategori]}
                        </div>
                        <span className="font-medium text-slate-700">{p.nama}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-600">{p.dayaWatt}</td>
                      <td className="px-6 py-4 text-slate-600">{p.jamPerHari}</td>
                      <td className="px-6 py-4 text-slate-600">{p.jumlahUnit}</td>
                      <td className="px-6 py-4 font-semibold text-sky-700">{kwh.toFixed(2)}</td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleDelete(p.id)}
                          disabled={isDeleting === p.id}
                          className="text-slate-400 hover:text-red-500 transition-colors p-2"
                          title="Hapus"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </motion.tr>
                  )
                })
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {sortedPerangkat.length > 0 && (
        <div className="bg-sky-50 p-6 border-t border-sky-100 grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-b-2xl">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-sky-100/50">
            <p className="text-xs font-medium text-slate-500 mb-1">Total Konsumsi</p>
            <p className="text-xl font-bold text-slate-900">{totalKwh.toFixed(1)} <span className="text-sm font-normal text-slate-500">kWh/hari</span></p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-sky-100/50">
            <p className="text-xs font-medium text-slate-500 mb-1">Estimasi Tagihan</p>
            <p className="text-xl font-bold text-slate-900">{formatRupiah(estTagihan)} <span className="text-sm font-normal text-slate-500">/bln</span></p>
          </div>
          <div className="bg-sky-500 rounded-xl p-4 shadow-sm text-white">
            <p className="text-xs font-medium text-sky-100 mb-1">Panel Direkomendasikan</p>
            <p className="text-xl font-bold">{recPanel.toFixed(2)} <span className="text-sm font-normal text-sky-200">kWp</span></p>
          </div>
        </div>
      )}
    </div>
  )
}
