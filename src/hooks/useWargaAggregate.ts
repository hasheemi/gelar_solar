import type { WargaData } from '@/types'
import { useMemo } from 'react'
import { hitungKonsumsiHarian, hitungKwpRekomendasi } from '@/lib/calculations'

export function useWargaAggregate(anggota: WargaData[]) {
  return useMemo(() => {
    const sudahInput  = anggota.filter(w => w.perangkat && w.perangkat.length > 0)
    const sudahLokasi = anggota.filter(w => w.lokasi !== null)

    const totalKwhPerHari = sudahInput.reduce((acc, w) => {
      return acc + hitungKonsumsiHarian(w.perangkat)
    }, 0)

    const totalKwpRekomendasi = sudahInput.reduce((acc, w) => {
      return acc + hitungKwpRekomendasi(hitungKonsumsiHarian(w.perangkat))
    }, 0)

    const progressData    = Math.round((sudahInput.length / Math.max(anggota.length, 1)) * 100)
    const progressLokasi  = Math.round((sudahLokasi.length / Math.max(anggota.length, 1)) * 100)

    // Distribusi daya terpasang
    const distribusiVA = {
      '≤900 VA':  anggota.filter(w => w.dayaTerpasang <= 900).length,
      '1300 VA':  anggota.filter(w => w.dayaTerpasang === 1300).length,
      '2200 VA':  anggota.filter(w => w.dayaTerpasang === 2200).length,
      '≥3500 VA': anggota.filter(w => w.dayaTerpasang >= 3500).length,
    }

    return {
      totalAnggota:      anggota.length,
      sudahInputData:    sudahInput.length,
      sudahPinLokasi:    sudahLokasi.length,
      totalKwhPerHari:   Math.round(totalKwhPerHari * 10) / 10,
      totalKwpRekomendasi: Math.round(totalKwpRekomendasi * 10) / 10,
      progressData,
      progressLokasi,
      distribusiVA,
      dataPerRumah: sudahInput.map(w => ({
        uid:     w.uid,
        kwhHari: hitungKonsumsiHarian(w.perangkat),
        kwpRek:  hitungKwpRekomendasi(hitungKonsumsiHarian(w.perangkat)),
        lokasi:  w.lokasi,
        va:      w.dayaTerpasang,
      }))
    }
  }, [anggota])
}
