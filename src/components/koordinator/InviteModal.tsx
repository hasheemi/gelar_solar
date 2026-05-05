import { useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { Copy, MessageCircle, X } from 'lucide-react'

interface InviteModalProps {
  isOpen: boolean
  onClose: () => void
  kodeUndangan: string
  namaPaguyuban: string
}

export function InviteModal({ isOpen, onClose, kodeUndangan, namaPaguyuban }: InviteModalProps) {
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const urlDaftar = typeof window !== 'undefined' ? `${window.location.origin}/register?code=${kodeUndangan}` : ''
  const waText = encodeURIComponent(`Halo! Mari bergabung dengan Paguyuban Panel Surya "${namaPaguyuban}" di GELAR.\n\nKlik link berikut untuk mendaftar:\n${urlDaftar}\n\nAtau gunakan kode undangan ini:\n*${kodeUndangan}*`)
  const waUrl = `https://wa.me/?text=${waText}`

  const copyToClipboard = () => {
    navigator.clipboard.writeText(kodeUndangan)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl overflow-hidden relative" onClick={e => e.stopPropagation()}>
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-8 text-center">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Undang Warga</h2>
          <p className="text-sm text-slate-500 mb-6">Bagikan kode atau QR ini agar warga bisa bergabung ke paguyuban Anda.</p>

          <div className="bg-sky-50 rounded-2xl p-6 mb-6 flex flex-col items-center">
            <div className="bg-white p-4 rounded-2xl shadow-sm mb-4 inline-block">
              <QRCodeSVG value={urlDaftar} size={160} level="H" />
            </div>
            
            <div className="text-sm text-slate-500 mb-1">Kode Undangan</div>
            <div className="text-4xl font-mono font-bold tracking-widest text-sky-700">
              {kodeUndangan}
            </div>
          </div>

          <div className="space-y-3">
            <button 
              onClick={copyToClipboard}
              className="w-full bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center"
            >
              {copied ? (
                <span className="text-green-600 flex items-center">Disalin!</span>
              ) : (
                <>
                  <Copy size={18} className="mr-2" /> Salin Kode
                </>
              )}
            </button>
            
            <a 
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-medium py-3 px-4 rounded-xl transition-colors flex items-center justify-center"
            >
              <MessageCircle size={18} className="mr-2" /> Bagikan via WhatsApp
            </a>
          </div>

          <p className="text-xs text-slate-400 mt-6">Kode berlaku selama paguyuban aktif</p>
        </div>
      </div>
    </div>
  )
}
