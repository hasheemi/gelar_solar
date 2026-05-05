'use client'

import React, { useEffect, useMemo } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import type { Perangkat } from '@/types'

const schema = z.object({
  nama: z.string().min(2, 'Nama minimal 2 karakter'),
  dayaWatt: z.number().min(1, 'Daya minimal 1 watt').max(50000),
  jamPerHari: z.number().min(0.5, 'Minimal 0.5 jam').max(24, 'Maksimal 24 jam'),
  jumlahUnit: z.number().int().min(1, 'Minimal 1 unit').max(50),
  kategori: z.enum(['pendingin', 'pencahayaan', 'elektronik', 'pompa', 'lainnya']),
})

type FormValues = z.infer<typeof schema>

const presetPerangkat = {
  pendingin: [
    { nama: 'AC 0.5 PK', dayaWatt: 400, jamPerHari: 8 },
    { nama: 'AC 1 PK', dayaWatt: 800, jamPerHari: 8 },
    { nama: 'AC 1.5 PK', dayaWatt: 1200, jamPerHari: 8 },
    { nama: 'Kipas Angin', dayaWatt: 50, jamPerHari: 10 },
  ],
  pencahayaan: [
    { nama: 'Lampu LED 9W', dayaWatt: 9, jamPerHari: 6 },
    { nama: 'Lampu LED 15W', dayaWatt: 15, jamPerHari: 6 },
    { nama: 'Lampu TL 36W', dayaWatt: 36, jamPerHari: 6 },
  ],
  elektronik: [
    { nama: 'TV LED 32"', dayaWatt: 50, jamPerHari: 5 },
    { nama: 'TV LED 42"', dayaWatt: 80, jamPerHari: 5 },
    { nama: 'Kulkas 1 Pintu', dayaWatt: 100, jamPerHari: 24 },
    { nama: 'Kulkas 2 Pintu', dayaWatt: 150, jamPerHari: 24 },
    { nama: 'Rice Cooker', dayaWatt: 350, jamPerHari: 2 },
    { nama: 'Mesin Cuci', dayaWatt: 400, jamPerHari: 1 },
  ],
  pompa: [
    { nama: 'Pompa Air 125W', dayaWatt: 125, jamPerHari: 2 },
    { nama: 'Pompa Air 250W', dayaWatt: 250, jamPerHari: 2 },
    { nama: 'Pompa Booster', dayaWatt: 150, jamPerHari: 3 },
  ],
  lainnya: []
}

interface DeviceFormProps {
  onSubmit: (data: Omit<Perangkat, 'id'>) => Promise<void>
}

export function DeviceForm({ onSubmit }: DeviceFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      nama: '',
      dayaWatt: 10,
      jamPerHari: 1,
      jumlahUnit: 1,
      kategori: 'elektronik',
    },
  })

  const kategori = useWatch({ control, name: 'kategori' })
  const dayaWatt = useWatch({ control, name: 'dayaWatt' })
  const jamPerHari = useWatch({ control, name: 'jamPerHari' })
  const jumlahUnit = useWatch({ control, name: 'jumlahUnit' })

  // Live preview kWh/hari
  const previewKwh = useMemo(() => {
    const d = Number(dayaWatt) || 0
    const j = Number(jamPerHari) || 0
    const u = Number(jumlahUnit) || 0
    return ((d * j * u) / 1000).toFixed(2)
  }, [dayaWatt, jamPerHari, jumlahUnit])

  const handlePreset = (preset: { nama: string; dayaWatt: number; jamPerHari: number }) => {
    setValue('nama', preset.nama, { shouldValidate: true })
    setValue('dayaWatt', preset.dayaWatt, { shouldValidate: true })
    setValue('jamPerHari', preset.jamPerHari, { shouldValidate: true })
  }

  const handleFormSubmit = async (data: FormValues) => {
    await onSubmit(data)
    reset()
  }

  const presets = presetPerangkat[kategori as keyof typeof presetPerangkat] || []

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6 sticky top-24">
      <h3 className="text-xl font-semibold text-slate-900 mb-6">Tambah Perangkat</h3>

      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Kategori</label>
          <select
            {...register('kategori')}
            className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-500"
          >
            <option value="pendingin">Pendingin</option>
            <option value="pencahayaan">Pencahayaan</option>
            <option value="elektronik">Elektronik</option>
            <option value="pompa">Pompa Air</option>
            <option value="lainnya">Lainnya</option>
          </select>
        </div>

        {presets.length > 0 && (
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">Pilih Preset (opsional):</p>
            <div className="flex flex-wrap gap-2">
              {presets.map((p) => (
                <button
                  key={p.nama}
                  type="button"
                  onClick={() => handlePreset(p)}
                  className="bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
                >
                  {p.nama}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-sky-100 pt-4">
          <p className="text-xs font-medium text-slate-500 mb-4 uppercase tracking-wide">Atau Input Manual</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Nama Perangkat</label>
              <input
                type="text"
                {...register('nama')}
                className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-500"
                placeholder="Misal: Kulkas 2 Pintu"
              />
              {errors.nama && <p className="text-red-500 text-xs mt-1">{errors.nama.message}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Daya (Watt)</label>
                <input
                  type="number"
                  {...register('dayaWatt', { valueAsNumber: true })}
                  className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-500"
                />
                {errors.dayaWatt && <p className="text-red-500 text-xs mt-1">{errors.dayaWatt.message}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Jumlah Unit</label>
                <input
                  type="number"
                  {...register('jumlahUnit', { valueAsNumber: true })}
                  className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-500"
                />
                {errors.jumlahUnit && <p className="text-red-500 text-xs mt-1">{errors.jumlahUnit.message}</p>}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-medium text-slate-500">Jam Pemakaian per Hari</label>
                <span className="text-xs font-semibold text-sky-700 bg-sky-100 px-2 py-0.5 rounded-full">
                  {jamPerHari || 0} jam
                </span>
              </div>
              <input
                type="range"
                min="0.5"
                max="24"
                step="0.5"
                {...register('jamPerHari', { valueAsNumber: true })}
                className="w-full h-2 bg-sky-100 rounded-lg appearance-none cursor-pointer accent-sky-500"
              />
              {errors.jamPerHari && <p className="text-red-500 text-xs mt-1">{errors.jamPerHari.message}</p>}
            </div>
          </div>
        </div>

        <div className="bg-sky-50 rounded-xl p-4 flex items-center justify-between border border-sky-100">
          <span className="text-sm font-medium text-slate-600">Estimasi Konsumsi:</span>
          <span className="text-lg font-bold text-sky-600">{previewKwh} kWh/hari</span>
        </div>

        <Button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl py-6 text-sm font-medium transition-colors"
        >
          {isSubmitting ? 'Menyimpan...' : '+ Tambah Perangkat'}
        </Button>
      </form>
    </div>
  )
}
