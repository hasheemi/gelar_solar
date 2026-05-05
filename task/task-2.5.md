# GELAR — Task 2.5: Landing Page & About Page (Public)

> **Scope**: 2 halaman publik — Landing Home dan About (Visi Misi & Alur Kerja). Halaman ini diakses sebelum login, berfungsi sebagai wajah publik GELAR.
> **Prerequisite**: Task 1 selesai (layout shell, font, design token tersedia).
> **Insert setelah**: Task 2 (Koordinator Dashboard) — bisa dikerjakan paralel dengan Task 2.
> **Estimasi**: 2–3 hari
> **Style reference**: Estetika bold editorial — hero teks besar, foto real, section rhythm vertikal kuat (lihat referensi Aerora).

---

## Checklist Progress

- [ ] T2.5-1  Navbar Publik (Landing)
- [ ] T2.5-2  Hero Section
- [ ] T2.5-3  About Mini Section (teaser di Home)
- [ ] T2.5-4  How It Works / 4 Langkah
- [ ] T2.5-5  Stats Counter Section
- [ ] T2.5-6  Paguyuban Showcase (Projects analog)
- [ ] T2.5-7  Testimonial / Social Proof
- [ ] T2.5-8  CTA Footer Section
- [ ] T2.5-9  Public Footer
- [ ] T2.5-10 Halaman About — Hero & Visi Misi
- [ ] T2.5-11 Halaman About — Tim & Nilai
- [ ] T2.5-12 Halaman About — Alur Kerja (full flow)
- [ ] T2.5-13 Halaman About — FAQ
- [ ] T2.5-14 Animasi & Polish Landing
- [ ] T2.5-15 Responsiveness & SEO Meta

---

## Struktur File

```
src/app/
├── (public)/
│   ├── layout.tsx          ← Navbar Publik + Footer publik
│   ├── page.tsx            ← Landing Home
│   └── about/
│       └── page.tsx        ← About: Visi Misi & Alur Kerja
src/components/
└── landing/
    ├── Navbar.tsx
    ├── HeroSection.tsx
    ├── AboutTeaser.tsx
    ├── HowItWorks.tsx
    ├── StatsSection.tsx
    ├── ShowcaseSection.tsx
    ├── TestimonialSection.tsx
    ├── CTASection.tsx
    ├── PublicFooter.tsx
    └── about/
        ├── AboutHero.tsx
        ├── VisiMisi.tsx
        ├── TeamSection.tsx
        ├── WorkflowFull.tsx
        └── FAQSection.tsx
```

---

## T2.5-1 — Navbar Publik

**File**: `src/components/landing/Navbar.tsx`

### Layout:
```
[Logo GELAR]  ←  flex-1
[Nav links: Home · Tentang · Cara Kerja · Kontak]   ← hidden md:flex
[CTA Button: "Masuk / Daftar"]  ← primary pill button
[Hamburger]  ← md:hidden
```

### Styling (referensi Aerora navbar):
```tsx
// Sticky top-0 z-50
// Default state: bg-transparent text-white (di atas hero)
// Scrolled state (>80px): bg-white/90 backdrop-blur-md border-b border-sky-100 text-gelar-dark
// Transisi: transition-all duration-300

// Logo: SVG ikon matahari kecil (kuning #FCD34D) + teks "GELAR" bold sky-600
//        Saat scrolled: logo teks tetap sky-600

// Nav links: text-sm font-medium
//   Default (di hero): text-white/90 hover:text-white
//   Scrolled: text-slate-600 hover:text-sky-600
//   transition-colors duration-150

// CTA Button:
//   Default: bg-white text-gelar-dark rounded-full px-5 py-2 text-sm font-semibold
//   Scrolled: bg-sky-500 text-white rounded-full px-5 py-2
//   hover: scale-[1.03] transition-transform

// Mobile drawer: Sheet dari kiri, logo + nav items vertikal + CTA
```

### Scroll detection:
```tsx
'use client'
const [scrolled, setScrolled] = useState(false)
useEffect(() => {
  const handler = () => setScrolled(window.scrollY > 80)
  window.addEventListener('scroll', handler, { passive: true })
  return () => window.removeEventListener('scroll', handler)
}, [])
```

**Debug checklist**:
- [ ] Navbar transparan di atas hero, putih setelah scroll
- [ ] Mobile: hamburger buka drawer, tutup saat klik link
- [ ] Active link highlight berdasarkan `usePathname()`
- [ ] CTA button navigasi ke `/login`

---

## T2.5-2 — Hero Section

**File**: `src/components/landing/HeroSection.tsx`

