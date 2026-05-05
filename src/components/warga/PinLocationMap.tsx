'use client'

import React, { useRef, useMemo, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix Leaflet icon issue with Next.js (requires icons in public dir or unpkg)
const markerIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
})

interface DraggableMarkerProps {
  position: { lat: number; lng: number } | null
  onPosChange: (pos: { lat: number; lng: number }) => void
}

function DraggableMarker({ position, onPosChange }: DraggableMarkerProps) {
  const markerRef = useRef<L.Marker>(null)

  const eventHandlers = useMemo(
    () => ({
      dragend() {
        const marker = markerRef.current
        if (marker != null) {
          onPosChange(marker.getLatLng())
        }
      },
    }),
    [onPosChange]
  )

  useMapEvents({
    click(e) {
      onPosChange({ lat: e.latlng.lat, lng: e.latlng.lng })
    },
  })

  if (!position) return null

  return (
    <Marker
      draggable={true}
      eventHandlers={eventHandlers}
      position={position}
      ref={markerRef}
      icon={markerIcon}
    />
  )
}

interface PinLocationMapProps {
  position: { lat: number; lng: number } | null
  onPosChange: (pos: { lat: number; lng: number }) => void
  defaultCenter?: { lat: number; lng: number }
}

const DEFAULT_CENTER = { lat: -7.250445, lng: 112.768845 } // Surabaya

export default function PinLocationMap({ position, onPosChange, defaultCenter = DEFAULT_CENTER }: PinLocationMapProps) {
  const center = position || defaultCenter

  return (
    <div className="h-full w-full relative z-0">
      <MapContainer 
        center={center} 
        zoom={13} 
        scrollWheelZoom={true} 
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <DraggableMarker position={position} onPosChange={onPosChange} />
      </MapContainer>
    </div>
  )
}
