'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { auth, db } from '@/lib/firebase'
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { doc, getDoc } from 'firebase/firestore'
import { Sun, Eye, EyeOff, Loader2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const loginSchema = z.object({
  email: z.string().email("Format email tidak valid"),
  password: z.string().min(8, "Password minimal 8 karakter"),
})

type LoginForm = z.infer<typeof loginSchema>

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema)
  })

  const onSubmit = async (data: LoginForm) => {
    setErrorMsg('')
    try {
      const cred = await signInWithEmailAndPassword(auth, data.email, data.password)
      const userDoc = await getDoc(doc(db, 'users', cred.user.uid))
      const role = userDoc.data()?.role
      router.push(role === 'koordinator' ? '/koordinator' : '/warga')
    } catch (err: any) {
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        setErrorMsg('Email atau password salah.')
      } else {
        setErrorMsg('Terjadi kesalahan. Silakan coba lagi.')
      }
    }
  }

  const handleGoogleLogin = async () => {
    setErrorMsg('')
    try {
      const provider = new GoogleAuthProvider()
      const cred = await signInWithPopup(auth, provider)
      const userDoc = await getDoc(doc(db, 'users', cred.user.uid))
      if (userDoc.exists()) {
        const role = userDoc.data()?.role
        router.push(role === 'koordinator' ? '/koordinator' : '/warga')
      } else {
        // Handle case where user logged in with Google but hasn't registered a role yet
        // For simplicity, redirect to register
        setErrorMsg('Akun belum terdaftar. Silakan daftar terlebih dahulu.')
        await auth.signOut()
      }
    } catch (err: any) {
      setErrorMsg('Gagal masuk dengan Google.')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-sky-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-sky-100 p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-sky-50 rounded-bl-full -z-10"></div>
        
        <div className="flex items-center gap-2 mb-8">
          <Sun className="w-8 h-8 text-sky-500" />
          <span className="text-2xl font-display font-bold text-sky-600">GELAR</span>
        </div>

        <h1 className="text-2xl font-display font-bold text-gelar-dark mb-2">Selamat datang kembali</h1>
        <p className="text-sm text-gelar-muted mb-8">Masuk ke akun paguyuban Anda</p>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm font-medium">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gelar-muted mb-1">Email</label>
            <input 
              {...register('email')}
              type="email" 
              className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-shadow"
              placeholder="nama@email.com"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gelar-muted mb-1">Password</label>
            <div className="relative">
              <input 
                {...register('password')}
                type={showPassword ? 'text' : 'password'} 
                className="w-full bg-white border border-sky-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 transition-shadow pr-10"
                placeholder="••••••••"
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>

          <button 
            disabled={isSubmitting}
            type="submit" 
            className="w-full bg-sky-500 hover:bg-sky-600 text-white rounded-xl px-5 py-2.5 font-medium transition-colors flex items-center justify-center gap-2 mt-6 disabled:opacity-70"
          >
            {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Masuk'}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gelar-muted">
          Belum punya akun? <Link href="/register" className="text-sky-600 font-medium hover:underline">Daftar sekarang</Link>
        </div>

        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 border-t border-sky-100"></div>
          <span className="text-xs text-slate-400 uppercase font-medium">atau</span>
          <div className="flex-1 border-t border-sky-100"></div>
        </div>

        <button 
          onClick={handleGoogleLogin}
          className="w-full bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded-xl px-5 py-2.5 font-medium transition-colors flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Google Sign-in
        </button>
      </div>
    </div>
  )
}
