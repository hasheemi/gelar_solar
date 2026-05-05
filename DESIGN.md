# GELAR — Design System & UI Specification

> Platform komunitas perencanaan panel surya bersama berbasis data konsumsi warga.
> Framework: **Next.js 14 (App Router)** + **Tailwind CSS** + **shadcn/ui**

---

## 1. Brand Identity

| Atribut | Nilai |
|---|---|
| Nama Produk | GELAR |
| Tagline | *Gerakan Energi Lokal, Aksi Nyata* |
| Persona | Komunitas, terpercaya, berbasis data, accessible |

---

## 2. Color Palette

Tema: **Sky Blue · Black · White** — terinspirasi dari estetika dashboard energi modern (bersih, ringan, informatif).

```css
/* tailwind.config.ts — extend colors */
colors: {
  sky: {
    50:  '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',   /* primary brand */
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  gelar: {
    bg:        '#f0f9ff',   /* page background — sky-50 */
    card:      '#ffffff',
    surface:   '#f8fafc',   /* secondary surface — slate-50 */
    border:    '#e0f2fe',   /* sky-100 */
    primary:   '#0ea5e9',   /* sky-500 — CTA, active states */
    primaryDk: '#0284c7',   /* sky-600 — hover */
    accent:    '#38bdf8',   /* sky-400 — charts, highlights */
    dark:      '#0f172a',   /* slate-900 — headings */
    body:      '#334155',   /* slate-700 — body text */
    muted:     '#64748b',   /* slate-500 — labels, captions */
    faint:     '#94a3b8',   /* slate-400 — placeholders */
    success:   '#10b981',
    warning:   '#f59e0b',
    danger:    '#ef4444',
  }
}
```

### Usage Rules
- **Background halaman**: `gelar-bg` (sky-50)
- **Card/panel**: `white` dengan border `gelar-border` (sky-100) + `shadow-sm`
- **Primary CTA button**: `gelar-primary` bg + white text
- **Heading h1/h2**: `gelar-dark` (slate-900)
- **Body text**: `gelar-body` (slate-700)
- **Label/caption**: `gelar-muted` (slate-500)
- **Stat angka besar**: `gelar-dark` weight 700
- **Chart bars/lines**: `gelar-primary` (solid) + `gelar-accent` (softer)
- **Koordinator badge**: `sky-100` bg + `sky-700` text
- **Warga badge**: `emerald-100` bg + `emerald-700` text

---

## 3. Typography

```css
/* globals.css / font setup */
font-family: 'Inter', 'Plus Jakarta Sans', sans-serif;

/* Heading display (h1 halaman) */
font: 700 28px/1.2 'Plus Jakarta Sans';
color: gelar-dark;

/* Section heading (h2) */
font: 600 20px/1.3 'Plus Jakarta Sans';

/* Card title */
font: 600 15px/1.4 Inter;

/* Body */
font: 400 14px/1.6 Inter;

/* Label / caption */
font: 500 12px/1.4 Inter;
letter-spacing: 0.02em;

/* Stat number */
font: 700 28–32px/1 'Plus Jakarta Sans';
```

Install:
```bash
npm install @fontsource/plus-jakarta-sans @fontsource/inter
```

---

## 4. Spacing & Layout

```
Page max-width:  1280px
Page padding-x:  24px (mobile: 16px)
Sidebar width:   240px (collapsed: 64px)
Topbar height:   64px
Card padding:    20px 24px
Card gap (grid): 16px
Section gap:     24px
```

### Grid Sistem
```
Dashboard grid:  12-column
Stat cards:      3-col (koordinator) / 4-col (warga)
Main content:    8-col + 4-col sidebar panel
Map + chart:     7-col + 5-col
Mobile:          1-col stack
```

---

## 5. Component Inventory

### 5.1 Topbar
```
[Logo GELAR]  [Nav: Dashboard · Peta · ROI · Koordinasi · Pengaturan]  ──────  [Notif 🔔] [Avatar + Nama]
```
- Height: 64px, `bg-white border-b border-gelar-border`
- Logo: teks bold sky-600 + ikon matahari SVG kecil
- Active nav: pill `bg-sky-100 text-sky-700` rounded-full
- Avatar: `w-8 h-8 rounded-full`

