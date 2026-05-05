# GELAR — Task 2: Koordinator Dashboard (Semua Halaman)

> **Scope**: Semua halaman dan fitur untuk role Koordinator — Dashboard utama, Peta GIS, Simulasi ROI, dan halaman Koordinasi (Vendor + PLN + Export).
> **Prerequisite**: Task 1 selesai & lolos Definition of Done.
> **Estimasi**: 4–5 hari

---

## Checklist Progress

- [ ] T2.1 Hook: usePaguyuban
- [ ] T2.2 Hook: useWargaAggregate
- [ ] T2.3 Kalkulasi ROI & kWp
- [ ] T2.4 Dashboard Utama Koordinator
- [ ] T2.5 Halaman Peta GIS
- [ ] T2.6 Halaman Simulasi ROI
- [ ] T2.7 Halaman Koordinasi — Tab Vendor
- [ ] T2.8 Halaman Koordinasi — Tab Net Metering PLN
- [ ] T2.9 Halaman Koordinasi — Tab Export Laporan
- [ ] T2.10 Komponen: MemberTable
- [ ] T2.11 Komponen: Chart Cards
- [ ] T2.12 Kode Undangan & Share

---

## T2.1 — Hook: usePaguyuban

**File**: `src/hooks/usePaguyuban.ts`

```ts
import { useEffect, useState } from 'react'
import { doc, onSnapshot, collection, query, where } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { Paguyuban, WargaData } from '@/types'

export function usePaguyuban(paguyubanId: string) {
  const [paguyuban, setPaguyuban] = useState<Paguyuban | null>(null)
  const [anggota, setAnggota] = useState<WargaData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!paguyubanId) return

    // Real-time listener paguyuban
    const unsubPaguyuban = onSnapshot(
      doc(db, 'paguyubans', paguyubanId),
      (snap) => setPaguyuban({ id: snap.id, ...snap.data() } as Paguyuban)
    )

    // Real-time listener semua warga di paguyuban ini
    const q = query(
      collection(db, 'wargaData'),
      where('paguyubanId', '==', paguyubanId)
    )
    const unsubAnggota = onSnapshot(q, (snap) => {
      setAnggota(snap.docs.map(d => ({ uid: d.id, ...d.data() } as WargaData)))
      setLoading(false)
    })

    return () => { unsubPaguyuban(); unsubAnggota() }
  }, [paguyubanId])

  return { paguyuban, anggota, loading }
}
```

**Debug checklist**:
- [ ] Real-time update: tambah warga di Firebase Console → langsung muncul di UI
- [ ] Empty state: paguyuban baru tanpa anggota tidak crash

---

## T2.2 — Hook: useWargaAggregate

**File**: `src/hooks/useWargaAggregate.ts`

```ts
import type { WargaData } from '@/types'
import { useMemo } from 'react'
import { hitungKonsumsiHarian, hitungKwpRekomendasi } from '@/lib/calculations'

export function useWargaAggregate(anggota: WargaData[]) {
  return useMemo(() => {
    const sudahInput  = anggota.filter(w => w.perangkat.length > 0)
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
```

---

## T2.3 — Kalkulasi ROI & kWp

**File**: `src/lib/calculations.ts`

```ts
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
```

**Debug checklist**:
- [ ] Test `hitungKonsumsiHarian` dengan data sample — bandingkan manual
- [ ] Test `hitungROI` dengan: 20 rumah, avg 1300 VA → hasil masuk akal
- [ ] Edge case: perangkat array kosong → return 0 bukan NaN

---

## T2.4 — Dashboard Utama Koordinator

**File**: `src/app/(dashboard)/koordinator/page.tsx`

