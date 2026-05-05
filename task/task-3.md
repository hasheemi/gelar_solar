# GELAR — Task 3: Warga Dashboard, Polish & Deployment

> **Scope**: Semua halaman role Warga (Dashboard personal, Input Perangkat, Profil & Lokasi, Status Paguyuban, Net Metering personal), kemudian polish UI, notifikasi, optimasi performa.
> **Prerequisite**: Task 1 & 2 selesai & lolos Definition of Done.
> **Estimasi**: 4–5 hari

---

## Checklist Progress

- [ ] T3.1 Hook: useWarga
- [ ] T3.2 Hook: useROIPersonal
- [ ] T3.3 Dashboard Personal Warga
- [ ] T3.4 Halaman Input Perangkat
- [ ] T3.5 Halaman Profil & Lokasi
- [ ] T3.6 Halaman Status Paguyuban & Net Metering
- [ ] T3.7 Komponen: DeviceForm & DeviceTable
- [ ] T3.8 Komponen: ROIPersonalCard & DonutChart
- [ ] T3.9 Komponen: PinLocationMap
- [ ] T3.10 Sistem Notifikasi
- [ ] T3.11 UI Polish & Animasi
- [ ] T3.12 Optimasi Performa


---

## T3.1 — Hook: useWarga

**File**: `src/hooks/useWarga.ts`

```ts
import { useEffect, useState } from 'react'
import { doc, onSnapshot, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { WargaData, Perangkat } from '@/types'
import { hitungKonsumsiHarian, hitungKwpRekomendasi } from '@/lib/calculations'

export function useWarga(uid: string) {
  const [data, setData]     = useState<WargaData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!uid) return
    return onSnapshot(doc(db, 'wargaData', uid), (snap) => {
      if (snap.exists()) {
        setData({ uid: snap.id, ...snap.data() } as WargaData)
      } else {
        // Belum ada dokumen → init kosong
        setData({
          uid, paguyubanId: '', dayaTerpasang: 0,
          tipeBangunan: 'rumah_tapak', luasAtap: null,
          lokasi: null, perangkat: [], updatedAt: new Date()
        })
      }
      setLoading(false)
    })
  }, [uid])

  const tambahPerangkat = async (perangkat: Omit<Perangkat, 'id'>) => {
    const newPerangkat = { ...perangkat, id: crypto.randomUUID() }
    await updateDoc(doc(db, 'wargaData', uid), {
      perangkat:  arrayUnion(newPerangkat),
      updatedAt:  new Date(),
    })
  }

  const hapusPerangkat = async (perangkatId: string) => {
    const toRemove = data?.perangkat.find(p => p.id === perangkatId)
    if (!toRemove) return
    await updateDoc(doc(db, 'wargaData', uid), {
      perangkat: arrayRemove(toRemove),
      updatedAt: new Date(),
    })
  }

  const updateProfil = async (profil: Partial<WargaData>) => {
    await updateDoc(doc(db, 'wargaData', uid), { ...profil, updatedAt: new Date() })
  }

  const konsumsiHarian   = data ? hitungKonsumsiHarian(data.perangkat) : 0
  const kwpRekomendasi   = hitungKwpRekomendasi(konsumsiHarian)

  return { data, loading, tambahPerangkat, hapusPerangkat, updateProfil, konsumsiHarian, kwpRekomendasi }
}
```

**Debug checklist**:
- [ ] `arrayUnion` / `arrayRemove` bekerja tanpa duplikat
- [ ] Real-time update: hapus perangkat → tabel update tanpa refresh
- [ ] Dokumen belum ada → tidak crash, init empty state

---

## T3.2 — Hook: useROIPersonal

**File**: `src/hooks/useROIPersonal.ts`

