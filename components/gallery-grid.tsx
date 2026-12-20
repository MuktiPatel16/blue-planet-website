'use client'

import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { SafeImage } from '@/components/safe-image'

const images = [
  { src: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=85', alt: 'Golden field of grain under an open sky', category: 'Harvests' },
  { src: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=1400&q=85', alt: 'Harvested rice grains', category: 'Grains' },
  { src: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=1400&q=85', alt: 'Ripe mangoes', category: 'Produce' },
  { src: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=1400&q=85', alt: 'Fresh grapes on the vine', category: 'Produce' },
  { src: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1400&q=85', alt: 'Wheat field in warm light', category: 'Harvests' },
  { src: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=1400&q=85', alt: 'Close view of rice grains', category: 'Grains' },
  { src: 'https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&w=1400&q=85', alt: 'Fresh pomegranate', category: 'Produce' },
  { src: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=1400&q=85', alt: 'Corn cobs ready for harvest', category: 'Harvests' },
]
const filters = ['All', 'Harvests', 'Grains', 'Produce']

export function GalleryGrid() {
  const [filter, setFilter] = useState('All')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const visible = images.filter((image) => filter === 'All' || image.category === filter)
  const selected = selectedIndex !== null ? visible[selectedIndex] ?? null : null

  useEffect(() => {
    setSelectedIndex(null)
  }, [filter])

  useEffect(() => {
    if (selectedIndex === null) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null)
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % visible.length))
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + visible.length) % visible.length))
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex, visible.length])

  return <>
    <div className="section-pad pb-8 pt-10"><div className="flex flex-wrap gap-2" aria-label="Filter gallery">{filters.map((item) => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${filter === item ? 'border-[var(--forest)] bg-[var(--forest)] text-[var(--ivory)]' : 'border-[var(--line)] text-[var(--forest)] hover:border-[var(--forest)]'}`}>{item}</button>)}</div></div>
    <div className="section-pad grid grid-cols-2 gap-3 pb-20 pt-0 md:grid-cols-4 md:gap-5">{visible.map((image, index) => <button key={image.src} type="button" onClick={() => setSelectedIndex(index)} aria-label={`View larger: ${image.alt}`} className="group relative aspect-[4/5] overflow-hidden bg-[var(--sand)]"><SafeImage src={image.src} alt={image.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"/><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--deep)]/80 to-transparent p-4 pt-10 text-left text-xs font-semibold uppercase tracking-[.12em] text-[var(--ivory)]">{image.category}</span></button>)}</div>
    {selected && selectedIndex !== null && (
      <div className="fixed inset-0 z-[1100] flex items-center justify-center bg-[var(--deep)]/95 p-4" role="dialog" aria-modal="true" aria-label={selected.alt} onClick={() => setSelectedIndex(null)}>
        <button type="button" onClick={() => setSelectedIndex(null)} aria-label="Close image" className="absolute right-5 top-5 z-10 flex size-11 items-center justify-center rounded-full bg-[var(--ivory)] text-[var(--forest)]"><X size={20}/></button>
        {visible.length > 1 && (
          <>
            <button type="button" onClick={(event) => { event.stopPropagation(); setSelectedIndex((selectedIndex - 1 + visible.length) % visible.length) }} aria-label="Previous image" className="absolute left-4 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--ivory)]/90 text-[var(--forest)] hover:bg-[var(--ivory)]"><ChevronLeft size={20}/></button>
            <button type="button" onClick={(event) => { event.stopPropagation(); setSelectedIndex((selectedIndex + 1) % visible.length) }} aria-label="Next image" className="absolute right-4 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--ivory)]/90 text-[var(--forest)] hover:bg-[var(--ivory)]"><ChevronRight size={20}/></button>
          </>
        )}
        <figure className="flex max-h-[88vh] max-w-full flex-col items-center gap-3" onClick={(event) => event.stopPropagation()}>
          <SafeImage src={selected.src} alt={selected.alt} className="max-h-[80vh] max-w-full object-contain"/>
          <figcaption className="text-center text-xs text-white/80">{selected.alt}</figcaption>
        </figure>
      </div>
    )}
  </>
}