### Layout (referensi Aerora hero — bold, full-height, foto BG):
```
[Section: min-h-screen relative overflow-hidden]

  [Background Layer]
    - Foto langit biru + panel surya / atap rumah
    - Overlay gradient: from-slate-900/70 via-slate-900/40 to-transparent
    - Subtle animated gradient blob: sky-500/20 blurred, bergerak lambat

  [Content — absolute inset center-left, max-w-2xl, px-6 md:px-16]
    [Badge pill: "🌞 Platform Energi Surya Komunitas" — bg-sky-500/20 border border-sky-400/40 text-sky-200]

    [h1 display — 56–80px, font-display font-bold text-white leading-[1.05]]
      "Wujudkan
      Panel Surya
      Bersama."

    [p — text-lg text-white/80 max-w-lg mt-4 leading-relaxed]
      "GELAR membantu komunitas RT/RW merencanakan,
       mengkalkulasi, dan mengadakan panel surya secara
       kolektif — lebih akurat, lebih hemat, lebih mudah."

    [CTA Row — mt-8 flex gap-3]
      [Button primary: "Mulai Sekarang" → /register]
        bg-sky-500 hover:bg-sky-400 text-white rounded-full px-7 py-3.5
        font-semibold text-base shadow-lg shadow-sky-500/30
      [Button ghost: "Pelajari Lebih Lanjut" → scroll ke #how-it-works]
        border border-white/40 text-white hover:bg-white/10 rounded-full px-7 py-3.5

  [Stats Row — absolute bottom-10 left-0 right-0 px-16 hidden md:flex gap-8]
    [Stat: "4.5–5.1 kWh/m²" label="Radiasi surya Indonesia/hari"]
    [Divider vertikal]
    [Stat: "98 MWp" label="PLTS atap terpasang (2023)"]
    [Divider vertikal]
    [Stat: "3.600 MWp" label="Target PLTS nasional 2025"]

  [Scroll indicator — absolute bottom-6 center: ikon panah bawah animate-bounce]
```

### Background image:
```tsx
// Gunakan Next.js Image dengan fill + objectFit cover
// Placeholder: bg-gradient-to-br from-sky-900 to-slate-900 (jika belum ada foto)
// Alt text: "Panel surya di atas atap rumah di Indonesia"

import Image from 'next/image'
// Photo: /public/images/hero-solar.jpg
// Sumber bebas: Unsplash solar panel Indonesia
```

### Animasi hero text (Framer Motion):
```tsx
// Stagger masuk dari bawah: badge → h1 → p → buttons → stats
const variants = {
  hidden: { opacity: 0, y: 30 },
  show:   { opacity: 1, y: 0 },
}
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } }
}
```

**Debug checklist**:
- [ ] Hero full-height di semua ukuran layar
- [ ] Teks terbaca di atas foto (overlay cukup gelap, contrast ratio > 4.5:1)
- [ ] CTA "Pelajari Lebih Lanjut" scroll smooth ke section #how-it-works
- [ ] Mobile: h1 font-size scale ke 36–42px
- [ ] Stat row hidden di mobile, visible di md+

---

## T2.5-3 — About Mini (Teaser di Home)

**File**: `src/components/landing/AboutTeaser.tsx`

### Layout (referensi Aerora "About Us" section — teks besar + foto scattered):
```
[Section: py-24 bg-white]

  [Label kecil: "Tentang GELAR" — text-xs font-semibold tracking-widest text-sky-500 uppercase]

  [h2 — text-4xl md:text-5xl font-bold text-gelar-dark max-w-3xl leading-tight mt-3]
    "GELAR adalah platform komunitas
     yang mengubah cara warga Indonesia
     beralih ke energi surya."

  [p — text-lg text-gelar-body max-w-2xl mt-4]
    "Kami percaya transisi energi bukan hanya urusan pemerintah atau korporasi.
     Dengan data konsumsi yang tepat dan koordinasi kolektif, setiap RT/RW
     bisa memasang panel surya lebih cerdas dan lebih hemat."

  [Photo collage row — mt-12 flex gap-4 overflow-visible]
    Foto 1: w-64 h-48 rounded-3xl object-cover rotate-[-3deg] shadow-xl  (foto atap/panel)
    Foto 2: w-72 h-56 rounded-3xl object-cover rotate-[1.5deg] shadow-xl mt-6 (foto warga/komunitas)
    Foto 3: w-56 h-44 rounded-3xl object-cover rotate-[-1deg] shadow-xl mt-2  (foto survei/instalasi)

  [Link: "Selengkapnya tentang kami →" → /about]
    text-sky-600 font-semibold hover:text-sky-500 mt-8 inline-flex items-center gap-2
    ChevronRight icon 16px
```

### Foto placeholder:
```
/public/images/about-1.jpg  ← panel surya atap
/public/images/about-2.jpg  ← komunitas RT berkumpul
/public/images/about-3.jpg  ← teknisi instalasi
```

**Debug checklist**:
- [ ] Foto rotate tidak terpotong (overflow-visible di parent, clip hanya di card)
- [ ] Link menuju `/about` page
- [ ] Mobile: foto collage stack vertikal (flex-col md:flex-row)

---

## T2.5-4 — How It Works (4 Langkah)

**File**: `src/components/landing/HowItWorks.tsx`

