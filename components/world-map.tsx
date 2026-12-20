
'use client'

import { useEffect, useState } from 'react'
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup,
  Line,
} from 'react-simple-maps'
import worldAtlas from 'world-atlas/countries-110m.json'

const worldGeography =
  worldAtlas as unknown as Parameters<typeof Geographies>[0]['geography']

const INDIA: [number, number] = [78.9629, 20.5937]

const destinations = [
  { name: 'Mombasa, Kenya', country: 'Kenya', coordinates: [39.6682, -4.0435] as [number, number] },
  { name: 'Benin', country: 'Benin', coordinates: [2.3912, 6.3703] as [number, number] },
  { name: 'Togo', country: 'Togo', coordinates: [1.2228, 6.1319] as [number, number] },
  { name: "Côte d'Ivoire", country: "Côte d'Ivoire", coordinates: [-4.0083, 5.36] as [number, number] },
  { name: 'Sri Lanka', country: 'Sri Lanka', coordinates: [79.8612, 6.9271] as [number, number] },
  { name: 'UAE', country: 'United Arab Emirates', coordinates: [55.2708, 25.2048] as [number, number] },
]

const WORLD_OVERVIEW = 1000
const ZOOM_IN = 1200
const SAILING = 4000
const DESTINATION_HOLD = 1000
const ZOOM_OUT = 1000

const TOTAL_DURATION =
  WORLD_OVERVIEW + ZOOM_IN + SAILING + DESTINATION_HOLD + ZOOM_OUT

function ease(value: number) {
  return value * value * (3 - 2 * value)
}

// Smoothly interpolates between two geographic coordinates.
function interpolate(
  start: [number, number],
  end: [number, number],
  progress: number
): [number, number] {
  const toVector = ([longitude, latitude]: [number, number]) => {
    const lon = (longitude * Math.PI) / 180
    const lat = (latitude * Math.PI) / 180

    return [
      Math.cos(lat) * Math.cos(lon),
      Math.cos(lat) * Math.sin(lon),
      Math.sin(lat),
    ]
  }

  const a = toVector(start)
  const b = toVector(end)

  const dot = Math.max(
    -1,
    Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2])
  )

  const omega = Math.acos(dot)

  if (omega < 0.0001) return start

  const sinOmega = Math.sin(omega)

  const first = Math.sin((1 - progress) * omega) / sinOmega
  const second = Math.sin(progress * omega) / sinOmega

  const x = first * a[0] + second * b[0]
  const y = first * a[1] + second * b[1]
  const z = first * a[2] + second * b[2]

  const longitude = Math.atan2(y, x) * (180 / Math.PI)
  const latitude =
    Math.atan2(z, Math.sqrt(x * x + y * y)) * (180 / Math.PI)

  return [longitude, latitude]
}

