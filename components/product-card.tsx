import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { ProductEntry } from '@/lib/products'
import { SafeImage } from '@/components/safe-image'

export function ProductCard({ product }: { product: ProductEntry }) {
  return <Link href={`/products/${product.slug}`} className="group block">
    <div className="photo-hover relative aspect-[4/3] bg-[#e8e5da]"><SafeImage src={product.data.image} alt={product.data.title} loading="lazy" className="h-full w-full object-cover"/><span className="absolute left-4 top-4 bg-[var(--ivory)] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.13em] text-[var(--forest)]">{product.data.category}</span></div>
    <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] py-4"><div><h3 className="font-display text-2xl text-[var(--forest)]">{product.data.title}</h3><p className="mt-1 text-xs text-[var(--muted)]">Origin: {product.data.origin}</p></div><ArrowUpRight className="mt-2 shrink-0 text-[var(--forest)] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" size={18}/></div>
  </Link>
}
