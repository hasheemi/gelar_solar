# GELAR — Task 1: Project Setup, Auth & Layout Foundation

> **Scope**: Inisialisasi proyek, sistem autentikasi, layout shell (Topbar + Sidebar), halaman Auth, dan komponen UI dasar.
> **Estimasi**: 3–4 hari
> **Debug priority**: Foundation harus stabil sebelum pindah ke Task 2.

---

## Checklist Progress

- [ ] T1.1 Project Init
- [ ] T1.2 Tailwind & Design Token Setup
- [ ] T1.3 Firebase Setup
- [ ] T1.4 Type Definitions
- [ ] T1.5 Auth — Halaman Login
- [ ] T1.6 Auth — Halaman Register
- [ ] T1.7 Auth — Role Routing Logic
- [ ] T1.8 Layout — Topbar
- [ ] T1.9 Layout — Sidebar
- [ ] T1.10 Layout — Dashboard Shell
- [ ] T1.11 UI Components Library
- [ ] T1.12 Middleware & Route Protection

---

## T1.1 — Project Init

```bash
npx create-next-app@latest gelar \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"

cd gelar

# Dependencies
npm install recharts leaflet react-leaflet
npm install firebase
npm install lucide-react
npm install react-hook-form zod @hookform/resolvers
npm install @fontsource/plus-jakarta-sans @fontsource/inter
npm install clsx tailwind-merge
npm install framer-motion

# shadcn/ui
npx shadcn-ui@latest init
npx shadcn-ui@latest add button input label badge card tabs table
npx shadcn-ui@latest add dialog sheet dropdown-menu progress
npx shadcn-ui@latest add toast skeleton separator
```

**Verify**: `npm run dev` → `localhost:3000` berjalan tanpa error.

---

## T1.2 — Tailwind & Design Token Setup

**File**: `tailwind.config.ts`

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gelar: {
          bg:        '#f0f9ff',
          card:      '#ffffff',
          surface:   '#f8fafc',
          border:    '#e0f2fe',
          primary:   '#0ea5e9',
          primaryDk: '#0284c7',
          accent:    '#38bdf8',
          dark:      '#0f172a',
          body:      '#334155',
          muted:     '#64748b',
          faint:     '#94a3b8',
        }
      },
      fontFamily: {
        sans:    ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(14 165 233 / 0.08), 0 1px 2px -1px rgb(14 165 233 / 0.06)',
        'card-hover': '0 4px 12px 0 rgb(14 165 233 / 0.12)',
      }
    },
  },
  plugins: [],
}
export default config
```

**File**: `src/app/globals.css`

```css
@import '@fontsource/plus-jakarta-sans/400.css';
@import '@fontsource/plus-jakarta-sans/600.css';
@import '@fontsource/plus-jakarta-sans/700.css';
@import '@fontsource/inter/400.css';
@import '@fontsource/inter/500.css';
@import '@fontsource/inter/600.css';
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-gelar-bg text-gelar-body font-sans;
  }
  h1, h2, h3, h4 {
    @apply font-display text-gelar-dark;
  }
}

/* Leaflet fix in Next.js */
.leaflet-container {
  z-index: 0;
}
```

**Debug point**: Buka browser, pastikan font Plus Jakarta Sans ter-load (check Network tab).

---

## T1.3 — Firebase Setup

**File**: `src/lib/firebase.ts`

```ts
import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey:            process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain:        process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId:         process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket:     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId:             process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]

export const auth = getAuth(app)
export const db   = getFirestore(app)
export default app
```

**File**: `.env.local` (dari Firebase Console)

```
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
```

**Firestore Collections**:
```
users/
  {uid}/
    role: 'koordinator' | 'warga'
    nama: string
    email: string
    paguyubanId: string | null
    createdAt: timestamp

paguyubans/
  {paguyubanId}/
    nama: string
    koordinatorId: string
    wilayah: string
    kodeUndangan: string    ← 6-char alphanumeric
    targetAnggota: number
    createdAt: timestamp

wargaData/
  {uid}/
    paguyubanId: string
    dayaTerpasang: number   ← VA
    tipeBangunan: string
    luasAtap: number | null
    lokasi: { lat: number, lng: number }
    perangkat: Perangkat[]
    updatedAt: timestamp
```

**Debug point**: Test koneksi Firestore dengan `console.log` read satu dokumen di `useEffect`.

---

## T1.4 — Type Definitions

**File**: `src/types/index.ts`

```ts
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
  hargaListrikKwh: number    ← Rp per kWh
  hargaPanelPerKwp: number   ← Rp per kWp
  diskonBulk: number         ← 0–1 (persentase)
}