### Layout Detail:
```
[PageHeader]
  title: `Dashboard — ${paguyuban.nama}`
  subtitle: `${paguyuban.wilayah} · ${totalAnggota} anggota`
  actions: [Button: "+ Undang Warga"] [Button: "Buat Laporan"]

[Row 1 — 3-col stat grid]
  <StatCard icon={Users}    label="Total Anggota"           value={totalAnggota}          unit="rumah" />
  <StatCard icon={Zap}      label="Konsumsi Kolektif"        value={totalKwhPerHari}       unit="kWh/hari" />
  <StatCard icon={Sun}      label="Rekomendasi Panel"        value={totalKwpRekomendasi}   unit="kWp" />

[Row 2 — 7+5 grid]
  [MapCard — Leaflet, height 340px]
    - Marker per rumah warga (lat/lng dari wargaData)
    - Warna: merah = konsumsi > 20 kWh, biru = normal, abu = belum input
    - Tooltip popup: nama (anonim) + kWh/hari + status
    - Legend floating: merah/biru/abu

  [ProgressCard]
    title: "Kelengkapan Data Warga"
    items:
      - ProgressBar label="Data perangkat" value={progressData}
      - ProgressBar label="Lokasi di peta" value={progressLokasi}
    [MemberList — 5 anggota terakhir bergabung, dengan status chip]

[Row 3 — 8+4 grid]
  [ChartCard — BarChart]
    title: "Konsumsi per Rumah (kWh/hari)"
    data: dataPerRumah (sorted by kWh desc, top 10)
    bar fill: sky-500 untuk normal, sky-300 untuk rendah

  [ROISummaryCard]
    title: "Simulasi ROI Cepat"
    items:
      - [Break-even: X bulan]
      - [Penghematan/bulan: Rp X]
      - [Selisih harga kolektif: Rp X]
    [Button → /koordinator/roi : "Lihat Detail ROI"]
```

### Kode Undangan Modal:
```tsx
// Tombol "+ Undang Warga" → Dialog
// Tampilkan: kode 6 karakter besar + QR code (pakai library 'qrcode.react')
// Button: Salin Kode | Bagikan via WhatsApp (wa.me/?text=...)
```

**Debug checklist**:
- [ ] Map render tanpa error SSR (gunakan `dynamic import` dengan `ssr: false`)
- [ ] Stat cards update real-time saat warga baru input data
- [ ] Empty state: 0 anggota → tampilkan ilustrasi + CTA undang warga
- [ ] Chart tidak crash jika data < 3 titik

---

## T2.5 — Halaman Peta GIS

**File**: `src/app/(dashboard)/koordinator/peta/page.tsx`

### Layout:
```
[PageHeader]
  title: "Peta Distribusi Konsumsi Energi"
  subtitle: `${paguyuban.wilayah}`
  actions: [Filter dropdown] [Export PNG]

[Full-width map — h-[600px] rounded-2xl overflow-hidden]
  - Leaflet MapContainer
  - TileLayer: OpenStreetMap
  - CircleMarker per warga:
      radius: skala dari kWh (5–20px)
      color:  merah (#ef4444) jika > 20kWh, sky-500 jika normal, slate-400 jika belum input
      popup:  Rumah #{no} · {kWh} kWh/hari · {status}
  - Legend panel: floating bottom-right dalam map

[Filter Panel — floating top-right dalam map]
  Dropdown: Semua VA | ≤900 | 1300 | 2200 | ≥3500
  Toggle: Tampilkan hanya yang sudah input data

[Tabel di bawah map]
  Kolom: No | Status | Daya (VA) | Konsumsi (kWh/hari) | Panel Rek. (kWp) | Lokasi
  Pagination: 10 per halaman
  Sort: klik header kolom
```

### Leaflet dynamic import:
```tsx
// PENTING: Leaflet tidak support SSR
import dynamic from 'next/dynamic'

const MapWithNoSSR = dynamic(
  () => import('@/components/koordinator/GISMap'),
  { ssr: false, loading: () => <div className="h-[600px] bg-sky-100 animate-pulse rounded-2xl" /> }
)
```

**Debug checklist**:
- [ ] `window is not defined` error → pastikan dynamic import ssr: false
- [ ] Marker icon 404 → fix Leaflet default icon (known Next.js issue):
  ```ts
  import L from 'leaflet'
  delete (L.Icon.Default.prototype as any)._getIconUrl
  L.Icon.Default.mergeOptions({ iconRetinaUrl: '...', iconUrl: '...', shadowUrl: '...' })
  ```
- [ ] Map tile tidak muncul → pastikan Leaflet CSS di-import
- [ ] Filter update marker tanpa re-render full map

---

## T2.6 — Halaman Simulasi ROI

**File**: `src/app/(dashboard)/koordinator/roi/page.tsx`