```ts
import { useMemo } from 'react'
import { hitungKonsumsiHarian, hitungKwpRekomendasi, hitungTagihanBulanan, formatRupiah } from '@/lib/calculations'
import type { Perangkat } from '@/types'

interface ROIPersonalInput {
  perangkat:       Perangkat[]
  hargaListrikKwh: number   // default 1444
  hargaPanelKwp:   number   // mandiri: default 8_000_000
  hargaKolektif:   number   // dari paguyuban: default 6_000_000
}

export function useROIPersonal({
  perangkat,
  hargaListrikKwh = 1444,
  hargaPanelKwp   = 8_000_000,
  hargaKolektif   = 6_000_000,
}: ROIPersonalInput) {
  return useMemo(() => {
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
    const chartData = Array.from({ length: 11 }, (_, i) => ({
      tahun:    i,
      mandiri:  Math.max(0, penghematanBulan * i * 12 - biayaMandiri),
      kolektif: Math.max(0, penghematanBulan * i * 12 - biayaKolektif),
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
```

**Debug checklist**:
- [ ] chart data tahun 0 = -biaya (modal awal), progressif naik
- [ ] Break-even bulan masuk akal: ~84–120 bulan (7–10 tahun) untuk kWp kecil
- [ ] `perangkat` array kosong → semua nilai 0, bukan NaN

---

## T3.3 — Dashboard Personal Warga

**File**: `src/app/(dashboard)/warga/page.tsx`

### Layout Detail:
```
[PageHeader]
  title: `Halo, ${user.nama}`
  subtitle: `${paguyuban.nama} · ${paguyuban.wilayah}`
  actions: [Badge: status "Data Lengkap" / "Belum Lengkap"]

[Onboarding Banner — conditional]
  Jika perangkat.length === 0 ATAU lokasi === null:
  [Card amber: "Lengkapi data Anda"]
    Step indicators: [Pin Lokasi ✓/✗] [Data Perangkat ✓/✗]
    [Button: "Mulai Isi Data →"]

[Row 1 — 4-col stat]
  <StatCard icon={Zap}        label="Konsumsi Harian"      value={kwhHari}         unit="kWh" />
  <StatCard icon={Sun}        label="Panel Direkomendasikan" value={kwpRek}         unit="kWp" />
  <StatCard icon={Wallet}     label="Penghematan Est."      value={formatRupiah(penghematanBulan)} unit="/bulan" />
  <StatCard icon={Users}      label="Progres Paguyuban"     value={progressData}   unit="% data masuk" />

[Row 2 — 5+7 grid]
  [DonutCard — konsumsi per kategori perangkat]
    title: "Komposisi Konsumsi"
    Segments per kategori: pendingin/pencahayaan/elektronik/pompa/lainnya
    Colors: sky-700, sky-500, sky-400, sky-300, sky-100
    Center: total kWh/hari

  [DeviceSummaryCard]
    title: "Perangkat Aktif"
    List: top 5 perangkat (sorted by kWh desc)
      [icon kategori] [nama] [kWh/hari]
    [Button ghost → /warga/perangkat : "Kelola Perangkat →"]

[Row 3 — 6+6 grid]
  [ROIPersonalCard]
    title: "ROI Personal"
    Mini LineChart: penghematan mandiri vs kolektif 10 tahun
    Highlight: break-even kolektif = X bulan
    [Button → /warga/roi detail (modal atau expand)]

  [PaguyubanStatusCard]
    title: "Status Paguyuban"
    [ProgressBar: Anggota input data]
    [Timeline: milestone paguyuban dari koordinator]
    [Badge: status tahap (Pengumpulan Data / Negosiasi Vendor / Instalasi)]
```

**Debug checklist**:
- [ ] Onboarding banner hilang setelah data lengkap
- [ ] Donut chart label tidak overlap
- [ ] StatCard "Progres Paguyuban" ambil data dari usePaguyuban (bukan useWarga)
- [ ] Responsive: 4-col → 2-col → 1-col

---

## T3.4 — Halaman Input Perangkat

**File**: `src/app/(dashboard)/warga/perangkat/page.tsx`