export interface ROIResult {
  totalKwpRekomendasiKolektif: number
  estimasiBiayaMandiri: number
  estimasiBiayaKolektif: number
  selisihHarga: number
  penghematanPerBulan: number
  breakEvenBulan: number
}
```

---

## T1.5 — Auth: Halaman Login

**File**: `src/app/(auth)/login/page.tsx`

### Layout:
```
[bg-gradient-to-br from-sky-50 via-white to-sky-100 — fullscreen]
  [Left panel — hidden md:block — ilustrasi panel surya + teks brand]
  [Right panel — card putih centered]
    [Logo GELAR]
    [h1: "Selamat datang kembali"]
    [p: "Masuk ke akun paguyuban Anda"]
    [form]
      [Input: Email]
      [Input: Password + show/hide toggle]
      [Button: "Masuk" — primary full-width]
      [Link: "Belum punya akun? Daftar sekarang"]
    [Divider "atau"]
    [Button: Google Sign-in — secondary]
```

### Logic:
```ts
const onSubmit = async (data: LoginForm) => {
  try {
    const cred = await signInWithEmailAndPassword(auth, data.email, data.password)
    const userDoc = await getDoc(doc(db, 'users', cred.user.uid))
    const role = userDoc.data()?.role
    router.push(role === 'koordinator' ? '/koordinator' : '/warga')
  } catch (err) {
    toast.error('Email atau password salah')
  }
}
```

**Debug checklist**:
- [ ] Form validation (Zod: email format, password min 8 char)
- [ ] Firebase error: `auth/user-not-found` → pesan ramah
- [ ] Firebase error: `auth/wrong-password` → pesan ramah
- [ ] Redirect berhasil ke `/koordinator` atau `/warga` sesuai role
- [ ] Loading state button saat proses login

---

## T1.6 — Auth: Halaman Register

**File**: `src/app/(auth)/register/page.tsx`

### Layout:
```
[Card centered — max-w-lg]
  [h1: "Buat Akun Baru"]
  [Tabs: [Koordinator Wilayah] [Warga]]
  
  Tab Koordinator:
    [Input: Nama Lengkap]
    [Input: Email]
    [Input: Password]
    [Input: Nama Paguyuban]
    [Input: Wilayah RT/RW/Kelurahan]
    [Input: Target Jumlah Anggota]
    [Button: "Daftar sebagai Koordinator"]
  
  Tab Warga:
    [Input: Nama Lengkap]
    [Input: Email]
    [Input: Password]
    [Input: Kode Paguyuban — 6 karakter]
    [Button: "Bergabung ke Paguyuban"]