### 5.2 Sidebar (Mobile)
- Drawer dari kiri, overlay `bg-black/30`
- Item aktif: `bg-sky-50 border-l-2 border-sky-500 text-sky-700`

### 5.3 Stat Card
```tsx
<StatCard
  label="Total Konsumsi"
  value="284.5"
  unit="kWh/hari"
  change="+12%"   // optional
  trend="up"      // "up"|"down"|"flat"
  icon={<BoltIcon/>}
/>
```
- `bg-white rounded-2xl border border-gelar-border shadow-sm p-5`
- Icon container: `w-10 h-10 rounded-xl bg-sky-100 text-sky-600`
- Value: `text-3xl font-bold text-gelar-dark`
- Label: `text-xs font-medium text-gelar-muted uppercase tracking-wide`
- Trend chip: green/red `text-xs font-medium`

### 5.4 Chart Card (Generation vs Consumption)
- Library: **Recharts**
- Bar chart: `fill={sky-500}` untuk generated, `fill={sky-200}` untuk consumed
- Tooltip: `bg-gelar-dark text-white rounded-xl px-3 py-2 text-xs`
- Toggle Daily/Weekly/Monthly: pill group `bg-sky-50 rounded-full`

### 5.5 Map Card (Leaflet GIS)
- Tile: `https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`
- Marker warna: merah = konsumsi tinggi, biru = normal, hijau = sudah pasang panel
- Legend: floating card bottom-right di dalam map container
- Border: `rounded-2xl overflow-hidden border border-gelar-border`

### 5.6 Donut Chart (Net Energy Balance)
- Library: **Recharts** `PieChart`
- 3 segmen: Produced (sky-400), Consumed (sky-700), Estimate (sky-200)
- Center label: angka besar + keterangan kecil
- Teks kiri-kanan: label + nilai kWh

### 5.7 Progress Bar
```tsx
<ProgressBar label="Data terkumpul" value={68} total={100} unit="%" color="sky" />
```
- Track: `bg-sky-100 rounded-full h-2`
- Fill: `bg-sky-500 rounded-full transition-all`

### 5.8 Feature Card (Koordinasi / Vendor)
- `bg-gradient-to-br from-sky-500 to-sky-700 rounded-2xl text-white p-5`
- Sub-stats row: `bg-white/10 rounded-xl px-3 py-2 text-xs`

### 5.9 Form Input
```
input:  bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm
        focus:border-sky-500 focus:ring-2 focus:ring-sky-100
select: sama dengan input
label:  text-xs font-medium text-gelar-muted mb-1
```

### 5.10 Button Variants
```
Primary:   bg-sky-500 hover:bg-sky-600 text-white rounded-xl px-5 py-2.5
Secondary: bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded-xl
Ghost:     bg-transparent hover:bg-sky-50 text-sky-600
Danger:    bg-red-50 hover:bg-red-100 text-red-600 border border-red-200
```

### 5.11 Badge / Tag
```
Koordinator: bg-sky-100 text-sky-700 text-xs font-medium px-2.5 py-0.5 rounded-full
Warga:       bg-emerald-100 text-emerald-700 ...
Status OK:   bg-green-100 text-green-700 ...
Warning:     bg-amber-100 text-amber-700 ...
```

### 5.12 Table (Daftar Warga / Perangkat)
```
thead: bg-gelar-surface text-gelar-muted text-xs uppercase tracking-wide
tbody row: bg-white hover:bg-sky-50 border-b border-gelar-border
```

---

## 6. Page-by-Page Layout Spec

### 6.1 Landing / Auth Pages
- Fullscreen: `bg-gradient-to-br from-sky-50 via-white to-sky-100`
- Card center: `bg-white rounded-3xl shadow-xl border border-sky-100 max-w-md p-8`
- Illustrasi: SVG matahari + panel sederhana di sisi kanan (desktop)