### Layout:
```
[PageHeader]
  title: "Data Konsumsi Listrik Saya"
  subtitle: "Tambah perangkat untuk mendapat rekomendasi yang akurat"
  actions: [StatCard inline: Total = {kwhHari} kWh/hari]

[Row — 4+8 grid (md)]
  [Form Card — sticky top-24]
    title: "Tambah Perangkat"
    
    [Select: Kategori]
      Options: Pendingin | Pencahayaan | Elektronik | Pompa Air | Lainnya
    
    [Preset Perangkat Buttons — berubah sesuai kategori]
      Pendingin:     [AC 0.5 PK] [AC 1 PK] [AC 1.5 PK] [Kipas]
      Pencahayaan:   [Lampu LED 9W] [Lampu LED 15W] [Lampu TL]
      Elektronik:    [TV 32"] [TV 42"] [Kulkas 1 Pintu] [Kulkas 2 Pintu] [Rice Cooker]
      Pompa:         [Pompa Air 125W] [Pompa Air 250W] [Pompa Booster]
    
    [Divider: "atau input manual"]
    
    [Input: Nama Perangkat — text]
    [Row 2-col]
      [Input: Daya (Watt) — number]
      [Input: Jumlah Unit — number, default 1]
    [Input: Jam Pemakaian per Hari — range slider 0–24 + tampilkan nilai]
    
    [Preview kecil: "= X kWh/hari" — computed live]
    
    [Button primary full-width: "+ Tambah Perangkat"]

  [Tabel Perangkat — scrollable]
    title: "Daftar Perangkat"
    
    Kolom:
      Icon kategori | Nama | Daya (W) | Jam/hari | Unit | kWh/hari | Aksi
    
    Setiap baris:
      [Edit icon → inline edit row]
      [Delete icon → confirm dialog]
    
    Footer tabel:
      [Total kWh/hari: X kWh]
      [Estimasi tagihan: Rp X/bulan]
      [Panel direkomendasikan: X kWp]
    
    Empty state:
      [Ilustrasi kabel/colokan kecil]
      ["Belum ada perangkat. Tambahkan di form kiri."]
```

### Logika Preset:
```ts
const presetPerangkat = {
  pendingin: [
    { nama: 'AC 0.5 PK',  dayaWatt: 400,  jamPerHari: 8 },
    { nama: 'AC 1 PK',    dayaWatt: 800,  jamPerHari: 8 },
    { nama: 'AC 1.5 PK',  dayaWatt: 1200, jamPerHari: 8 },
    { nama: 'Kipas Angin', dayaWatt: 50,   jamPerHari: 10 },
  ],
  pencahayaan: [
    { nama: 'Lampu LED 9W',  dayaWatt: 9,  jamPerHari: 6 },
    { nama: 'Lampu LED 15W', dayaWatt: 15, jamPerHari: 6 },
    { nama: 'Lampu TL 36W',  dayaWatt: 36, jamPerHari: 6 },
  ],
  elektronik: [
    { nama: 'TV LED 32"',       dayaWatt: 50,  jamPerHari: 5 },
    { nama: 'TV LED 42"',       dayaWatt: 80,  jamPerHari: 5 },
    { nama: 'Kulkas 1 Pintu',   dayaWatt: 100, jamPerHari: 24 },
    { nama: 'Kulkas 2 Pintu',   dayaWatt: 150, jamPerHari: 24 },
    { nama: 'Rice Cooker',      dayaWatt: 350, jamPerHari: 2 },
    { nama: 'Mesin Cuci',       dayaWatt: 400, jamPerHari: 1 },
  ],
  pompa: [
    { nama: 'Pompa Air 125W',   dayaWatt: 125, jamPerHari: 2 },
    { nama: 'Pompa Air 250W',   dayaWatt: 250, jamPerHari: 2 },
    { nama: 'Pompa Booster',    dayaWatt: 150, jamPerHari: 3 },
  ],
}
```

### Klik preset → auto-fill form:
```tsx
const handlePreset = (preset: typeof presetPerangkat.pendingin[0]) => {
  setValue('nama',       preset.nama)
  setValue('dayaWatt',   preset.dayaWatt)
  setValue('jamPerHari', preset.jamPerHari)
}
```

