'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import dynamic from 'next/dynamic'
import { PageHeader } from '@/components/layout/PageHeader'
import { Button } from '@/components/ui/button'
import { useWarga } from '@/hooks/useWarga'
import { useAuth } from '@/lib/auth-context'
import { SkeletonCard } from '@/components/ui/SkeletonCard'
// Provide an accessible toast or simple alert if toast is not installed
// We can use a simple state-based alert for now if shadcn toaster is not fully setup
// I'll simulate a toast or just use window.alert if not available.

// Dynamically import map to avoid SSR issues
const PinLocationMap = dynamic(
  () => import('@/components/warga/PinLocationMap'),
  { ssr: false, loading: () => <SkeletonCard variant="custom" className="h-full w-full" /> }
)

const schema = z.object({
  namaLengkap: z.string().min(2, 'Nama minimal 2 karakter'),
  dayaTerpasang: z.number().min(450, 'Pilih daya terpasang'),
  tipeBangunan: z.enum(['rumah_tapak', 'ruko', 'apartemen', 'lainnya']),
  luasAtap: z.number().optional().nullable(),
})

type FormValues = z.infer<typeof schema>

export default function WargaProfilPage() {
  const { user } = useAuth()
  const { data, loading, updateProfil } = useWarga(user?.uid)

  const [markerPos, setMarkerPos] = useState<{ lat: number; lng: number } | null>(null)
  const [isSaved, setIsSaved] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      namaLengkap: '',
      dayaTerpasang: 1300,
      tipeBangunan: 'rumah_tapak',
      luasAtap: null,
    },
  })

  // Popuplate form from Firestore data
  useEffect(() => {
    if (data) {
      // In real app, name might be in user document. We assume it's stored in user or wargaData.
      // Here we allow overriding it in WargaData for simplicity.
      setValue('namaLengkap', user?.nama || '')
      if (data.dayaTerpasang) setValue('dayaTerpasang', data.dayaTerpasang)
      if (data.tipeBangunan) setValue('tipeBangunan', data.tipeBangunan)
      if (data.luasAtap) setValue('luasAtap', data.luasAtap)
      if (data.lokasi) setMarkerPos(data.lokasi)
    }
  }, [data, user, setValue])

  const onSubmit = async (formData: FormValues) => {
    await updateProfil({
      dayaTerpasang: formData.dayaTerpasang,
      tipeBangunan: formData.tipeBangunan,
      luasAtap: formData.luasAtap,
      lokasi: markerPos,
    })
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 3000)
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-16 bg-slate-100 rounded-xl animate-pulse max-w-sm"></div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5"><SkeletonCard variant="custom" className="h-[500px]" /></div>
          <div className="md:col-span-7"><SkeletonCard variant="custom" className="h-[500px]" /></div>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="space-y-6"
    >
      <PageHeader title="Profil Rumah Saya" />

      {isSaved && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl mb-4 flex items-center justify-between shadow-sm">
          <span className="text-sm font-medium">✅ Profil berhasil disimpan!</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
        <div className="md:col-span-5">
          <div className="bg-white rounded-2xl border border-sky-100 shadow-sm p-6 h-full">
            <h3 className="text-xl font-semibold text-slate-900 mb-6">Data Hunian</h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  {...register('namaLengkap')}
                  disabled // typically name is handled in auth, but can be editable
                  className="w-full bg-slate-50 border border-sky-200 rounded-xl px-4 py-2.5 text-sm text-slate-500 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Daya Terpasang PLN</label>
                <select
                  {...register('dayaTerpasang', { valueAsNumber: true })}
                  className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-500"
                >
                  <option value={450}>450 VA</option>
                  <option value={900}>900 VA</option>
                  <option value={1300}>1300 VA</option>
                  <option value={2200}>2200 VA</option>
                  <option value={3500}>3500 VA</option>
                  <option value={5500}>5500 VA</option>
                  <option value={11000}>Lainnya (&gt;5500 VA)</option>
                </select>
                {errors.dayaTerpasang && <p className="text-red-500 text-xs mt-1">{errors.dayaTerpasang.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Tipe Bangunan</label>
                <select
                  {...register('tipeBangunan')}
                  className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-500"
                >
                  <option value="rumah_tapak">Rumah Tapak</option>
                  <option value="ruko">Ruko</option>
                  <option value="apartemen">Apartemen</option>
                  <option value="lainnya">Lainnya</option>
                </select>
                {errors.tipeBangunan && <p className="text-red-500 text-xs mt-1">{errors.tipeBangunan.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 mb-1">Luas Atap (m²) <span className="text-slate-400 font-normal">— Opsional</span></label>
                <input
                  type="number"
                  {...register('luasAtap', { valueAsNumber: true })}
                  className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-500"
                  placeholder="Membantu estimasi panel yang muat"
                />
              </div>

              <hr className="border-sky-100 my-6" />

              <div>
                <h4 className="text-base font-semibold text-slate-900 mb-2">Lokasi Bangunan</h4>
                <p className="text-sm text-slate-500 mb-3">Klik pada peta untuk menandai lokasi rumah Anda.</p>
                {markerPos ? (
                  <div className="bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-2 rounded-lg border border-emerald-100">
                    ✓ Lokasi ditandai: {markerPos.lat.toFixed(4)}, {markerPos.lng.toFixed(4)}
                  </div>
                ) : (
                  <div className="bg-amber-50 text-amber-700 text-xs font-medium px-3 py-2 rounded-lg border border-amber-100">
                    ! Lokasi belum ditandai
                  </div>
                )}
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl py-6 text-sm font-medium transition-colors"
              >
                {isSubmitting ? 'Menyimpan...' : 'Simpan Profil'}
              </Button>
            </form>
          </div>
        </div>

        <div className="md:col-span-7 h-[500px] md:h-auto rounded-2xl overflow-hidden border border-sky-100 shadow-sm relative z-0">
          <PinLocationMap position={markerPos} onPosChange={setMarkerPos} />
        </div>
      </div>
    </motion.div>
  )
}
