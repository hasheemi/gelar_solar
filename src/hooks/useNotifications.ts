import { useEffect, useState } from 'react'
import { collection, query, orderBy, limit, onSnapshot, doc, updateDoc, writeBatch } from 'firebase/firestore'
import { db } from '@/lib/firebase'

export interface NotificationMsg {
  id: string
  type: 'reminder' | 'announcement' | 'roi_update' | 'vendor_response'
  title: string
  body: string
  read: boolean
  createdAt: any
}

export function useNotifications(uid: string | undefined) {
  const [notifs, setNotifs] = useState<NotificationMsg[]>([])
  const [unreadCount, setUnreadCount] = useState(0)

  useEffect(() => {
    if (!uid) {
      setNotifs([])
      setUnreadCount(0)
      return
    }

    const q = query(
      collection(db, `notifications/${uid}/messages`),
      orderBy('createdAt', 'desc'),
      limit(20)
    )

    const unsubscribe = onSnapshot(q, (snap) => {
      const msgs = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as NotificationMsg))
      setNotifs(msgs)
      setUnreadCount(msgs.filter(m => !m.read).length)
    })

    return () => unsubscribe()
  }, [uid])

  const markAsRead = async (notifId: string) => {
    if (!uid) return
    await updateDoc(doc(db, `notifications/${uid}/messages`, notifId), {
      read: true
    })
  }

  const markAllRead = async () => {
    if (!uid) return
    const unreadNotifs = notifs.filter(n => !n.read)
    if (unreadNotifs.length === 0) return

    const batch = writeBatch(db)
    unreadNotifs.forEach(n => {
      const ref = doc(db, `notifications/${uid}/messages`, n.id)
      batch.update(ref, { read: true })
    })
    await batch.commit()
  }

  return { notifs, unreadCount, markAsRead, markAllRead }
}
