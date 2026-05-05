'use client'

import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { WargaData } from '@/types'
import { hitungKonsumsiHarian } from '@/lib/calculations'

// Fix for default Leaflet icon issues in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

interface GISMapProps {
  anggota: WargaData[]
  center?: [number, number]
  height?: string
}

function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap()
  useEffect(() => {
    map.setView(center, map.getZoom())
  }, [center, map])
  return null
}

export default function GISMap({ anggota, center = [-7.250445, 112.768845], height = "h-[400px]" }: GISMapProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className={`w-full ${height} bg-sky-50 animate-pulse rounded-2xl flex items-center justify-center`}>Loading Map...</div>
  }

  // Coba cari center dari anggota yang punya lokasi pertama jika center default
  const mapCenter = anggota.find(a => a.lokasi)?.lokasi || { lat: center[0], lng: center[1] }

  return (
    <div className={`w-full ${height} rounded-2xl overflow-hidden relative z-0 border border-sky-100 shadow-sm`}>
      <MapContainer 
        center={[mapCenter.lat, mapCenter.lng]} 
        zoom={15} 
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <MapUpdater center={[mapCenter.lat, mapCenter.lng]} />

        {anggota.filter(w => w.lokasi).map((warga, idx) => {
          const kwh = hitungKonsumsiHarian(warga.perangkat)
          
          let color = '#94a3b8' // slate-400 (belum input)
          if (warga.perangkat && warga.perangkat.length > 0) {
            color = kwh > 20 ? '#ef4444' : '#0ea5e9' // merah jika tinggi, sky-500 jika normal
          }

          // Skala radius 5-20px
          const radius = Math.max(5, Math.min(20, 5 + (kwh / 2)))

          return (
            <CircleMarker
              key={warga.uid}
              center={[warga.lokasi!.lat, warga.lokasi!.lng]}
              radius={radius}
              pathOptions={{
                fillColor: color,
                fillOpacity: 0.7,
                color: 'white',
                weight: 2
              }}
            >
              <Popup className="rounded-xl overflow-hidden">
                <div className="font-sans">
                  <div className="font-bold text-slate-900 mb-1">Rumah #{idx + 1}</div>
                  <div className="text-sm text-slate-600 mb-2">{kwh > 0 ? `${kwh.toFixed(1)} kWh/hari` : 'Belum input data'}</div>
                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                    kwh > 20 ? 'bg-red-100 text-red-700' :
                    kwh > 0 ? 'bg-sky-100 text-sky-700' :
                    'bg-slate-100 text-slate-600'
                  }`}>
                    {kwh > 20 ? 'Konsumsi Tinggi' : kwh > 0 ? 'Normal' : 'Belum Lengkap'}
                  </span>
                </div>
              </Popup>
            </CircleMarker>
          )
        })}

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-2 rounded-xl shadow-sm text-xs z-[1000] border border-slate-100">
          <div className="font-semibold text-slate-700 mb-2">Keterangan</div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-[#ef4444] border border-white"></div>
            <span className="text-slate-600">Konsumsi Tinggi ({'>'}20 kWh)</span>
          </div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-3 h-3 rounded-full bg-[#0ea5e9] border border-white"></div>
            <span className="text-slate-600">Normal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#94a3b8] border border-white"></div>
            <span className="text-slate-600">Belum Input Data</span>
          </div>
        </div>
      </MapContainer>
    </div>
  )
}