**Debug checklist**:
- [ ] Live preview kWh update saat watt/jam berubah (useWatch RHF)
- [ ] Slider jam 0–24 tampilkan label "8 jam" bukan angka mentah
- [ ] Edit inline: klik edit → baris jadi input, simpan → kembali ke tabel
- [ ] Delete: confirm dialog "Hapus AC 1 PK?" — bukan langsung hapus
- [ ] Total footer hitung ulang setiap kali ada perubahan
- [ ] Form reset setelah submit berhasil
- [ ] Validasi: daya tidak boleh 0, jam 0.5–24

---

## T3.5 — Halaman Profil & Lokasi

**File**: `src/app/(dashboard)/warga/profil/page.tsx`

### Layout:
```
[PageHeader: "Profil Rumah Saya"]

[Row — 5+7 grid]
  [Form Card]
    title: "Data Hunian"
    
    [Input: Nama Lengkap]
    [Select: Daya Terpasang PLN]
      Options: 450 VA | 900 VA | 1300 VA | 2200 VA | 3500 VA | 5500 VA | Lainnya
    [Select: Tipe Bangunan]
      Options: Rumah Tapak | Ruko | Kontrakan | Apartemen | Lainnya
    [Input: Luas Atap (m²) — optional]
      Helper: "Opsional — membantu estimasi jumlah panel yang muat"
    
    [Divider]
    
    title: "Lokasi Bangunan"
    [p: "Klik pada peta untuk menandai lokasi rumah Anda"]
    [Badge jika sudah pin: "✓ Lokasi sudah ditandai — {lat}, {lng}"]
    
    [Button primary full-width: "Simpan Profil"]
    [Toast sukses: "Profil berhasil disimpan"]

  [Peta Pin — Leaflet, h-[480px]]
    - MapContainer, default center: koordinat paguyuban / Surabaya
    - TileLayer OpenStreetMap
    - Klik peta → taruh Marker draggable
    - Jika sudah ada lokasi sebelumnya → tampilkan marker existing
    - Marker popup: "Lokasi Anda"
    - Tombol "Gunakan Lokasi Saya" → navigator.geolocation
```

### Logic lokasi:
```tsx
const [markerPos, setMarkerPos] = useState<{ lat: number; lng: number } | null>(data?.lokasi ?? null)

// Klik peta → update marker
function MapClickHandler() {
  useMapEvents({
    click(e) {
      setMarkerPos({ lat: e.latlng.lat, lng: e.latlng.lng })
    },
  })
  return null
}

// Simpan ke Firestore
const onSubmit = async (formData) => {
  await updateProfil({
    ...formData,
    lokasi: markerPos,
  })
  toast.success('Profil berhasil disimpan')
}
```

**Debug checklist**:
- [ ] Geolocation permission denied → fallback ke center kota
- [ ] Marker draggable: drag → update state koordinat
- [ ] Form pre-populated dari data existing di Firestore
- [ ] Simpan tanpa pin lokasi → warning tapi boleh (lokasi opsional tapi direkomendasikan)
- [ ] Peta SSR error → dynamic import ssr: false

---

## T3.6 — Halaman Status Paguyuban & Net Metering

**File**: `src/app/(dashboard)/warga/paguyuban/page.tsx`

