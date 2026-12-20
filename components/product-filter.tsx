'use client'

import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import type { ProductEntry } from '@/lib/products'
import { ProductCard } from '@/components/product-card'

const categories = ['All products', 'Grains & Cereals', 'Fresh Fruits', 'Vegetables'] as const

export function ProductFilter({ products }: { products: ProductEntry[] }) {
  const [active, setActive] = useState<string>('All products')
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => products.filter(({ data }) => {
    const matchesCategory = active === 'All products' || data.category === active
    const normalizedQuery = query.trim().toLowerCase()
    const matchesQuery = !normalizedQuery || `${data.title} ${data.category} ${data.description}`.toLowerCase().includes(normalizedQuery)
    return matchesCategory && matchesQuery
  }), [active, products, query])
  const hasActiveFilter = active !== 'All products' || query.trim().length > 0
  return <section className="section-pad pt-10">
    <div className="mb-10 flex flex-col gap-5 border-b border-[var(--line)] pb-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.13em] text-[var(--muted)]"><SlidersHorizontal size={15}/> Browse catalogue</div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <label className="flex items-center gap-2 border-b border-[var(--line)] px-1 py-2 text-[var(--muted)]"><Search size={15}/><span className="sr-only">Search products</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" className="w-full bg-transparent text-sm text-[var(--forest)] outline-none placeholder:text-[var(--muted)] sm:w-40"/></label>
        <div className="flex flex-wrap gap-2" aria-label="Filter products">{categories.map((category) => <button key={category} type="button" onClick={() => setActive(category)} aria-pressed={active === category} className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${active === category ? 'border-[var(--forest)] bg-[var(--forest)] text-[var(--ivory)]' : 'border-[var(--line)] text-[var(--forest)] hover:border-[var(--forest)]'}`}>{category}</button>)}</div>
      </div>
    </div>
    <p className="mb-5 text-sm text-[var(--muted)]" aria-live="polite">Showing {filtered.length} {filtered.length === 1 ? 'product' : 'products'}</p>
    {filtered.length ? (
      <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((product) => <ProductCard key={product.slug} product={product}/>)}</div>
    ) : (
      <div className="flex flex-col items-start gap-4 border-t border-[var(--line)] py-10">
        <p className="text-sm text-[var(--muted)]">{products.length === 0 ? 'No products are currently available.' : 'No products match that search. Try another term or category.'}</p>
        {hasActiveFilter && <button type="button" onClick={() => { setActive('All products'); setQuery('') }} className="text-xs font-bold uppercase tracking-[.12em] text-[var(--forest)] underline underline-offset-4">Clear filters</button>}
      </div>
    )}
  </section>
}