### Layout (referensi Aerora "4 Steps" — 2 kolom zigzag nomor + foto):
```
[Section id="how-it-works": py-24 bg-gelar-bg]

  [Header kiri]
    [Label: "Step by Step"]
    [h2: "Pasang Panel Surya dalam Empat Langkah." — text-4xl font-bold max-w-xs]

  [Grid 2x2 — mt-12 grid grid-cols-1 md:grid-cols-2 gap-8]

    Step 1:  [Nomor "01" kecil abu] [h3: "Buat atau Bergabung ke Paguyuban"]
              [p: deskripsi singkat]
              [Foto: warga RT berkumpul — rounded-2xl h-52 object-cover mt-4]

    Step 2:  [Nomor "02"] [h3: "Input Data Perangkat & Konsumsi Daya"]
              [p: deskripsi]
              [Foto: seseorang memasukkan data di handphone — h-52 rounded-2xl]

    Step 3:  [Nomor "03"] [h3: "Koordinator Analisis & Simulasi ROI"]
              [p: deskripsi]
              [Foto: dashboard di laptop — h-52 rounded-2xl]

    Step 4:  [Nomor "04" — bg-sky-500 text-white circle 32px]
              [h3: "Pengadaan Kolektif & Instalasi Panel"]
              [p: deskripsi]
              [Foto + Stats overlay]
                Foto: panel surya terpasang di atap
                Stats floating card kanan-bawah:
                  "20–30% lebih hemat" dengan label "vs. instalasi mandiri"
```

### Data steps:
```ts
const steps = [
  {
    no: '01',
    title: 'Buat atau Bergabung ke Paguyuban',
    desc: 'Koordinator wilayah membuat paguyuban digital untuk RT/RW dan membagikan kode undangan ke warga. Hanya butuh 2 menit.',
    image: '/images/step-1-community.jpg',
  },
  {
    no: '02',
    title: 'Input Data Perangkat & Konsumsi Daya',
    desc: 'Setiap warga menginput daftar perangkat elektronik dan jam pemakaian. Sistem otomatis menghitung kebutuhan energi harian.',
    image: '/images/step-2-input.jpg',
  },
  {
    no: '03',
    title: 'Koordinator Analisis & Simulasi ROI',
    desc: 'Dashboard agregat menampilkan total kebutuhan kolektif, peta GIS konsumsi, dan simulasi ROI — break-even point, penghematan per bulan.',
    image: '/images/step-3-dashboard.jpg',
  },
  {
    no: '04',
    title: 'Pengadaan Kolektif & Instalasi Panel',
    desc: 'Koordinasi dengan vendor panel surya lokal dan pengajuan net metering ke PLN dilakukan secara kolektif untuk efisiensi maksimal.',
    image: '/images/step-4-install.jpg',
  },
]
```

### Animasi masuk step (scroll-triggered):
```tsx
// Gunakan Framer Motion whileInView
<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, margin: '-80px' }}
  transition={{ duration: 0.5, delay: index * 0.1 }}
>
```

**Debug checklist**:
- [ ] Foto semua sama tinggi (h-52), object-cover
- [ ] Nomor step besar muncul sebelum title (z-layer OK)
- [ ] Stats floating card di step 4 tidak overflow

---

## T2.5-5 — Stats Counter Section

**File**: `src/components/landing/StatsSection.tsx`

### Layout (referensi Aerora "120+ · 3.5+ AWh"):
```
[Section: py-20 bg-gelar-dark]

  [Grid 2-col md:grid-cols-4 gap-8 text-center text-white px-16]

    [Stat 1]
      [Angka besar: "98 MWp"  — text-5xl font-bold text-white]
      [Label: "PLTS Atap Terpasang Nasional" — text-sm text-white/60]

    [Stat 2]
      [Angka: "3.600 MWp"]
      [Label: "Target PLTS Nasional 2025"]

    [Stat 3]
      [Angka: "20–30%"]
      [Label: "Potensi Penghematan Biaya Kolektif"]

    [Stat 4]
      [Angka: "4,5 kWh/m²"]
      [Label: "Rata-rata Radiasi Surya Indonesia/Hari"]

  [Subtext center: "Data: Kementerian ESDM 2023 & RUPTL PLN"
   text-xs text-white/30 mt-8]
```

### Animated counter (scroll-triggered):
```tsx
// Custom hook useCountUp
function useCountUp(target: number, duration = 1500) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      const start = Date.now()
      const tick = () => {
        const elapsed = Date.now() - start
        const progress = Math.min(elapsed / duration, 1)
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3)
        setCount(Math.round(eased * target))
        if (progress < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
      observer.disconnect()
    }, { threshold: 0.5 })

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target, duration])

  return { count, ref }
}
// Catatan: angka seperti "3.600" dan "20–30%" tidak perlu counter,
// gunakan fade-in saja
```

**Debug checklist**:
- [ ] Counter berjalan hanya saat masuk viewport (tidak saat load)
- [ ] Counter tidak re-trigger saat scroll ulang (once: true)
- [ ] Dark bg kontras dengan teks putih (WCAG AA)

---

## T2.5-6 — Showcase / Paguyuban Section

**File**: `src/components/landing/ShowcaseSection.tsx`

