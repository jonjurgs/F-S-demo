import { useEffect, useMemo, useRef } from 'react'
import { MapContainer, Marker, Polyline, TileLayer, Tooltip, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import { iconSvg, type IconName } from './Icon'
import type { LatLng } from '../data'
import { BIGHORN_RIVER } from '../river'

export type PinType = 'number' | 'featured' | 'gear' | 'lodging' | 'article' | 'access' | 'food'

export type MapPin = {
  id: string
  type: PinType
  pos: LatLng
  label?: string // number text for numbered pins
  name?: string // permanent label (access sites) or hover tooltip
  permanentLabel?: boolean
}

const PIN_COLORS: Record<PinType, string> = {
  number: '#de6433',
  featured: '#de6433',
  gear: '#2f332c',
  lodging: '#2f332c',
  food: '#2f332c',
  article: '#2a6fb5',
  access: '#4f8a3c',
}
const PIN_ICONS: Partial<Record<PinType, IconName>> = {
  featured: 'star',
  gear: 'gear',
  lodging: 'bed',
  food: 'food',
  article: 'article',
  access: 'map-pin',
}

const iconCache = new Map<string, L.DivIcon>()
function pinIcon(type: PinType, label: string | undefined, selected: boolean) {
  const key = `${type}|${label}|${selected}`
  const hit = iconCache.get(key)
  if (hit) return hit
  const w = selected ? 47 : 36
  const h = selected ? 60 : 46
  const color = PIN_COLORS[type]
  const glyph = type === 'number' ? `<span class="pin-num">${label ?? ''}</span>` : iconSvg(PIN_ICONS[type] ?? 'map-pin', selected ? 20 : 16)
  const html = `<div class="pin ${selected ? 'is-selected' : ''}" style="width:${w}px;height:${h}px">
    <svg viewBox="0 0 36 46" width="${w}" height="${h}"><path d="M18 45C18 45 34 29.5 34 17.5C34 8.4 26.8 1.5 18 1.5S2 8.4 2 17.5C2 29.5 18 45 18 45Z" fill="${color}" stroke="#fff" stroke-width="2.5"/></svg>
    <span class="pin-glyph">${glyph}</span></div>`
  const icon = L.divIcon({ html, className: 'pin-wrap', iconSize: [w, h], iconAnchor: [w / 2, h - 1], tooltipAnchor: [w / 2, -h / 2] })
  iconCache.set(key, icon)
  return icon
}

function FlyTo({ target, zoom }: { target?: LatLng; zoom?: number }) {
  const map = useMap()
  useEffect(() => {
    if (target) map.flyTo(target, zoom ?? map.getZoom(), { duration: 0.6 })
  }, [target, zoom, map])
  return null
}

function ClickToPin({ onPick }: { onPick?: (p: LatLng) => void }) {
  useMapEvents({
    click(e) {
      onPick?.([+e.latlng.lat.toFixed(3), +e.latlng.lng.toFixed(3)])
    },
  })
  return null
}

function Resize() {
  const map = useMap()
  useEffect(() => {
    const ro = new ResizeObserver(() => map.invalidateSize())
    ro.observe(map.getContainer())
    return () => ro.disconnect()
  }, [map])
  return null
}

export function BighornMap({
  pins,
  selectedId,
  onSelect,
  center = [45.372, -107.85],
  zoom = 12,
  interactive = true,
  flyTo,
  onPick,
  className,
  zoomControl = true,
  bounds,
  padTopLeft = [24, 24],
  padBottomRight = [24, 24],
}: {
  pins: MapPin[]
  selectedId?: string | null
  onSelect?: (id: string) => void
  center?: LatLng
  zoom?: number
  interactive?: boolean
  flyTo?: LatLng
  onPick?: (p: LatLng) => void
  className?: string
  zoomControl?: boolean
  bounds?: LatLng[]
  padTopLeft?: [number, number]
  padBottomRight?: [number, number]
}) {
  const b = useMemo(() => (bounds ? L.latLngBounds(bounds) : undefined), [bounds])
  return (
    <div className={`map-wrap ${className ?? ''}`}>
      <MapContainer
        center={b ? undefined : center}
        zoom={b ? undefined : zoom}
        bounds={b}
        boundsOptions={{ paddingTopLeft: padTopLeft, paddingBottomRight: padBottomRight }}
        scrollWheelZoom={interactive}
        dragging={interactive}
        doubleClickZoom={interactive}
        touchZoom={interactive}
        keyboard={interactive}
        zoomControl={false}
        attributionControl
        className="map"
      >
        {/* Esri World Topo: keyless tiles (CARTO now shows an API-key watermark). */}
        <TileLayer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}"
          attribution='Tiles &copy; Esri &mdash; Esri, USGS, NOAA &middot; River &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          maxZoom={18}
        />
        {/* River highlight, styled like Map/Bighorn River in Figma: green buffer + blue channel */}
        <Polyline positions={BIGHORN_RIVER} pathOptions={{ color: '#cfe2b6', weight: 22, opacity: 0.75, lineCap: 'round', lineJoin: 'round', interactive: false }} />
        <Polyline positions={BIGHORN_RIVER} pathOptions={{ color: '#4a90d9', weight: 4, opacity: 0.95, lineCap: 'round', lineJoin: 'round', interactive: false }} />
        {pins.map((p) => (
          <Marker
            key={p.id}
            position={p.pos}
            icon={pinIcon(p.type, p.label, selectedId === p.id)}
            zIndexOffset={selectedId === p.id ? 1000 : p.type === 'number' ? 200 : 0}
            eventHandlers={{ click: () => onSelect?.(p.id) }}
            keyboard={interactive}
            title={p.name}
          >
            {p.name && (
              <Tooltip direction="right" offset={[4, 0]} permanent={!!p.permanentLabel} className={`pin-label ${p.permanentLabel ? 'is-permanent' : ''}`}>
                {p.name}
              </Tooltip>
            )}
          </Marker>
        ))}
        {zoomControl && interactive && <ZoomButtons />}
        <FlyTo target={flyTo} />
        {onPick && <ClickToPin onPick={onPick} />}
        <Resize />
      </MapContainer>
    </div>
  )
}

function ZoomButtons() {
  const map = useMap()
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (ref.current) {
      L.DomEvent.disableClickPropagation(ref.current)
      L.DomEvent.disableScrollPropagation(ref.current)
    }
  }, [])
  return (
    <div className="map-zoom" ref={ref}>
      <button aria-label="Zoom in" onClick={() => map.zoomIn()}>
        +
      </button>
      <button aria-label="Zoom out" onClick={() => map.zoomOut()}>
        −
      </button>
    </div>
  )
}
