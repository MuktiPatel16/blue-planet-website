'use client'

import { useState } from 'react'
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps'
import worldAtlas from 'world-atlas/countries-110m.json'

const worldGeography = worldAtlas as unknown as Parameters<typeof Geographies>[0]['geography']

export function WorldMap({ compact = false }: { compact?: boolean }) {
  const [showOrigin, setShowOrigin] = useState(true)
  return <div className={`relative overflow-hidden border border-[var(--line)] bg-[var(--sand)] p-3 md:p-6 ${compact ? 'max-h-[390px]' : ''}`}>
    <div className="pointer-events-none absolute left-4 top-4 z-10 max-w-[180px] md:left-6 md:top-6"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-[var(--muted)]">Sourcing origin</p><p className="mt-1 font-display text-2xl text-[var(--forest)]">India</p></div>
    <ComposableMap projectionConfig={{ scale: compact ? 125 : 150 }} className="h-auto w-full" aria-label="World map showing India as the sourcing origin">
      <ZoomableGroup center={[0, 14]} minZoom={1} maxZoom={4}>
        <Geographies geography={worldGeography}>{({ geographies }) => geographies.map((geo) => <Geography key={geo.rsmKey} geography={geo} fill="#d8d7cc" stroke="#f5f2e9" strokeWidth={0.55} style={{ outline: 'none' }} className="world-geography"/>)}</Geographies>
        {showOrigin && <Marker coordinates={[78.9629, 20.5937]}><circle r={8} fill="#d5ad68" stroke="#123d32" strokeWidth={2}/><circle r={17} fill="none" stroke="#123d32" strokeWidth={1} opacity={0.35}/></Marker>}
      </ZoomableGroup>
    </ComposableMap>
    <button className="mt-2 flex items-center gap-2 text-xs font-semibold text-[var(--forest)]" type="button" onClick={() => setShowOrigin((value) => !value)} aria-pressed={showOrigin}><span className="size-3 rounded-full border border-[var(--forest)] bg-[var(--harvest)]" aria-hidden="true"/>{showOrigin ? 'Hide' : 'Show'} sourcing origin</button>
    {!compact && <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">The company website describes supply to multiple countries worldwide. Specific destination markets are not listed here.</p>}
  </div>
}
