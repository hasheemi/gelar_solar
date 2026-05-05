'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { PageHeader } from '@/components/layout/PageHeader'
import { DeviceForm } from '@/components/warga/DeviceForm'
import { DeviceTable } from '@/components/warga/DeviceTable'
import { useWarga } from '@/hooks/useWarga'
import { useAuth } from '@/lib/auth-context'
import { SkeletonCard } from '@/components/ui/SkeletonCard'

export default function WargaPerangkatPage() {
  const { user } = useAuth()
  const { data, loading, tambahPerangkat, hapusPerangkat, konsumsiHarian } = useWarga(user?.uid)

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-16 bg-slate-100 rounded-xl animate-pulse max-w-sm"></div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-4"><SkeletonCard variant="custom" className="h-[400px]" /></div>
          <div className="md:col-span-8"><SkeletonCard variant="custom" className="h-[400px]" /></div>
        </div>
      </div>
    )
  }

  const perangkatList = data?.perangkat || []

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="space-y-6"
    >
      <PageHeader
        title="Data Konsumsi Listrik Saya"
        subtitle="Tambah perangkat untuk mendapat rekomendasi yang akurat"
        actions={
          <div className="bg-sky-50 text-sky-700 px-4 py-2 rounded-xl border border-sky-100 font-medium text-sm flex items-center gap-2 shadow-sm">
            Total Konsumsi: <span className="font-bold">{konsumsiHarian.toFixed(1)} kWh/hari</span>
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-4 relative">
          {/* DeviceForm is sticky internally, so the parent relative is good enough */}
          <DeviceForm onSubmit={tambahPerangkat} />
        </div>
        <div className="md:col-span-8">
          <DeviceTable perangkat={perangkatList} onDelete={hapusPerangkat} />
        </div>
      </div>
    </motion.div>
  )
}