### Layout (referensi Aerora "Turbine Installations" — horizontal scroll gallery):
```
[Section: py-24 bg-white overflow-hidden]

  [Header row: justify-between items-end]
    [Left]
      [Label: "Paguyuban"]
      [h2: "Komunitas yang Sudah Bergerak." — text-4xl font-bold]
    [Right]
      [Link: "Semua Paguyuban →" — text-sky-600 text-sm font-semibold]

  [Horizontal scroll row — mt-10 flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory]
    Setiap card: snap-start shrink-0 w-72 md:w-80

    Card struktur:
      [Foto area: h-44 rounded-2xl overflow-hidden relative]
        [Foto: panel surya / atap kawasan]
        [Badge overlay top-left: status chip "Aktif" / "Instalasi" / "Perencanaan"]
      [Body: mt-3]
        [h3: "Paguyuban RT-05 Keputih"]  text-base font-semibold
        [p:  "Surabaya · 24 anggota"]    text-sm text-gelar-muted
        [Row stats: kWh total · kWp total — text-xs text-gelar-muted mt-2]
        [ProgressBar mini: progress data warga]

  [Scroll hint: gradient fade di kanan "... scroll →" atau arrow buttons]
```

### Data seed (placeholder):
```ts
const paguyubanShowcase = [
  { nama: 'RT-05 Keputih',      kota: 'Surabaya',   anggota: 24, status: 'Perencanaan', kwp: 12.4 },
  { nama: 'RT-03 Ciputat',      kota: 'Tangerang',  anggota: 18, status: 'Aktif',       kwp: 9.6  },
  { nama: 'Blok C Perumnas',    kota: 'Bandung',    anggota: 32, status: 'Instalasi',   kwp: 18.2 },
  { nama: 'RT-07 Tembalang',    kota: 'Semarang',   anggota: 15, status: 'Aktif',       kwp: 7.8  },
  { nama: 'Gang Mawar No.1–12', kota: 'Yogyakarta', anggota: 12, status: 'Perencanaan', kwp: 5.5  },
]
```

**Debug checklist**:
- [ ] Horizontal scroll berjalan di mobile (touch swipe)
- [ ] Tidak ada horizontal overflow di level page (overflow-hidden di section)
- [ ] Status badge warna: Aktif=hijau, Instalasi=sky-500, Perencanaan=amber

---

## T2.5-7 — Testimonial Section

**File**: `src/components/landing/TestimonialSection.tsx`

### Layout (referensi Aerora — 3 kolom quote + nama + peran):
```
[Section: py-24 bg-gelar-bg]

  [Header: text-center mb-12]
    [Label: "Testimonial"]
    [h2: "Dipercaya Komunitas di Berbagai Kota." — text-4xl font-bold]
    [Arrow nav: kiri/kanan untuk slide di mobile]

  [Grid 3-col md:grid-cols-3 gap-6]

    Card testimoni:
      [Nomor urut: "01" text-xs text-gelar-faint]
      [Logo/ikon komunitas — w-8 h-8 rounded-full bg-sky-100 + initial]
      [Nama komunitas: "Paguyuban RT-05 Keputih, Surabaya" — text-sm font-semibold]
      [Divider]
      [Quote — text-sm text-gelar-body leading-relaxed italic]
        "Awalnya kami tidak tahu harus mulai dari mana.
         Dengan GELAR, koordinator kami bisa langsung
         lihat kebutuhan warga dan simulasi penghematan
         sebelum bicara ke vendor."
      [Footer: nama koordinator + peran]
        [Avatar kecil w-7 h-7 rounded-full]
        [Nama: "Budi Santoso" — text-xs font-medium]
        [Peran: "Koordinator RT-05" — text-xs text-gelar-muted]
```

### Data testimonial:
```ts
const testimonials = [
  {
    komunitas: 'RT-05 Keputih, Surabaya',
    no: '01',
    quote: 'Awalnya kami ragu soal biaya. Setelah pakai GELAR, kami lihat langsung bahwa beli bareng bisa hemat hampir 25% dibanding pasang sendiri-sendiri.',
    nama: 'Budi Santoso',
    peran: 'Koordinator RT-05',
  },
  {
    komunitas: 'Blok C Perumnas, Bandung',
    no: '02',
    quote: 'Fitur peta GIS-nya sangat membantu. Kami bisa lihat rumah mana yang konsumsinya tinggi dan perlu panel lebih besar. Data jadi dasar negosiasi yang kuat.',
    nama: 'Dewi Anggraini',
    peran: 'Ketua RW-03',
  },
  {
    komunitas: 'RT-07 Tembalang, Semarang',
    no: '03',
    quote: 'Proses dari input data sampai dapat rekomendasi kapasitas panel cuma butuh 3 hari. Vendor yang kami hubungi pun terkesan dengan laporan yang kami generate.',
    nama: 'Hendra Prabowo',
    peran: 'Warga & pengguna aktif',
  },
]
```

**Debug checklist**:
- [ ] Card tinggi sama (align-items: stretch)
- [ ] Mobile: carousel 1-per-slide dengan swipe gesture
- [ ] Quote truncate 5 baris di mobile

