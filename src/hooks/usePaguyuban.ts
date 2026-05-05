import { useEffect, useState } from 'react'
import { doc, onSnapshot, collection, query, where } from 'firebase/firestore'
import { db } from '@/lib/firebase'
import type { Paguyuban, WargaData } from '@/types'

export function usePaguyuban(paguyubanId: string | null | undefined) {
  const [paguyuban, setPaguyuban] = useState<Paguyuban | null>(null)
  const [anggota, setAnggota] = useState<WargaData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!paguyubanId) {
      setLoading(false)
      return
    }

    setLoading(true)

    // Real-time listener paguyuban
    const unsubPaguyuban = onSnapshot(
      doc(db, 'paguyubans', paguyubanId),
      (snap) => {
        if (snap.exists()) {
          setPaguyuban({ id: snap.id, ...snap.data() } as Paguyuban)
        } else {
          setPaguyuban(null)
        }
      }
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