### Layout:
```
[PageHeader: "Status Paguyuban"]
[Tabs: [Progres Bersama] [Net Metering Saya]]

--- Tab Progres Bersama ---

[Card: Info Paguyuban]
  [Badge Koordinator: nama koordinator]
  Kode paguyuban (read-only), Wilayah, Tanggal dibuat

[Card: Progress Anggota]
  [ProgressBar: X dari Y anggota sudah input data]
  [ProgressBar: X dari Y sudah pin lokasi]
  [Estimasi total: X kWh/hari · Y kWp direkomendasikan kolektif]

[Card: Timeline Paguyuban]
  [Stepper vertikal]
    ● Paguyuban dibuat — {tanggal}
    ○ Pengumpulan data warga — {X%} selesai
    ○ Negosiasi vendor
    ○ Pengajuan net metering PLN
    ○ Instalasi panel

[Card: Pengumuman dari Koordinator]
  [List pengumuman — dari Firestore paguyubans/{id}/announcements]
  Empty: "Belum ada pengumuman dari koordinator"

--- Tab Net Metering Saya ---

[Stepper: 4 langkah sama seperti di koordinator, tapi single-user]

[Card: Checklist Dokumen]
  - [ ] KTP — [Upload] / [✓ Terupload]
  - [ ] Sertifikat/IMB — [Upload]
  - [ ] SPJBTL (nomor kontrak PLN) — [Input teks]
  - [ ] Sertifikat panel — [Upload setelah instalasi]

[InfoBox sky]
  "Koordinator akan mengajukan net metering secara kolektif.
   Siapkan dokumen di atas agar proses berjalan lancar."

[Button: "Tandai Dokumen Siap" → update status di Firestore]
```

**Debug checklist**:
- [ ] Progress bar sinkron dengan data agregat paguyuban
- [ ] Timeline step aktif berubah berdasarkan field `tahap` di Firestore paguyuban
- [ ] Upload dokumen → Firebase Storage `netmetering/{uid}/{docType}`
- [ ] Status dokumen update real-time

---

## T3.7 — Komponen: DeviceForm & DeviceTable

**File**: `src/components/warga/DeviceForm.tsx`

```tsx
// Props: onSubmit: (data: Omit<Perangkat,'id'>) => Promise<void>
// React Hook Form + Zod validation
// Schema:
const schema = z.object({
  nama:       z.string().min(2, 'Nama minimal 2 karakter'),
  dayaWatt:   z.number().min(1, 'Daya minimal 1 watt').max(50000),
  jamPerHari: z.number().min(0.5).max(24),
  jumlahUnit: z.number().int().min(1).max(50),
  kategori:   z.enum(['pendingin','pencahayaan','elektronik','pompa','lainnya']),
})
```

**File**: `src/components/warga/DeviceTable.tsx`

```tsx
// Props: perangkat: Perangkat[], onEdit: ..., onDelete: ...
// Sortable by kWh desc (default)
// Kategori icon map:
const kategoriIcon = {
  pendingin:    <Wind size={16} />,
  pencahayaan:  <Lightbulb size={16} />,
  elektronik:   <Monitor size={16} />,
  pompa:        <Droplets size={16} />,
  lainnya:      <Package size={16} />,
}
```

**Debug checklist**:
- [ ] kWh per baris: `(dayaWatt × jamPerHari × jumlahUnit) / 1000` — round 2 desimal
- [ ] Total footer: sum semua baris
- [ ] Edit inline: form mini dalam row, bukan modal
- [ ] Animasi: row baru masuk dengan fade+slide dari bawah

---

## T3.8 — Komponen: ROIPersonalCard & DonutChart

**File**: `src/components/warga/ROIPersonalCard.tsx`

```tsx
// Mini version dari useROIPersonal
// Card layout:
//   [title: "Simulasi ROI Personal"]
//   [2 angka besar: Break-even Mandiri · Break-even Kolektif]
//   [Mini LineChart: 200px height, 10 tahun]
//   [Highlight chip: "Hemat Rp X dengan kolektif"]
//   [Disclaimer kecil: *estimasi, bukan janji vendor]
```

**File**: `src/components/dashboard/DonutCard.tsx`

```tsx
// Props: data: {name: string, value: number, color: string}[]
// Recharts PieChart innerRadius={60} outerRadius={90}
// Center: total kWh
// Legend: di bawah chart, horizontal
// Colors: ['#0284c7','#0ea5e9','#38bdf8','#7dd3fc','#bae6fd']
```

**Debug checklist**:
- [ ] DonutChart tidak error jika semua value 0 (perangkat kosong)
- [ ] Legend truncate nama panjang dengan ellipsis
- [ ] Chart label tidak overlap di mobile

---

