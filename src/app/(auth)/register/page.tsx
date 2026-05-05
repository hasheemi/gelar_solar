'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { auth, db } from '@/lib/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { doc, setDoc, collection, query, where, getDocs } from 'firebase/firestore'
import { Sun, Eye, EyeOff, Loader2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const baseSchema = z.object({
  nama: z.string().min(2, "Nama terlalu pendek"),
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(8, "Password minimal 8 karakter"),
})

const koordinatorSchema = baseSchema.extend({
  namaPaguyuban: z.string().min(3, "Nama paguyuban wajib diisi"),
  wilayah: z.string().min(3, "Wilayah wajib diisi"),
  targetAnggota: z.number().min(1, "Target minimal 1"),
})

const wargaSchema = baseSchema.extend({
  kodeUndangan: z.string().length(6, "Kode undangan harus 6 karakter"),
})

type KoordinatorForm = z.infer<typeof koordinatorSchema>
type WargaForm = z.infer<typeof wargaSchema>

export default function RegisterPage() {
  const router = useRouter()
  const [tab, setTab] = useState<'koordinator' | 'warga'>('koordinator')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { register: registerK, handleSubmit: handleSubmitK, formState: { errors: errorsK } } = useForm<KoordinatorForm>({
    resolver: zodResolver(koordinatorSchema)
  })

  const { register: registerW, handleSubmit: handleSubmitW, formState: { errors: errorsW } } = useForm<WargaForm>({
    resolver: zodResolver(wargaSchema)
  })

  const onRegisterKoordinator = async (data: KoordinatorForm) => {
    setIsSubmitting(true)
    setErrorMsg('')
    try {
      const cred = await createUserWithEmailAndPassword(auth, data.email, data.password)
      const kodeUndangan = Math.random().toString(36).slice(2,8).toUpperCase()
      
      const newPaguyubanId = doc(collection(db, 'paguyubans')).id
      
      await setDoc(doc(db, 'paguyubans', newPaguyubanId), {
        id: newPaguyubanId,
        nama: data.namaPaguyuban,
        koordinatorId: cred.user.uid,
        wilayah: data.wilayah,
        kodeUndangan,
        targetAnggota: data.targetAnggota,
        createdAt: new Date()
      })

      await setDoc(doc(db, 'users', cred.user.uid), {
        uid: cred.user.uid,
        email: data.email,
        nama: data.nama,
        role: 'koordinator',
        paguyubanId: newPaguyubanId,
        createdAt: new Date()
      })

      router.push('/koordinator')
    } catch (err: any) {
      if (err.code === 'auth/email-already-in-use') {
        setErrorMsg('Email sudah terdaftar.')
      } else {
        setErrorMsg('Gagal mendaftar. Silakan coba lagi.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const onRegisterWarga = async (data: WargaForm) => {
    setIsSubmitting(true)
    setErrorMsg('')
    try {
      // Validasi kode undangan
      const q = query(collection(db, 'paguyubans'), where('kodeUndangan', '==', data.kodeUndangan.toUpperCase()))
      const snap = await getDocs(q)
      
      if (snap.empty) {
        setErrorMsg('Kode undangan tidak valid atau tidak ditemukan.')
        setIsSubmitting(false)
        return
      }
      
      const paguyubanId = snap.docs[0].id

      const cred = await createUserWithEmailAndPassword(auth, data.email, data.password)

      await setDoc(doc(db, 'users', cred.user.uid), {
        uid: cred.user.uid,
        email: data.email,
        nama: data.nama,
        role: 'warga',
        paguyubanId,
        createdAt: new Date()
      })

      router.push('/warga')
    } catch (err: any) {
      if (err.code === 'auth/email-already-in-use') {
        setErrorMsg('Email sudah terdaftar.')
      } else {
        setErrorMsg('Gagal mendaftar. Silakan coba lagi.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl border border-sky-100 p-8">
        <div className="flex items-center gap-2 mb-8 justify-center">
          <Sun className="w-8 h-8 text-sky-500" />
          <span className="text-2xl font-display font-bold text-sky-600">GELAR</span>
        </div>

        <h1 className="text-2xl font-display font-bold text-gelar-dark mb-6 text-center">Buat Akun Baru</h1>

        <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
          <button 
            onClick={() => setTab('koordinator')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${tab === 'koordinator' ? 'bg-white shadow text-sky-700' : 'text-slate-500'}`}
          >
            Koordinator Wilayah
          </button>
          <button 
            onClick={() => setTab('warga')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${tab === 'warga' ? 'bg-white shadow text-emerald-700' : 'text-slate-500'}`}
          >
            Warga
          </button>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm font-medium">
            {errorMsg}
          </div>
        )}

        {tab === 'koordinator' ? (
          <form onSubmit={handleSubmitK(onRegisterKoordinator)} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gelar-muted mb-1">Nama Lengkap</label>
              <input {...registerK('nama')} className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm" placeholder="Budi Santoso" />
              {errorsK.nama && <p className="text-red-500 text-xs mt-1">{errorsK.nama.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-gelar-muted mb-1">Email</label>
              <input {...registerK('email')} type="email" className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm" placeholder="budi@email.com" />
              {errorsK.email && <p className="text-red-500 text-xs mt-1">{errorsK.email.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-gelar-muted mb-1">Password</label>
              <div className="relative">
                <input {...registerK('password')} type={showPassword ? 'text' : 'password'} className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm pr-10" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-slate-400">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errorsK.password && <p className="text-red-500 text-xs mt-1">{errorsK.password.message}</p>}
            </div>
            <div className="border-t border-sky-100 my-4 pt-4">
              <h3 className="text-sm font-semibold text-gelar-dark mb-3">Detail Paguyuban</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gelar-muted mb-1">Nama Paguyuban</label>
                  <input {...registerK('namaPaguyuban')} className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm" placeholder="Paguyuban RT-05" />
                  {errorsK.namaPaguyuban && <p className="text-red-500 text-xs mt-1">{errorsK.namaPaguyuban.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-gelar-muted mb-1">Wilayah RT/RW/Kelurahan</label>
                  <input {...registerK('wilayah')} className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm" placeholder="Keputih, Surabaya" />
                  {errorsK.wilayah && <p className="text-red-500 text-xs mt-1">{errorsK.wilayah.message}</p>}
                </div>
                <div>
                  <label className="block text-xs font-medium text-gelar-muted mb-1">Target Jumlah Anggota</label>
                  <input {...registerK('targetAnggota', { valueAsNumber: true })} type="number" className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm" placeholder="50" />
                  {errorsK.targetAnggota && <p className="text-red-500 text-xs mt-1">{errorsK.targetAnggota.message}</p>}
                </div>
              </div>
            </div>
            <button disabled={isSubmitting} type="submit" className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl px-5 py-2.5 font-medium transition-colors flex justify-center gap-2 mt-6">
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Daftar sebagai Koordinator'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmitW(onRegisterWarga)} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gelar-muted mb-1">Nama Lengkap</label>
              <input {...registerW('nama')} className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm" placeholder="Siti Aminah" />
              {errorsW.nama && <p className="text-red-500 text-xs mt-1">{errorsW.nama.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-gelar-muted mb-1">Email</label>
              <input {...registerW('email')} type="email" className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm" placeholder="siti@email.com" />
              {errorsW.email && <p className="text-red-500 text-xs mt-1">{errorsW.email.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-gelar-muted mb-1">Password</label>
              <div className="relative">
                <input {...registerW('password')} type={showPassword ? 'text' : 'password'} className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm pr-10" placeholder="••••••••" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-2.5 text-slate-400">
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errorsW.password && <p className="text-red-500 text-xs mt-1">{errorsW.password.message}</p>}
            </div>
            <div className="border-t border-sky-100 my-4 pt-4">
              <div>
                <label className="block text-xs font-medium text-gelar-muted mb-1">Kode Paguyuban (6 Karakter)</label>
                <input {...registerW('kodeUndangan')} className="w-full bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5 text-sm uppercase font-mono tracking-widest text-emerald-800" placeholder="A1B2C3" maxLength={6} />
                {errorsW.kodeUndangan && <p className="text-red-500 text-xs mt-1">{errorsW.kodeUndangan.message}</p>}
              </div>
            </div>
            <button disabled={isSubmitting} type="submit" className="w-full bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl px-5 py-2.5 font-medium transition-colors flex justify-center gap-2 mt-6">
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Bergabung ke Paguyuban'}
            </button>
          </form>
        )}

        <div className="mt-6 text-center text-sm text-gelar-muted">
          Sudah punya akun? <Link href="/login" className="text-sky-600 font-medium hover:underline">Masuk di sini</Link>
        </div>
      </div>
    </div>
  )
}