### 6.2 Koordinator — Dashboard Utama
```
[Topbar]
[PageHeader: "Dashboard Paguyuban RT-05 Keputih"  ──  [Filter] [+ Add Widget] [Create Report]]

Row 1 — Stat Cards (3-col):
  [Total Warga Terdaftar]  [Total Konsumsi kWh/hari]  [Rekomendasi kWp Kolektif]

Row 2 — Main Content (7+5):
  [Peta GIS Interaktif — Leaflet]          [Progress Kelengkapan Data
                                              Bar progress + daftar warga recent]

Row 3 — Chart + Balance (8+4):
  [Chart: Konsumsi vs Rekomendasi Panel]   [ROI Quick Summary
   Recharts BarChart per kategori rumah]    Break-even · Penghematan/bulan · Total kWp]
```

### 6.3 Koordinator — Halaman Peta GIS
```
[Topbar]
[PageHeader: "Peta Distribusi Konsumsi Energi"]

[Full-width map — Leaflet h-[600px]]
[Filter panel floating: daya VA, konsumsi, status data]

Row below:
  [Tabel ringkasan per titik/rumah — nama, VA, kWh, status panel]
```

### 6.4 Koordinator — Halaman Simulasi ROI
```
[Topbar]
[PageHeader: "Simulasi ROI Kolektif"]

Row 1 (3-col stat):
  [Total Biaya Estimasi]  [Penghematan/Bulan]  [Break-even Point]

Row 2 (7+5):
  [Line Chart: akumulasi penghematan 10 tahun]  [Input Parameter ROI:
                                                  - Jumlah rumah, avg VA
                                                  - Harga listrik/kWh
                                                  - Harga panel/kWp
                                                  [Hitung Ulang]]

Row 3 (full):
  [Tabel per-rumah: Nama · VA · kWh · kWp rec · Biaya mandiri · Biaya kolektif · Selisih]
```

### 6.5 Koordinator — Halaman Koordinasi
```
[Topbar]
[PageHeader: "Koordinasi Vendor & PLN"]

Tabs: [Vendor] [Net Metering PLN] [Export Laporan]

Tab Vendor:
  [Grid kartu vendor: nama, rating, harga/kWp, area layanan, tombol Request Penawaran]

Tab Net Metering:
  [Stepper progress: Persyaratan → Upload Dokumen → Review PLN → Approved]
  [Daftar status per warga]

Tab Export:
  [Pilih format PDF/Excel, checklist konten, tombol Generate]
```

### 6.6 Warga — Dashboard Personal
```
[Topbar]
[PageHeader: "Halo, Budi — RT-05 Keputih"]

Row 1 (4-col stat):
  [Konsumsi kWh/hari]  [Rekomendasi kWp]  [Penghematan Est./Bulan]  [Status Paguyuban]

Row 2 (5+7):
  [Donut: Konsumsi per kategori       [Ringkasan Perangkat Aktif
   perangkat — AC, TV, Pompa...]       + tombol Tambah Perangkat]

Row 3 (6+6):
  [ROI Personal: break-even,          [Status Kolektif Paguyuban:
   mandiri vs kolektif chart]           progress bar anggota, timeline]
```

### 6.7 Warga — Input Perangkat
```
[Topbar]
[PageHeader: "Data Konsumsi Saya"]

Row (4+8):
  [Form Tambah Perangkat:              [Tabel Perangkat:
   - Nama (preset dropdown)             Nama · Daya · Jam/hari · kWh/hari · Aksi
   - Daya watt                          [Edit] [Hapus]
   - Jam pemakaian/hari                 Footer: Total = X kWh/hari
   - Jumlah unit                       ]
   [Preset: AC, TV, Kulkas, Pompa...]
   [Tambah Perangkat]]
```

### 6.8 Warga — Profil & Lokasi
```
[Topbar]
[PageHeader: "Profil Rumah Saya"]

Row (5+7):
  [Form Profil:                        [Peta pin lokasi — Leaflet
   - Nama lengkap                       interaktif, bisa drag marker]
   - Daya terpasang VA
   - Tipe bangunan
   - Luas atap (opsional)
   [Simpan Profil]]
```

---

## 7. Micro-interaction & Animation

