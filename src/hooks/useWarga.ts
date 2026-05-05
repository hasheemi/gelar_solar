import { useEffect, useState } from 'react'
import { doc, onSnapshot, setDoc, arrayUnion, arrayRemove } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { WargaData, Perangkat } from '@/types'
import { hitungKonsumsiHarian, hitungKwpRekomendasi } from '@/lib/calculations'

export function useWarga(uid: string | undefined) {
  const [data, setData] = useState<WargaData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!uid) {
      setLoading(false)
      return
    }
    
    const unsubscribe = onSnapshot(doc(db, 'wargaData', uid), (snap) => {
      if (snap.exists()) {
        setData({ uid: snap.id, ...snap.data() } as WargaData)
      } else {
        // Init empty if not found
        setData({
          uid,
          paguyubanId: '',
          dayaTerpasang: 0,
          tipeBangunan: 'rumah_tapak',
          luasAtap: null,
          lokasi: null,
          perangkat: [],
          updatedAt: new Date(),
        })
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [uid])

  const tambahPerangkat = async (perangkat: Omit<Perangkat, 'id'>) => {
    if (!uid) return
    const newPerangkat = { ...perangkat, id: crypto.randomUUID() }
    
    // Use setDoc with merge to ensure document is created if it doesn't exist
    await setDoc(doc(db, 'wargaData', uid), {
      perangkat: arrayUnion(newPerangkat),
      updatedAt: new Date(),
    }, { merge: true })
  }

  const hapusPerangkat = async (perangkatId: string) => {
    if (!uid || !data) return
    const toRemove = data.perangkat.find(p => p.id === perangkatId)
    if (!toRemove) return
    
    await setDoc(doc(db, 'wargaData', uid), {
      perangkat: arrayRemove(toRemove),
      updatedAt: new Date(),
    }, { merge: true })
  }

  const updateProfil = async (profil: Partial<WargaData>) => {
    if (!uid) return
    await setDoc(doc(db, 'wargaData', uid), {
      ...profil,
      updatedAt: new Date(),
    }, { merge: true })
  }

  const konsumsiHarian = data ? hitungKonsumsiHarian(data.perangkat || []) : 0
  const kwpRekomendasi = hitungKwpRekomendasi(konsumsiHarian)

  return {
    data,
    loading,
    tambahPerangkat,
    hapusPerangkat,
    updateProfil,
    konsumsiHarian,
    kwpRekomendasi,
  }
}
