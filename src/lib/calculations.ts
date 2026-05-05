import type { Perangkat, ROIParams, ROIResult } from '@/types'

/** Hitung total konsumsi harian dari daftar perangkat */
export function hitungKonsumsiHarian(perangkat: Perangkat[]): number {
  return perangkat.reduce((total, p) => {
    return total + (p.dayaWatt * p.jamPerHari * p.jumlahUnit) / 1000
  }, 0)
}

/** Rekomendasi kapasitas panel (kWp) dari konsumsi harian */
export function hitungKwpRekomendasi(kwhPerHari: number): number {
  // Asumsi: peak sun hours Indonesia = 4.8 jam/hari, sistem efisiensi 80%
  const peakSunHours = 4.8
  const efisiensi    = 0.80
  return kwhPerHari / (peakSunHours * efisiensi)
}

/** Estimasi tagihan listrik bulanan */
export function hitungTagihanBulanan(kwhPerHari: number, hargaKwh = 1444): number {
  return kwhPerHari * 30 * hargaKwh
}

/** Hitung ROI kolektif vs mandiri */
export function hitungROI(params: ROIParams): ROIResult {
  const { jumlahRumah, avgDayaVA, hargaListrikKwh, hargaPanelPerKwp, diskonBulk } = params

  // Estimasi konsumsi rata-rata dari daya VA (faktor penggunaan 0.6)
  const avgKwhPerHari         = (avgDayaVA * 0.6 * 8) / 1000
  const avgKwpPerRumah        = hitungKwpRekomendasi(avgKwhPerHari)
  const totalKwpRekomendasiKolektif = avgKwpPerRumah * jumlahRumah

  const biayaPerKwpMandiri    = hargaPanelPerKwp
  const biayaPerKwpKolektif   = hargaPanelPerKwp * (1 - diskonBulk)

  const estimasiBiayaMandiri  = avgKwpPerRumah * biayaPerKwpMandiri
  const estimasiBiayaKolektif = avgKwpPerRumah * biayaPerKwpKolektif
  const selisihHarga          = estimasiBiayaMandiri - estimasiBiayaKolektif

  // Penghematan listrik per bulan (kWh dihasilkan panel × harga)
  const kwhDihasilkanPerBulan  = avgKwhPerHari * 30 * 0.9 // 90% utilisasi
  const penghematanPerBulan    = kwhDihasilkanPerBulan * hargaListrikKwh

  const breakEvenBulan         = Math.ceil(estimasiBiayaKolektif / penghematanPerBulan)

  return {
    totalKwpRekomendasiKolektif: Math.round(totalKwpRekomendasiKolektif * 10) / 10,
    estimasiBiayaMandiri:  Math.round(estimasiBiayaMandiri),
    estimasiBiayaKolektif: Math.round(estimasiBiayaKolektif),
    selisihHarga:          Math.round(selisihHarga),
    penghematanPerBulan:   Math.round(penghematanPerBulan),
    breakEvenBulan,
  }
}

/** Format rupiah */
export function formatRupiah(n: number): string {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)
}