## T3.9 — Komponen: PinLocationMap

**File**: `src/components/warga/PinLocationMap.tsx`

```tsx
'use client'
// Dynamic import di halaman profil (ssr: false)

import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix Leaflet icon Next.js:
const markerIcon = L.icon({
  iconUrl:      '/marker-icon.png',       // taruh di /public
  iconRetinaUrl:'/marker-icon-2x.png',
  shadowUrl:    '/marker-shadow.png',
  iconSize:     [25, 41],
  iconAnchor:   [12, 41],
  popupAnchor:  [1, -34],
})

interface Props {
  position:    { lat: number; lng: number } | null
  onPosChange: (pos: { lat: number; lng: number }) => void
}

// DraggableMarker: marker bisa di-drag untuk adjust posisi
function DraggableMarker({ position, onPosChange }: Props) {
  const markerRef = useRef<L.Marker>(null)
  const eventHandlers = useMemo(() => ({
    dragend() {
      const m = markerRef.current
      if (m) onPosChange(m.getLatLng())
    },
  }), [onPosChange])

  if (!position) return null
  return <Marker draggable eventHandlers={eventHandlers} position={position} ref={markerRef} icon={markerIcon} />
}
```

**Debug checklist**:
- [ ] Marker icon muncul (bukan broken image)
- [ ] Drag marker → koordinat di form update
- [ ] "Gunakan lokasi saya" → browser permission dialog → marker pindah
- [ ] Map height fixed 480px, tidak collapse

---

## T3.10 — Sistem Notifikasi

**Firestore structure**:
```
notifications/
  {uid}/
    messages/
      {notifId}/
        type: 'reminder' | 'announcement' | 'roi_update' | 'vendor_response'
        title: string
        body:  string
        read:  boolean
        createdAt: timestamp
```

**File**: `src/hooks/useNotifications.ts`

```ts
// onSnapshot notifications/{uid}/messages query order by createdAt desc limit 20
// Return: { notifs, unreadCount, markAsRead, markAllRead }
```

**Topbar bell icon**:
```tsx
// Badge merah jika unreadCount > 0
// Klik → Popover/Sheet dengan list notifikasi
// Setiap item: icon type + title + waktu relatif ("2 jam lalu")
// Klik item → markAsRead + navigate ke halaman terkait
```

**Koordinator kirim notifikasi** (dari halaman Koordinasi):
```ts
// Function: sendNotificationToAllWarga(paguyubanId, message)
// Loop anggota paguyuban → batch write ke notifications/{uid}/messages
import { writeBatch } from 'firebase/firestore'

async function sendToAll(paguyubanId: string, title: string, body: string) {
  const anggota = await getWargaByPaguyuban(paguyubanId)
  const batch = writeBatch(db)
  anggota.forEach(w => {
    const ref = doc(collection(db, `notifications/${w.uid}/messages`))
    batch.set(ref, { type: 'announcement', title, body, read: false, createdAt: new Date() })
  })
  await batch.commit()
}
```

**Debug checklist**:
- [ ] Badge count real-time
- [ ] Mark all read → badge hilang
- [ ] Navigasi dari notif ke halaman yang tepat

---

## T3.11 — UI Polish & Animasi

### Loading States
```tsx
// Setiap halaman: Skeleton saat loading=true
// Pattern:
if (loading) return <DashboardSkeleton />

// DashboardSkeleton:
// - 3 SkeletonCard (stat)
// - 1 SkeletonCard tall (map/chart)
// - animate-pulse bg-sky-100
```

### Page Entry Animation
```tsx
// Pakai framer-motion di layout wrapper
import { motion, AnimatePresence } from 'framer-motion'

// Setiap halaman wrap dengan:
<motion.div
  initial={{ opacity: 0, y: 12 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.25, ease: 'easeOut' }}
>
  {children}
</motion.div>
```