---

## T2.5-8 — CTA Footer Section

**File**: `src/components/landing/CTASection.tsx`

### Layout (referensi Aerora CTA bottom — dark bg, big text, button):
```
[Section: py-24 bg-gelar-dark relative overflow-hidden]

  [Background dekorasi: SVG blob sky-700/20 blur-3xl absolute -right-32 -top-20 w-96 h-96]
  [Background dekorasi: SVG blob sky-500/10 blur-3xl absolute -left-20 bottom-0 w-80 h-80]

  [Content center: text-center max-w-3xl mx-auto relative z-10]
    [h2 — text-4xl md:text-5xl font-bold text-white leading-tight]
      "Mulai Gerakan Energi Surya
       di RT/RW Anda Hari Ini."

    [p — text-lg text-white/70 mt-4]
      "Daftarkan komunitas Anda sekarang — gratis, tanpa instalasi,
       langsung bisa simulasi ROI dalam 5 menit."

    [CTA row: mt-10 flex gap-4 justify-center flex-wrap]
      [Button: "Daftar sebagai Koordinator" — bg-sky-500 hover:bg-sky-400 text-white rounded-full px-8 py-4 font-semibold text-base shadow-xl shadow-sky-500/20]
      [Button: "Bergabung sebagai Warga" — border border-white/30 text-white hover:bg-white/10 rounded-full px-8 py-4]

    [Trust badges: mt-10 flex gap-6 justify-center items-center]
      [🔒 "Gratis selamanya"]  [⚡ "Tanpa instalasi teknis"]  [📊 "Data pribadi aman"]
      Text: text-xs text-white/50
```

**Debug checklist**:
- [ ] Blob dekorasi tidak overflow halaman (overflow-hidden di section)
- [ ] 2 button CTA tidak stack di mobile tanpa niat (flex-wrap OK)
- [ ] Trust badges bisa scroll horizontal di layar sangat kecil

---

## T2.5-9 — Public Footer

**File**: `src/components/landing/PublicFooter.tsx`

### Layout (referensi Aerora footer — dark, multi-column, copyright):
```
[Footer: bg-gelar-dark text-white py-16]

  [Grid 4-col md:grid-cols-4 gap-8]

    Col 1: Brand
      [Logo GELAR besar — text-2xl font-bold]
      [p: "Platform komunitas perencanaan panel surya berbasis data." — text-sm text-white/50 mt-2]
      [SDGs icons: "SDG 7 · SDG 11" — badge kecil text-xs border border-white/20 rounded-full px-2 py-0.5]

    Col 2: Menu
      [Heading: "Platform" — text-xs font-semibold tracking-widest uppercase text-white/40]
      Links: Beranda · Tentang · Cara Kerja · Kontak
      text-sm text-white/60 hover:text-white

    Col 3: Akun
      [Heading: "Akun"]
      Links: Daftar Koordinator · Daftar Warga · Masuk

    Col 4: Kontak / Legal
      [Heading: "Info"]
      [p: "Institut Teknologi Sepuluh Nopember, Surabaya"]
      [p: "Tim GenSos — IYREF 2026"]
      [Links: Kebijakan Privasi · Syarat & Ketentuan]

  [Divider: border-t border-white/10 mt-12 pt-8]
  [Bottom row: flex justify-between text-xs text-white/30]
    "© 2026 GELAR — GenSos Team"   |   "Dibangun untuk IYREF Hackathon 2026"
```

**Debug checklist**:
- [ ] Footer tidak ada link rusak
- [ ] Responsive: 4-col → 2-col → 1-col
- [ ] SDGs badge tooltip jika hover: "Sustainable Development Goals"

---

## T2.5-10 — About Page: Hero & Intro

**File**: `src/app/(public)/about/page.tsx` + `src/components/landing/about/AboutHero.tsx`

### Hero About (berbeda dari hero landing — lebih editorial, tidak full-height):
```
[Section: pt-32 pb-20 bg-gelar-dark min-h-[60vh] relative overflow-hidden]

  [Background: pattern grid tipis atau blur lingkaran sky]

  [Content: max-w-5xl mx-auto px-6 text-center]
    [Label: "Tentang GELAR" — text-sky-400 text-sm font-semibold tracking-widest uppercase]

    [h1 — text-5xl md:text-7xl font-bold text-white leading-[1.05] mt-4]
      "Gerakan Energi
      Lokal, Aksi Nyata."

    [p — text-xl text-white/70 max-w-2xl mx-auto mt-6 leading-relaxed]
      "GELAR lahir dari keprihatinan sederhana: Indonesia punya potensi surya
       terbesar di dunia, tapi instalasi panel surya masih sangat lambat.
       Kami percaya komunitas adalah kunci perubahannya."

  [Stats strip — mt-16 grid grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden]
    [Cell: bg-gelar-dark/80 py-8 px-6 text-center]
      [Angka: "Institut Teknologi Sepuluh Nopember" — text-sm font-semibold text-white]
      [Label: "Asal Tim" — text-xs text-white/40]
    [Cell]
      [Angka: "4 Orang" — text-2xl font-bold text-white]
      [Label: "Anggota Tim GenSos" — text-xs text-white/40]
    [Cell]
      [Angka: "IYREF 2026" — text-2xl font-bold text-sky-400]
      [Label: "Konteks Kompetisi" — text-xs text-white/40]
```