- Page transition: `fade` 150ms via Next.js layout
- Stat card mount: stagger `opacity-0 → opacity-100 translateY(8px→0)` 200–400ms
- Chart entry: Recharts built-in `animationDuration={800}`
- Progress bar fill: `transition-all duration-700 ease-out`
- Button hover: `transition-colors duration-150`
- Map markers: bounce entry via Leaflet DivIcon CSS
- Skeleton loading: `animate-pulse bg-sky-100 rounded-xl` placeholder

---

## 8. Responsive Breakpoints

| Breakpoint | Layout |
|---|---|
| `< 640px` | Stack semua, sidebar jadi bottom nav 4 tab |
| `640–1024px` | 2-col grid, sidebar collapsed (icon only) |
| `> 1024px` | Full layout, sidebar expanded |

---

## 9. File & Folder Structure

```
gelar/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx              ← Topbar + Sidebar wrapper
│   │   ├── page.tsx                ← redirect ke /koordinator atau /warga
│   │   ├── koordinator/
│   │   │   ├── page.tsx            ← Dashboard utama koordinator
│   │   │   ├── peta/page.tsx
│   │   │   ├── roi/page.tsx
│   │   │   └── koordinasi/page.tsx
│   │   └── warga/
│   │       ├── page.tsx            ← Dashboard personal warga
│   │       ├── perangkat/page.tsx
│   │       └── profil/page.tsx
├── components/
│   ├── layout/
│   │   ├── Topbar.tsx
│   │   ├── Sidebar.tsx
│   │   └── PageHeader.tsx
│   ├── dashboard/
│   │   ├── StatCard.tsx
│   │   ├── ChartCard.tsx
│   │   ├── MapCard.tsx
│   │   ├── DonutCard.tsx
│   │   ├── ProgressCard.tsx
│   │   └── ROISummaryCard.tsx
│   ├── koordinator/
│   │   ├── MemberTable.tsx
│   │   ├── VendorCard.tsx
│   │   ├── NetMeteringStepper.tsx
│   │   └── ExportPanel.tsx
│   ├── warga/
│   │   ├── DeviceForm.tsx
│   │   ├── DeviceTable.tsx
│   │   ├── ROIPersonalCard.tsx
│   │   └── PinLocationMap.tsx
│   └── ui/
│       ├── Badge.tsx
│       ├── Button.tsx
│       ├── ProgressBar.tsx
│       └── SkeletonCard.tsx
├── lib/
│   ├── calculations.ts             ← ROI, kWh, kWp formulas
│   ├── firebase.ts
│   └── utils.ts
├── hooks/
│   ├── usePaguyuban.ts
│   ├── useWarga.ts
│   └── useROI.ts
├── types/
│   └── index.ts
└── tailwind.config.ts
```

---

## 10. Key Dependencies

```json
{
  "next": "14.x",
  "react": "18.x",
  "tailwindcss": "3.x",
  "recharts": "^2.x",
  "leaflet": "^1.x",
  "react-leaflet": "^4.x",
  "firebase": "^10.x",
  "@shadcn/ui": "latest",
  "lucide-react": "latest",
  "react-hook-form": "^7.x",
  "zod": "^3.x",
  "@fontsource/plus-jakarta-sans": "latest",
  "@fontsource/inter": "latest"
}
```

---

## 11. Design Tokens — Tailwind Classes Cheatsheet

| Elemen | Class |
|---|---|
| Page bg | `bg-sky-50 min-h-screen` |
| Card | `bg-white rounded-2xl border border-sky-100 shadow-sm` |
| Card hover | `hover:shadow-md transition-shadow` |
| Section title | `text-xl font-semibold text-slate-900` |
| Muted text | `text-sm text-slate-500` |
| Primary btn | `bg-sky-500 hover:bg-sky-600 text-white rounded-xl px-5 py-2.5 font-medium` |
| Secondary btn | `bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded-xl` |
| Input | `bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-100 focus:border-sky-500` |
| Badge sky | `bg-sky-100 text-sky-700 text-xs font-medium px-2.5 py-0.5 rounded-full` |
| Stat value | `text-3xl font-bold text-slate-900` |
| Icon container | `w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-sky-600` |
| Divider | `border-t border-sky-100` |
| Gradient card | `bg-gradient-to-br from-sky-500 to-sky-700 text-white rounded-2xl` |
