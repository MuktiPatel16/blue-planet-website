import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { GalleryGrid } from '@/components/gallery-grid'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Explore a photographic gallery of agricultural harvests and produce.',
  alternates: { canonical: '/gallery' },
}
export default function GalleryPage() {
  return <main><PageIntro eyebrow="Gallery" title="A closer look at the harvest." description="A visual collection inspired by the agricultural products and origins at the heart of international trade." image="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85"/><p className="section-pad pt-8 text-xs text-[var(--muted)]">Illustrative agricultural photography. Images are not represented as Blue Planet International facilities or shipments.</p><GalleryGrid/></main>
}