### Stat Card Stagger
```tsx
// Row stat cards: masing-masing delay bertahap
const stagger = { hidden: { opacity:0, y:10 }, show: { opacity:1, y:0 } }
const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } }

<motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-3 gap-4">
  {stats.map(s => <motion.div key={s.label} variants={stagger}><StatCard {...s}/></motion.div>)}
</motion.div>
```

### Hover Effects (Tailwind only)
```
Card: hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-200
Button: active:scale-[0.98] transition-transform
Nav item: hover:bg-sky-50 transition-colors duration-150
```

### Toast Notifications
```tsx
// shadcn/ui Toaster — sudah di-install Task 1
// Posisi: bottom-right
// Variants: success (hijau), error (merah), info (sky)
// Durasi: 4000ms
```

**Debug checklist**:
- [ ] Animasi tidak menyebabkan layout shift (CLS > 0)
- [ ] `prefers-reduced-motion` → disable framer-motion: `useReducedMotion()`
- [ ] Skeleton dimensi sama persis dengan konten asli (no reflow)

---

## T3.12 — Optimasi Performa

### Image & Asset
```tsx
// Logo GELAR: SVG inline (bukan <img>)
// Tidak ada gambar besar; chart & map rendered
// Leaflet tile: lazy load via browser default
```

### Code Splitting
```tsx
// Recharts: sudah auto code-split via Next.js
// Leaflet: dynamic import ssr: false (sudah di T2.5, T3.5)
// jsPDF: dynamic import hanya saat klik "Generate Laporan"
const { jsPDF } = await import('jspdf')
```

### Firebase Read Optimization
```ts
// Gunakan onSnapshot (real-time) hanya untuk:
//   - Data warga sendiri (useWarga)
//   - Data paguyuban koordinator (usePaguyuban)
// Gunakan getDoc (one-time) untuk:
//   - Data vendor (static)
//   - User profile (jarang berubah)

// Firestore indexes yang perlu dibuat:
// Collection: wargaData, field: paguyubanId ASC + updatedAt DESC
```

### next.config.js
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['firebasestorage.googleapis.com'],
  },
  // Transpile Leaflet
  transpilePackages: ['leaflet'],
}
module.exports = nextConfig
```

**Debug checklist**:
- [ ] `next build` → bundle size Recharts < 200KB (sudah tree-shaken)
- [ ] Lighthouse score: Performance > 85
- [ ] Tidak ada `console.error` di production build

---



## T3 — Debug Log Template

```
Bug: ____________________________________________
File: ___________________________________________
Root cause: _____________________________________
Fix: ____________________________________________
Tested: [ ] ya   Tanggal: _______________________
```

---

## T3 — Definition of Done (Final)

### Fungsional:
- [ ] Seluruh 8 halaman accessible dan fungsional
- [ ] Semua kalkulasi kWh, kWp, ROI terverifikasi akurat
- [ ] Real-time sync Firestore bekerja lintas device
- [ ] Export laporan PDF berhasil
- [ ] Notifikasi real-time berfungsi

### Teknis:
- [ ] `npm run build` sukses — 0 TypeScript error
- [ ] `npm run lint` — 0 warning
- [ ] Leaflet SSR error tidak ada di production
- [ ] Bundle size: < 500KB first load JS

### UX:
- [ ] Responsive di 375px, 768px, 1280px
- [ ] Loading skeleton di semua halaman (tidak ada blank flash)
- [ ] Empty states semua halaman terdefinisi
- [ ] Form validation — semua field punya pesan error ramah
- [ ] Design konsisten: warna sky-blue, font Plus Jakarta Sans, card style identik

### Deploy:
- [ ] Live di Vercel → URL bagikan
- [ ] Firebase security rules aktif
- [ ] Environment variables production ter-set

---

## Ringkasan 3-Phase Task

| Phase | Scope | Est. Hari |
|---|---|---|
| Task 1 | Setup, Auth, Layout Shell | 3–4 hari |
| Task 2 | Koordinator (4 halaman + komponen) | 4–5 hari |
| Task 3 | Warga (4 halaman) + Polish + Deploy | 4–5 hari |
| **Total** | **Full platform** | **11–14 hari** |