---

## T2.5-11 — About: Visi Misi & Nilai

**File**: `src/components/landing/about/VisiMisi.tsx`

### Layout:
```
[Section: py-24 bg-white]

  [Grid 2-col md:grid-cols-2 gap-16 items-start max-w-5xl mx-auto px-6]

    [Kiri — Visi & Misi]
      [Label: "Visi & Misi"]

      [Card Visi: border-l-4 border-sky-500 pl-6 mb-8]
        [h3: "Visi" — text-sm font-semibold text-sky-600 uppercase tracking-wide]
        [p: "Menjadi platform komunitas terdepan yang mempercepat transisi energi surya di Indonesia melalui kolaborasi warga dan data yang akurat."
            — text-xl font-semibold text-gelar-dark leading-snug]

      [Card Misi: space-y-4]
        [h3: "Misi" — text-sm font-semibold text-sky-600 uppercase tracking-wide mb-4]
        Setiap item misi:
          [Row: ikon centang sky-500 + teks text-base text-gelar-body]
          1. Demokratisasi akses energi terbarukan untuk semua lapisan masyarakat
          2. Menyediakan alat perencanaan panel surya berbasis data konsumsi aktual
          3. Memfasilitasi pengadaan kolektif untuk menekan biaya instalasi 20–30%
          4. Mempercepat integrasi net metering PLN di tingkat komunitas
          5. Membangun fondasi smart energy community menuju micro-grid lokal

    [Kanan — Nilai-nilai]
      [Label: "Nilai Kami"]
      [h2: "Prinsip yang Memandu Setiap Keputusan." — text-3xl font-bold text-gelar-dark]

      [Grid 2x2 gap-5 mt-8]
        Setiap nilai card: bg-gelar-bg rounded-2xl p-5
          [Icon container: w-10 h-10 rounded-xl bg-sky-100 text-sky-600 mb-3]
          [h4: nama nilai — text-base font-semibold]
          [p: deskripsi — text-sm text-gelar-muted]

        Nilai:
          [🌍 Inklusif] "Teknologi untuk semua warga, bukan hanya yang mampu."
          [📊 Berbasis Data] "Setiap rekomendasi didukung data konsumsi aktual."
          [🤝 Kolaboratif] "Kekuatan ada pada komunitas yang bergerak bersama."
          [⚡ Transparan] "Simulasi terbuka, tidak ada biaya tersembunyi."
```

**File**: `src/components/landing/about/TeamSection.tsx`

### Tim:
```
[Section: py-20 bg-gelar-surface]

  [Header: text-center mb-12]
    [Label: "Tim GenSos"]
    [h2: "Orang-orang di Balik GELAR." — text-3xl font-bold]

  [Grid 4-col md:grid-cols-4 gap-6]
    Setiap card:
      [Avatar: w-full aspect-square rounded-2xl bg-sky-100 overflow-hidden]
        (foto atau inisial placeholder)
      [Nama: text-base font-semibold mt-3]
      [Peran: text-sm text-gelar-muted]
      [Prodi kecil: text-xs text-gelar-faint]

    Anggota:
      Ahmad Tzaqib Abrar    — Lead Developer
      Hasheemi Rafsanjani   — UI/UX Designer
      Iqbal Ammar Jasir     — Backend & Data Engineer
      Muhammad Fajrul Hakam — Business & Strategy
```

---

## T2.5-12 — About: Alur Kerja (Full Flow)

**File**: `src/components/landing/about/WorkflowFull.tsx`