```

### Logic Koordinator:
```ts
// 1. createUserWithEmailAndPassword
// 2. generate kodeUndangan: Math.random().toString(36).slice(2,8).toUpperCase()
// 3. Simpan ke Firestore: users/{uid} + paguyubans/{newId}
// 4. redirect → /koordinator
```

### Logic Warga:
```ts
// 1. Validasi kode undangan: query paguyubans where kodeUndangan == input
// 2. createUserWithEmailAndPassword
// 3. Simpan ke Firestore: users/{uid} dengan paguyubanId
// 4. redirect → /warga
```

**Debug checklist**:
- [ ] Kode undangan tidak ditemukan → error "Kode tidak valid"
- [ ] Email sudah terdaftar → error ramah
- [ ] Firestore write berhasil (cek Firebase Console)
- [ ] Redirect sesuai role setelah register

---

## T1.7 — Auth: Role Routing & Context

**File**: `src/lib/auth-context.tsx`

```tsx
'use client'
import { createContext, useContext, useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { auth, db } from './firebase'
import type { User } from '@/types'

interface AuthContextType {
  user: User | null
  loading: boolean
}
const AuthContext = createContext<AuthContextType>({ user: null, loading: true })

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    return onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const snap = await getDoc(doc(db, 'users', firebaseUser.uid))
        setUser({ uid: firebaseUser.uid, ...snap.data() } as User)
      } else {
        setUser(null)
      }
      setLoading(false)
    })
  }, [])

  return <AuthContext.Provider value={{ user, loading }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
```

**File**: `src/middleware.ts`

```ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const token = request.cookies.get('__session')
  const { pathname } = request.nextUrl

  if (!token && pathname.startsWith('/koordinator')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  if (!token && pathname.startsWith('/warga')) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  return NextResponse.next()
}

export const config = {
  matcher: ['/koordinator/:path*', '/warga/:path*'],
}
```

---

## T1.8 — Layout: Topbar

**File**: `src/components/layout/Topbar.tsx`

```tsx
'use client'
// Props: userName, role, paguyubanName, notifCount

// Layout:
// [Logo GELAR — ikon matahari + teks sky-600]
// [Nav pills — hanya desktop: Dashboard · Peta · ROI · Koordinasi]
// [spacer flex-1]
// [Bell icon + badge merah jika notifCount > 0]
// [Avatar dropdown: nama, role badge, Pengaturan, Keluar]

// Styling:
// bg-white border-b border-sky-100 h-16 px-6
// sticky top-0 z-30
```

### Nav items per role:
```ts
const koordinatorNav = [
  { label: 'Dashboard',  href: '/koordinator',            icon: LayoutDashboard },
  { label: 'Peta GIS',   href: '/koordinator/peta',       icon: Map },
  { label: 'Simulasi ROI', href: '/koordinator/roi',      icon: TrendingUp },
  { label: 'Koordinasi', href: '/koordinator/koordinasi', icon: Users },
]
const wargaNav = [
  { label: 'Dashboard',  href: '/warga',                  icon: Home },
  { label: 'Perangkat',  href: '/warga/perangkat',        icon: Zap },
  { label: 'Profil',     href: '/warga/profil',           icon: User },
]
```

**Debug checklist**:
- [ ] Active nav highlight berubah sesuai route (`usePathname`)
- [ ] Avatar dropdown open/close dengan klik
- [ ] Logout berhasil redirect ke `/login`
- [ ] Mobile: nav items tersembunyi, muncul hamburger/bottom-nav

---

## T1.9 — Layout: Sidebar (Mobile Drawer)

**File**: `src/components/layout/Sidebar.tsx`

```tsx
// Mobile only (< lg) — sheet dari kiri
// Trigger: hamburger icon di Topbar

// Isi sidebar:
// [Avatar + nama + role badge]
// [Nav items dengan icon + label]
// [Spacer]
// [Logout]

// Styling:
// Sheet: bg-white w-64
// Item aktif: bg-sky-50 border-l-2 border-sky-500 text-sky-700 rounded-r-xl
// Item idle: text-slate-600 hover:bg-sky-50
```

---

## T1.10 — Layout: Dashboard Shell

**File**: `src/app/(dashboard)/layout.tsx`

```tsx
import { Topbar } from '@/components/layout/Topbar'
import { AuthProvider } from '@/lib/auth-context'

export default function DashboardLayout({ children }) {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gelar-bg">
        <Topbar />
        <main className="max-w-[1280px] mx-auto px-6 py-8">
          {children}
        </main>
      </div>
    </AuthProvider>
  )
}
```

**File**: `src/app/(dashboard)/page.tsx`

```tsx
// Redirect berdasarkan role
'use client'
import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function RootDashboard() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && user) {
      router.replace(user.role === 'koordinator' ? '/koordinator' : '/warga')
    }
    if (!loading && !user) {
      router.replace('/login')
    }
  }, [user, loading])

  return <div className="flex items-center justify-center h-64">
    <div className="animate-spin w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full" />
  </div>
}
```

---

## T1.11 — UI Components Library

### Badge.tsx
```tsx
// Variants: sky | emerald | amber | red | slate
// Size: sm | md
// Usage: <Badge variant="sky">Koordinator</Badge>
```

### Button.tsx
```tsx
// Variants: primary | secondary | ghost | danger
// Size: sm | md | lg
// Loading state: spinner replace icon
```

### ProgressBar.tsx
```tsx
// Props: value (0-100), label, color ('sky'|'emerald'|'amber')
// Animated fill on mount
```

### StatCard.tsx
```tsx
// Props: label, value, unit, icon, trend ('up'|'down'|'flat'), change ('+12%')
// Skeleton variant untuk loading state
```

### SkeletonCard.tsx
```tsx
// animate-pulse bg-sky-100
// 3 variants: stat-card, chart-card, table-row
```

### PageHeader.tsx
```tsx
// Props: title, subtitle, actions (ReactNode)
// Layout: title kiri, actions kanan
```

**Debug checklist**:
- [ ] Semua komponen render tanpa TypeScript error
- [ ] Skeleton loading muncul sebelum data tersedia
- [ ] Responsive test di 375px, 768px, 1280px

---

## T1.12 — Route Protection Test

**Test cases**:
```
1. Buka /koordinator tanpa login → harus redirect ke /login
2. Login sebagai warga, akses /koordinator → redirect ke /warga
3. Login sebagai koordinator, akses /warga → redirect ke /koordinator
4. Refresh halaman → tetap login (Firebase persistence)
5. Logout → redirect ke /login, tidak bisa back ke dashboard
```

---

## T1 — Debug Log Template

Isi setiap kali menemukan dan fix bug:

```
Bug: ____________________________________________
File: ___________________________________________
Root cause: _____________________________________
Fix: ____________________________________________
Tested: [ ] ya   Tanggal: _______________________
```

---

## T1 — Definition of Done

Semua item berikut harus terpenuhi sebelum lanjut ke Task 2:

- [ ] `npm run build` sukses tanpa error TypeScript
- [ ] `npm run lint` tanpa warning
- [ ] Login + register flow berjalan end-to-end
- [ ] Role routing benar (koordinator ↔ warga)
- [ ] Topbar + mobile drawer render di semua breakpoint
- [ ] Design token (warna, font) konsisten di semua halaman auth
- [ ] Firebase read/write terverifikasi di Firestore Console