export function WorldMap({ compact = false }: { compact?: boolean }) {
  const [routeIndex, setRouteIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [showOrigin, setShowOrigin] = useState(true)
  const [showRoutes, setShowRoutes] = useState(true)

  const [mapCenter, setMapCenter] = useState<[number, number]>([30, 14])
  const [zoom, setZoom] = useState(1.1)
  const [shipPosition, setShipPosition] = useState<[number, number]>(INDIA)
  const [progress, setProgress] = useState(0)
  const [animationPhase, setAnimationPhase] = useState('Global overview')

  const destination = destinations[routeIndex]

  useEffect(() => {
    if (!isPlaying) return

    let animationFrame = 0
    let startTime = 0
    let lastUpdate = 0

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp

      const elapsed = timestamp - startTime

      if (timestamp - lastUpdate >= 30 || elapsed >= TOTAL_DURATION) {
        lastUpdate = timestamp

        // PHASE 1: Show the complete world map.
        if (elapsed <= WORLD_OVERVIEW) {
          setAnimationPhase('Global overview')
          setMapCenter([30, 14])
          setZoom(1.1)
          setShipPosition(INDIA)
          setProgress(0)
        }

        // PHASE 2: Zoom towards India.
        else if (elapsed <= WORLD_OVERVIEW + ZOOM_IN) {
          const phaseProgress = ease(
            (elapsed - WORLD_OVERVIEW) / ZOOM_IN
          )

          setAnimationPhase('Sourcing from India')

          setMapCenter(
            interpolate([30, 14], INDIA, phaseProgress)
          )

          setZoom(1.1 + (2.6 - 1.1) * phaseProgress)
          setShipPosition(INDIA)
        }

        // PHASE 3: Ship travels while the camera follows it.
        else if (
          elapsed <= WORLD_OVERVIEW + ZOOM_IN + SAILING
        ) {
          const sailingElapsed = elapsed - WORLD_OVERVIEW - ZOOM_IN
          const phaseProgress = ease(sailingElapsed / SAILING)

          const position = interpolate(
            INDIA,
            destination.coordinates,
            phaseProgress
          )

          setAnimationPhase(`Shipping to ${destination.name}`)
          setShipPosition(position)
          setMapCenter(position)
          setZoom(2.6)
          setProgress(phaseProgress * 100)
        }

        // PHASE 4: Reveal the destination.
        else if (
          elapsed <= WORLD_OVERVIEW + ZOOM_IN + SAILING + DESTINATION_HOLD
        ) {
          setAnimationPhase(`Destination: ${destination.name}`)
          setMapCenter(destination.coordinates)
          setShipPosition(destination.coordinates)
          setZoom(2.8)
          setProgress(100)
        }

        // PHASE 5: Zoom back out to the world view.
        else if (elapsed <= TOTAL_DURATION) {
          const phaseProgress = ease(
            (elapsed -
              WORLD_OVERVIEW -
              ZOOM_IN -
              SAILING -
              DESTINATION_HOLD) /
            ZOOM_OUT
          )

          setAnimationPhase('Global overview')

          setMapCenter(
            interpolate(destination.coordinates, [30, 14], phaseProgress)
          )

          setZoom(2.8 - (2.8 - 1.1) * phaseProgress)
          setProgress(100)
        }
      }

      if (elapsed >= TOTAL_DURATION) {
        setRouteIndex((previous) => (previous + 1) % destinations.length)
        return
      }

      animationFrame = requestAnimationFrame(animate)
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [isPlaying, routeIndex, destination])

  return (
    <div
      className={`relative overflow-hidden border border-[var(--line)] bg-[var(--sand)] p-3 md:p-6 ${compact ? 'max-h-[390px]' : ''
        }`}
    >
      {/* Map heading */}
      <div className="pointer-events-none absolute left-4 top-4 z-10 max-w-[190px] md:left-6 md:top-6">
        <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[var(--muted)]">
          Global trade network
        </p>

        <p className="mt-1 font-display text-2xl text-[var(--forest)]">
          India to the World
        </p>

        <p className="mt-1 text-[10px] font-medium uppercase tracking-wider text-[var(--muted)]">
          {animationPhase}
        </p>
      </div>

      {/* World map */}
      <ComposableMap
        projectionConfig={{ scale: compact ? 125 : 150 }}
        className="h-auto w-full"
        aria-label="Animated world map showing shipping routes from India to international markets"
      >
        <ZoomableGroup
          center={mapCenter}
          zoom={zoom}
          minZoom={1}
          maxZoom={4}
        >
          <Geographies geography={worldGeography}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="#d8d7cc"
                  stroke="#f5f2e9"
                  strokeWidth={0.55}
                  style={{ outline: 'none' }}
                  className="world-geography"
                />
              ))
            }
          </Geographies>

          {/* Shipping routes */}
          {showRoutes &&
            destinations.map((item, index) => (
              <Line
                key={item.name}
                from={INDIA}
                to={item.coordinates}
                stroke={index === routeIndex ? '#b58a45' : '#123d32'}
                strokeWidth={index === routeIndex ? 1.6 : 0.65}
                strokeOpacity={index === routeIndex ? 0.85 : 0.2}
                strokeDasharray={index === routeIndex ? '3 2' : '2 4'}
              />
            ))}

          {/* Destination markers */}
          {destinations.map((item, index) => (
            <Marker key={item.name} coordinates={item.coordinates}>
              <circle
                r={index === routeIndex ? 5 : 3}
                fill={index === routeIndex ? '#d5ad68' : '#123d32'}
                stroke="#f5f2e9"
                strokeWidth={1}
                opacity={index === routeIndex ? 1 : 0.7}
              />
            </Marker>
          ))}

          {/* India sourcing marker */}
          {showOrigin && (
            <Marker coordinates={INDIA}>
              <circle
                r={8}
                fill="#d5ad68"
                stroke="#123d32"
                strokeWidth={2}
              />
              <circle
                r={17}
                fill="none"
                stroke="#123d32"
                strokeWidth={1}
                opacity={0.35}
              />
            </Marker>
          )}

          {/* Elegant cargo vessel */}
          <Marker coordinates={shipPosition}>
            <g transform="translate(-30, -13)">
              {/* Vessel hull */}
              <path
                d="M2 17 L58 17 L51 27 L12 27 Z"
                fill="#123d32"
                stroke="#0b2922"
                strokeWidth="1"
              />

              {/* Gold deck accent */}
              <path
                d="M8 16 H54"
                stroke="#d5ad68"
                strokeWidth="1.2"
              />

              {/* Lower cargo containers */}
              <rect x="12" y="7" width="10" height="9" rx="0.6" fill="#d8d7cc" />
              <rect x="23" y="7" width="10" height="9" rx="0.6" fill="#8b9b91" />
              <rect x="34" y="7" width="10" height="9" rx="0.6" fill="#d8d7cc" />

              {/* Upper cargo containers */}
              <rect x="18" y="-1" width="10" height="7" rx="0.6" fill="#8b9b91" />
              <rect x="29" y="-1" width="10" height="7" rx="0.6" fill="#d8d7cc" />

              {/* Container detailing */}
              {[14, 25, 36].map((x) => (
                <path
                  key={x}
                  d={`M${x} 8 V15`}
                  stroke="#123d32"
                  strokeWidth="0.45"
                  opacity="0.35"
                />
              ))}

              {/* Vessel bridge */}
              <path
                d="M46 7 H53 V16 H46 Z"
                fill="#f5f2e9"
                stroke="#123d32"
                strokeWidth="0.8"
              />

              <path
                d="M48 9 H51"
                stroke="#123d32"
                strokeWidth="0.7"
              />

              {/* Subtle water trail */}
              <path
                d="M-5 23 H5 M-2 26 H8"
                stroke="#d5ad68"
                strokeWidth="0.8"
                strokeLinecap="round"
                opacity="0.7"
              />
            </g>
          </Marker>
        </ZoomableGroup>
      </ComposableMap>

      {/* Animation controls */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => setIsPlaying((value) => !value)}
            className="text-xs font-semibold text-[var(--forest)] transition-opacity hover:opacity-70"
          >
            {isPlaying ? 'Pause animation' : 'Play animation'}
          </button>

          <button
            type="button"
            onClick={() => setShowRoutes((value) => !value)}
            className="text-xs font-semibold text-[var(--forest)] transition-opacity hover:opacity-70"
            aria-pressed={showRoutes}
          >
            {showRoutes ? 'Hide routes' : 'Show routes'}
          </button>

          <button
            type="button"
            onClick={() => setShowOrigin((value) => !value)}
            className="text-xs font-semibold text-[var(--forest)] transition-opacity hover:opacity-70"
            aria-pressed={showOrigin}
          >
            {showOrigin ? 'Hide India marker' : 'Show India marker'}
          </button>
        </div>

        <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
          {destination.country}
        </span>
      </div>

      {/* Sailing progress */}
      <div className="mt-3 h-[2px] w-full overflow-hidden bg-[#d8d7cc]">
        <div
          className="h-full bg-[#b58a45] transition-[width] duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Destination list */}
      {!compact && (
        <>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
            {destinations.map((item, index) => (
              <div
                key={item.name}
                className="flex items-center gap-2 text-[10px] text-[var(--muted)]"
              >
                <span
                  className={`size-1.5 rounded-full ${index === routeIndex
                      ? 'bg-[#b58a45]'
                      : 'bg-[var(--forest)]'
                    }`}
                />
                {item.name}
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">
            Connecting Indian sourcing origins with international markets
            through global maritime trade.
          </p>
        </>
      )}
    </div>
  )
}