### Layout (versi lengkap dari HowItWorks — lebih detail, timeline vertikal):
```
[Section: py-24 bg-white]

  [Header: text-center mb-16]
    [Label: "Cara Kerja Platform"]
    [h2: "Dari Nol hingga Panel Terpasang,\nSemua Terkoordinasi dalam Satu Platform." — text-4xl font-bold]

  [2 kolom: md:grid-cols-2 gap-24]

    [Kolom Kiri: Alur Koordinator]
      [Badge: "Koordinator Wilayah" — bg-sky-100 text-sky-700]
      [Timeline vertikal: garis putus-putus sky-200]

      Timeline items (7 langkah):
        Setiap item: flex gap-4
          [Nomor circle: w-8 h-8 rounded-full bg-sky-500 text-white text-sm font-bold flex-shrink-0]
          [Content:
            [h4: judul langkah — text-base font-semibold]
            [p:  deskripsi — text-sm text-gelar-muted leading-relaxed]
          ]

        1. Registrasi & buat paguyuban
        2. Simulasi ROI awal (proyeksi)
        3. Sebarkan kode undangan ke warga
        4. Pantau progress pengisian data real-time
        5. Analisis peta GIS + data agregat
        6. Simulasi ROI lanjutan berbasis data aktual
        7. Koordinasi vendor & integrasi PLN

    [Kolom Kanan: Alur Warga]
      [Badge: "Warga" — bg-emerald-100 text-emerald-700]
      [Timeline vertikal: garis putus-putus emerald-200]

      Timeline items (5 langkah):
        Nomor circle: bg-emerald-500

        1. Registrasi & bergabung via kode undangan
        2. Lengkapi profil & pin lokasi di peta
        3. Input daftar perangkat elektronik
        4. Lihat rekomendasi panel & simulasi ROI personal
        5. Pantau status kolektif & siapkan dokumen PLN

  [Connector visual (desktop only): panah horizontal tengah antara 2 kolom]
    "Sinkron real-time" — text-xs text-gelar-muted text-center
    [Icon: ⇌ atau panah dua arah]

  [Highlight box bawah — full width]
    [bg-sky-50 border border-sky-100 rounded-3xl p-10 mt-16 text-center]
    [h3: "Seluruh data tersinkronisasi secara real-time." — text-2xl font-bold]
    [p: "Setiap update dari warga langsung terlihat di dashboard koordinator. Tidak perlu kirim-kirim file atau WhatsApp manual." — text-base text-gelar-body max-w-2xl mx-auto mt-3]
```

**Debug checklist**:
- [ ] Timeline garis terlihat di semua browser (border-left pada ::before pseudo atau div absolute)
- [ ] 2 kolom tidak overlap di tablet (gap cukup)
- [ ] Mobile: 2 kolom stack jadi 1 kolom, koordinator dulu lalu warga

---

## T2.5-13 — About: FAQ Section

**File**: `src/components/landing/about/FAQSection.tsx`

### Layout (accordion, sebelum footer):
```
[Section: py-24 bg-gelar-bg]

  [Grid 2-col md:grid-cols-2 gap-16 max-w-5xl mx-auto px-6]

    [Kiri — sticky header]
      [Label: "FAQ"]
      [h2: "Pertanyaan yang Sering Ditanyakan." — text-3xl font-bold]
      [p: "Tidak menemukan jawaban? Hubungi kami." — text-sm text-gelar-muted mt-2]
      [Button → /kontak: "Hubungi Kami" — secondary]

    [Kanan — Accordion]
      Gunakan shadcn/ui Accordion:
      import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

      FAQ items:
        Q: Apakah GELAR gratis digunakan?
        A: Ya, GELAR sepenuhnya gratis untuk koordinator wilayah dan warga. Kami tidak memungut biaya untuk penggunaan platform.

        Q: Apakah saya perlu keahlian teknis untuk mendaftar?
        A: Tidak sama sekali. Proses pendaftaran dan penggunaan dirancang untuk semua kalangan, cukup dengan email dan data perangkat rumah tangga.

        Q: Berapa banyak warga yang diperlukan untuk memulai paguyuban?
        A: Minimalnya 5 rumah. Semakin banyak anggota, semakin besar potensi daya tawar dan penghematan kolektif.

        Q: Apakah data konsumsi energi saya aman?
        A: Data Anda disimpan secara terenkripsi di Firebase dan hanya bisa diakses oleh Anda dan koordinator paguyuban Anda.

        Q: Apakah GELAR terhubung langsung dengan vendor atau PLN?
        A: GELAR menyediakan fitur koordinasi dan panduan, namun kontrak akhir tetap dilakukan langsung antara paguyuban dengan vendor atau PLN.

        Q: Bagaimana jika koordinator saya tidak aktif?
        A: Warga bisa mengajukan pergantian koordinator melalui fitur manajemen paguyuban.
```

**Debug checklist**:
- [ ] Accordion expand/collapse smooth (shadcn built-in animation)
- [ ] Hanya satu item bisa buka sekaligus (type="single")
- [ ] Mobile: 2-col stack jadi 1 col, header di atas accordion

---

## T2.5-14 — Animasi & Polish Landing

### Scroll reveal (semua section):
```tsx
// Buat HOC reusable ScrollReveal
'use client'
import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface Props {
  children: ReactNode
  delay?: number
  direction?: 'up' | 'left' | 'right'
}

export function ScrollReveal({ children, delay = 0, direction = 'up' }: Props) {
  const variants = {
    hidden: {
      opacity: 0,
      y: direction === 'up' ? 30 : 0,
      x: direction === 'left' ? -30 : direction === 'right' ? 30 : 0,
    },
    show: { opacity: 1, y: 0, x: 0 },
  }
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
```

### Smooth scroll untuk anchor link:
```ts
// globals.css
html { scroll-behavior: smooth; }

// Offset untuk fixed navbar (tinggi 64px):
// Setiap section target tambahkan: scroll-mt-20
```

### Hover card lift (semua showcase & testimonial cards):
```
className="hover:-translate-y-1 hover:shadow-card-hover transition-all duration-200"
```

