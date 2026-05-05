export type UserRole = 'koordinator' | 'warga'

export interface User {
  uid: string
  email: string
  nama: string
  role: UserRole
  paguyubanId: string | null
  createdAt: Date
}

export interface Paguyuban {
  id: string
  nama: string
  koordinatorId: string
  wilayah: string
  kodeUndangan: string
  targetAnggota: number
  createdAt: Date
}

export interface Perangkat {
  id: string
  nama: string
  dayaWatt: number
  jamPerHari: number
  jumlahUnit: number
  kategori: 'pendingin' | 'pencahayaan' | 'elektronik' | 'pompa' | 'lainnya'
}

export interface WargaData {
  uid: string
  paguyubanId: string
  dayaTerpasang: number
  tipeBangunan: 'rumah_tapak' | 'ruko' | 'apartemen' | 'lainnya'
  luasAtap: number | null
  lokasi: { lat: number; lng: number } | null
  perangkat: Perangkat[]
  updatedAt: Date
}

export interface ROIParams {
  jumlahRumah: number
  avgDayaVA: number
  hargaListrikKwh: number    // Rp per kWh
  hargaPanelPerKwp: number   // Rp per kWp
  diskonBulk: number         // 0–1 (persentase)
}

export interface ROIResult {
  totalKwpRekomendasiKolektif: number
  estimasiBiayaMandiri: number
  estimasiBiayaKolektif: number
  selisihHarga: number
  penghematanPerBulan: number
  breakEvenBulan: number
}