### Layout:
```
[PageHeader]
  title: "Simulasi ROI Kolektif"
  subtitle: "Berdasarkan data aktual warga"
  actions: [Toggle: Proyeksi Awal | Berbasis Data Aktual]

[Row 1 — 3 stat cards]
  [Total Biaya Estimasi Kolektif — Rp X]
  [Penghematan per Bulan — Rp X]
  [Break-even — X bulan]

[Row 2 — 7+5]
  [LineChart: Akumulasi Penghematan 10 tahun]
    - X axis: tahun 1–10
    - Line 1 (sky-500, solid): kolektif
    - Line 2 (sky-300, dashed): mandiri
    - ReferenceLine: break-even year
    - Tooltip: tahun + total penghematan

  [Panel Parameter ROI]
    title: "Parameter Kalkulasi"
    [Input: Harga listrik (Rp/kWh) — default 1444]
    [Input: Harga panel (Rp/kWp) — default 8.000.000]
    [Input: Estimasi diskon bulk (%) — default 25]
    [Input: Peak sun hours — default 4.8]
    [Button primary: "Hitung Ulang"]
    [p kecil: *Berdasarkan data X warga yang sudah input]

[Row 3 — full width]
  [Tabel per-rumah]
    Kolom: No | Daya (VA) | Konsumsi (kWh/hr) | Panel Rek. (kWp) | Biaya Mandiri | Biaya Kolektif | Selisih
    Footer: Total row
    Warna sel Selisih: hijau jika kolektif lebih hemat

[Catatan]
  InfoBox: "Simulasi ini menggunakan asumsi standar. Konsultasikan dengan vendor untuk penawaran aktual."
```

### State management ROI:
```tsx
const [params, setParams] = useState<ROIParams>({
  jumlahRumah:     aggregate.totalAnggota,
  avgDayaVA:       1300,
  hargaListrikKwh: 1444,
  hargaPanelPerKwp: 8_000_000,
  diskonBulk:      0.25,
})
const roi = useMemo(() => hitungROI(params), [params])
```

**Debug checklist**:
- [ ] Recalculate ROI saat params berubah — cek nilai masuk akal
- [ ] Chart tidak crash saat data 0 anggota
- [ ] Tabel scroll horizontal di mobile
- [ ] Toggle "Proyeksi Awal" vs "Data Aktual" ganti source data

---

## T2.7 — Koordinasi: Tab Vendor

**File**: `src/app/(dashboard)/koordinator/koordinasi/page.tsx` (tab default)

### Layout:
```
[PageHeader: "Koordinasi Vendor & PLN"]
[Tabs shadcn: [Vendor] [Net Metering PLN] [Export Laporan]]

--- Tab Vendor ---
[Grid 2-col vendor cards]
  Setiap card:
    [gradient bg sky-500→sky-700]
    [Nama vendor · Rating bintang]
    [Harga: Rp X/kWp]
    [Area layanan: Surabaya, Sidoarjo...]
    [Stats row: Proyek selesai · Garansi]
    [Button: "Request Penawaran"]

[Jika sudah ada RFQ terkirim:]
  [Tabel RFQ: Vendor · Tanggal · Status · Harga Penawaran · Aksi]
  Status chips: Terkirim | Direspons | Negosiasi | Selesai
```

### Data vendor (hardcoded seed sementara):
```ts
const vendorSeed = [
  { id:'v1', nama:'SolarNusa Jaya', hargaPerKwp: 7_500_000, area:['Surabaya','Sidoarjo'], rating: 4.8, proyekSelesai: 42 },
  { id:'v2', nama:'Energi Surya Indonesia', hargaPerKwp: 7_200_000, area:['Surabaya','Gresik'], rating: 4.6, proyekSelesai: 28 },
  { id:'v3', nama:'PanelMas Solar', hargaPerKwp: 7_800_000, area:['Jawa Timur'], rating: 4.9, proyekSelesai: 65 },
]
```

**Debug checklist**:
- [ ] "Request Penawaran" → simpan ke Firestore `rfq/{paguyubanId}/requests`
- [ ] Status RFQ update real-time
- [ ] Card responsive di mobile (1-col)

---

## T2.8 — Koordinasi: Tab Net Metering PLN

```
--- Tab Net Metering PLN ---

[Stepper horizontal — 4 langkah]
  1. Persyaratan  →  2. Upload Dokumen  →  3. Review PLN  →  4. Disetujui

[Panel langkah aktif]
  Step 1: Checklist persyaratan
    - [ ] KTP pemilik
    - [ ] Sertifikat/IMB bangunan
    - [ ] SPJBTL (kontrak PLN)
    - [ ] Single line diagram instalasi
    - [ ] Sertifikat panel (SNI/IEC)

  Step 2: Upload per warga
    [Tabel: Nama Warga · Dokumen · Status Upload · Aksi Upload]

  Step 3: Tracking
    [Progress: X dari Y warga sudah disubmit ke PLN]
    [Estimasi: ~30 hari kerja review PLN]

  Step 4: Konfirmasi
    [Daftar warga approved net metering]

[InfoBox amber]
  "Proses net metering dapat memakan waktu 1–3 bulan.
   Hubungi UP3 PLN setempat untuk percepatan."
```