### Loading shimmer untuk foto:
```tsx
// Gunakan Next.js Image dengan placeholder="blur" + blurDataURL
// Sementara loading: bg-sky-100 animate-pulse rounded-2xl
```

---

## T2.5-15 — SEO Meta & Responsiveness

### Meta tags:
```tsx
// src/app/(public)/page.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'GELAR — Platform Komunitas Panel Surya Indonesia',
  description: 'GELAR membantu komunitas RT/RW merencanakan, mengkalkulasi, dan mengadakan panel surya secara kolektif. Lebih akurat, lebih hemat 20–30%, lebih mudah.',
  keywords: ['panel surya', 'komunitas', 'energi terbarukan', 'PLN', 'net metering', 'Indonesia'],
  openGraph: {
    title: 'GELAR — Gerakan Energi Lokal, Aksi Nyata',
    description: 'Platform komunitas untuk perencanaan dan pengadaan kolektif panel surya.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
}
```

```tsx
// src/app/(public)/about/page.tsx
export const metadata: Metadata = {
  title: 'Tentang GELAR — Visi, Misi & Tim',
  description: 'Kenali lebih jauh GELAR — platform komunitas energi surya dari Tim GenSos ITS untuk IYREF 2026.',
}
```

### Responsive grid summary:

| Section | Desktop | Tablet | Mobile |
|---|---|---|---|
| Hero | Full-height foto + teks kiri | Sama, font lebih kecil | 1-col, foto jadi BG |
| About Teaser | Teks kiri + foto kanan | 1-col stack | 1-col, foto kecil |
| How It Works | 2×2 grid | 2×2 grid | 1-col |
| Stats | 4-col | 2-col | 2-col |
| Showcase | Horizontal scroll 5 cards | Horizontal scroll | Horizontal scroll |
| Testimonial | 3-col | 2-col | Carousel 1 per slide |
| CTA | Full-width center | Sama | 1-col, button stack |
| Footer | 4-col | 2-col | 1-col |
| About Hero | Center text lebar | Sama | 1-col font kecil |
| Visi Misi | 2-col | 2-col | 1-col |
| Tim | 4-col | 2-col | 2-col |
| Workflow | 2-col timeline | 1-col (koordinator dulu) | 1-col |
| FAQ | 2-col (header + accordion) | 1-col | 1-col |

**Debug checklist utama responsiveness**:
- [ ] `overflow-x: hidden` di `<body>` (cegah horizontal scroll halaman)
- [ ] Foto tidak keluar container di mobile
- [ ] Navbar tidak overlap konten (padding-top di hero section = h navbar)
- [ ] Touch swipe berjalan di showcase & testimonial carousel
- [ ] Font h1 tidak terlalu besar di 375px (clamp: min 2rem, ideal 5vw, max 5rem)

### CSS utility tambahan:
```css
/* globals.css */
.text-balance { text-wrap: balance; } /* heading lebih rapi */
.hide-scrollbar::-webkit-scrollbar { display: none; }
.hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
```

---

## T2.5 — Debug Log Template

```
Bug: ____________________________________________
File: ___________________________________________
Root cause: _____________________________________
Fix: ____________________________________________
Tested: [ ] ya   Tanggal: _______________________
```

---

## T2.5 — Definition of Done

### Fungsional:
- [ ] Landing Home: semua 8 section render tanpa error
- [ ] About Page: semua 4 section render tanpa error
- [ ] Navbar: transparan → putih seaat scroll bekerja
- [ ] CTA buttons navigasi ke `/register` dan `/login`
- [ ] Anchor scroll ke `#how-it-works` bekerja smooth
- [ ] Foto semua ter-load (atau placeholder terlihat rapi)

### Visual:
- [ ] Konsisten dengan design token (warna, font, radius) dari `design.md`
- [ ] Dark section (hero, CTA) dan light section (about, faq) bergantian ritmis
- [ ] Testimonial carousel swipeable di mobile
- [ ] Semua animasi scroll-reveal berjalan

### SEO:
- [ ] `<title>` dan `<meta description>` terdefinisi di setiap halaman
- [ ] OG image tersedia di `/public/og-image.png`
- [ ] Semua gambar punya `alt` text

### Teknis:
- [ ] `npm run build` tanpa error
- [ ] Lighthouse Performance > 85 (optimasi foto dengan Next.js Image)
- [ ] Tidak ada console error di production

---

## Urutan Pengerjaan yang Disarankan

```
1. Navbar Publik + layout shell (public)          ← T2.5-1
2. Hero Section + foto BG                          ← T2.5-2
3. How It Works + animasi scroll                   ← T2.5-4
4. Stats Counter                                   ← T2.5-5
5. About Teaser                                    ← T2.5-3
6. Showcase + Testimonial                          ← T2.5-6, T2.5-7
7. CTA Section + Footer                            ← T2.5-8, T2.5-9
8. About Page: Hero + Visi Misi + Tim              ← T2.5-10, T2.5-11
9. About Page: Workflow + FAQ                      ← T2.5-12, T2.5-13
10. Polish animasi + responsiveness                ← T2.5-14, T2.5-15
```
