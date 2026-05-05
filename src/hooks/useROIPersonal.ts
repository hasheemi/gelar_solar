import { useMemo } from 'react'
import { hitungKonsumsiHarian, hitungKwpRekomendasi, hitungTagihanBulanan } from '@/lib/calculations'
import type { Perangkat } from '@/types'

export interface ROIPersonalInput {
  perangkat:       Perangkat[]
  hargaListrikKwh?: number   // default 1444
  hargaPanelKwp?:   number   // mandiri: default 8_000_000
  hargaKolektif?:   number   // dari paguyuban: default 6_000_000
}

export function useROIPersonal({
  perangkat,
  hargaListrikKwh = 1444,
  hargaPanelKwp   = 8_000_000,
  hargaKolektif   = 6_000_000,
}: ROIPersonalInput) {
  return useMemo(() => {
    if (!perangkat || perangkat.length === 0) {
      return {
        kwhHari: 0, kwpRek: 0, tagihanBulanan: 0, penghematanBulan: 0,
        biayaMandiri: 0, biayaKolektif: 0, selisih: 0,
        breakEvenMandiri: 0, breakEvenKolektif: 0,
        chartData: Array.from({ length: 11 }, (_, i) => ({ tahun: i, mandiri: 0, kolektif: 0 })),
      }
    }

    const kwhHari          = hitungKonsumsiHarian(perangkat)
    const kwpRek           = hitungKwpRekomendasi(kwhHari)
    const tagihanBulanan   = hitungTagihanBulanan(kwhHari, hargaListrikKwh)

    // Konsumsi panel per bulan (kWh dihasilkan × harga)
    const kwhPanelPerBulan  = kwhHari * 30 * 0.9
    const penghematanBulan  = kwhPanelPerBulan * hargaListrikKwh

    const biayaMandiri      = kwpRek * hargaPanelKwp
    const biayaKolektif     = kwpRek * hargaKolektif
    const selisih           = biayaMandiri - biayaKolektif

    const breakEvenMandiri  = penghematanBulan > 0 ? Math.ceil(biayaMandiri  / penghematanBulan) : 0
    const breakEvenKolektif = penghematanBulan > 0 ? Math.ceil(biayaKolektif / penghematanBulan) : 0

    // Data untuk chart 10 tahun
    // Sesuai debug checklist: chart data tahun 0 = -biaya (modal awal), progressif naik
    const chartData = Array.from({ length: 11 }, (_, i) => ({
      tahun:    i,
      mandiri:  Math.round((penghematanBulan * i * 12) - biayaMandiri),
      kolektif: Math.round((penghematanBulan * i * 12) - biayaKolektif),
    }))

    return {
      kwhHari: Math.round(kwhHari * 10) / 10,
      kwpRek:  Math.round(kwpRek * 100) / 100,
      tagihanBulanan:    Math.round(tagihanBulanan),
      penghematanBulan:  Math.round(penghematanBulan),
      biayaMandiri:      Math.round(biayaMandiri),
      biayaKolektif:     Math.round(biayaKolektif),
      selisih:           Math.round(selisih),
      breakEvenMandiri,
      breakEvenKolektif,
      chartData,
    }
  }, [perangkat, hargaListrikKwh, hargaPanelKwp, hargaKolektif])
}