**Debug checklist**:
- [ ] Stepper state tersimpan per paguyuban di Firestore
- [ ] Upload dokumen → Firebase Storage → update status di Firestore

---

## T2.9 — Koordinasi: Tab Export Laporan

```
--- Tab Export Laporan ---

[Card: Pilih Konten Laporan]
  Checkboxes:
    [x] Data warga & konsumsi
    [x] Simulasi ROI kolektif
    [x] Peta distribusi (screenshot)
    [x] Rekomendasi vendor
    [ ] Detail perangkat per rumah

[Card: Format]
  Radio: [PDF] [Excel / CSV]

[Preview summary: "Laporan akan berisi X warga, total Y kWh, ROI Z bulan"]

[Button primary full-width: "Generate & Download Laporan"]
[Loading state saat generate]
```

### Generate PDF (sederhana):
```tsx
// Pakai @react-pdf/renderer atau jsPDF
// Content: header GELAR + logo, tabel data, ROI summary, footer
import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'

// npm install jspdf jspdf-autotable
```

**Debug checklist**:
- [ ] PDF terbuka/download di browser
- [ ] Nama file: `GELAR_Laporan_{paguyubanNama}_{tanggal}.pdf`
- [ ] Excel export pakai `xlsx` library

---

## T2.10 — Komponen: MemberTable

**File**: `src/components/koordinator/MemberTable.tsx`

```tsx
// Props: anggota: WargaData[], onRemind: (uid: string) => void

// Kolom: Avatar | Nama | Daya (VA) | Status Data | kWh/hari | Pin Lokasi | Aksi
// Status chip: "Lengkap" (hijau) | "Partial" (amber) | "Belum Input" (abu)
// Aksi: Kirim Reminder (toast sukses)
// Sorting: klik header
// Pagination: 10 per halaman
// Empty state: ilustrasi + teks "Belum ada anggota. Bagikan kode undangan."
```

---

## T2.11 — Komponen: Chart Cards

**File**: `src/components/dashboard/ChartCard.tsx`

```tsx
// Props: title, subtitle, data, type: 'bar'|'line'|'donut'
// Wrapper: card styling konsisten
// Toggle granularity: harian/mingguan/bulanan (untuk koordinator)

// BarChart (konsumsi per rumah):
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
// fill: #0ea5e9 (sky-500)
// CartesianGrid: stroke #e0f2fe (sky-100)
// Tooltip: bg-slate-900 text-white rounded-xl

// LineChart (proyeksi ROI):
// 2 lines: sky-500 (kolektif) + sky-300 dashed (mandiri)
// ReferenceLine break-even: dashed amber
```

**Debug checklist**:
- [ ] Chart responsive di semua ukuran container
- [ ] Data empty → tampilkan placeholder teks, bukan crash
- [ ] Tooltip format angka Rupiah dengan `formatRupiah()`

---

## T2.12 — Kode Undangan & Share

**File**: `src/components/koordinator/InviteModal.tsx`

```tsx
import QRCode from 'qrcode.react'
// npm install qrcode.react

// Layout dalam Dialog:
// [Kode besar: "RT5-A4X2K9" — text-4xl font-mono bg-sky-50 rounded-xl px-6 py-4 text-center]
// [QR Code: 180x180px]
// [Button: Salin Kode → copy to clipboard + toast "Kode disalin!"]
// [Button: Bagikan WhatsApp → window.open(`https://wa.me/?text=...`)]
// [Teks kecil: "Kode berlaku selama paguyuban aktif"]
```

**Debug checklist**:
- [ ] QR code bisa di-scan dan redirect ke halaman register dengan kode pre-fill
- [ ] Clipboard API fallback untuk browser lama
- [ ] WhatsApp share link encode karakter khusus

---

## T2 — Debug Log Template

```
Bug: ____________________________________________
File: ___________________________________________
Root cause: _____________________________________
Fix: ____________________________________________
Tested: [ ] ya   Tanggal: _______________________
```

---

## T2 — Definition of Done

- [ ] Dashboard koordinator load dalam < 2 detik (data real)
- [ ] Peta GIS render tanpa SSR error
- [ ] ROI calculation akurat (test manual 3 skenario)
- [ ] Semua 4 halaman koordinator navigable dari Topbar
- [ ] Export laporan PDF berhasil download
- [ ] Real-time update: data warga baru muncul tanpa refresh
- [ ] Semua chart responsive di mobile
- [ ] `npm run build` tanpa TypeScript error
