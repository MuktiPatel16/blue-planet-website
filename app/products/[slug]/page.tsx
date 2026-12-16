import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { cms } from '@/lib/cms'
import { ProductCard } from '@/components/product-card'

export async function generateStaticParams() {
  return (await cms.getEntries('products')).filter((product) => product.data.status === 'published').map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = await cms.getEntry('products', slug)
  return product ? { title: `${product.data.title} | Blue Planet International`, description: product.data.description } : {}
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await cms.getEntry('products', slug)
  if (!product || product.data.status !== 'published') notFound()
  const related = (await cms.getEntries('products')).filter((item) => item.slug !== slug && item.data.category === product.data.category && item.data.status === 'published').slice(0, 3)
  return <main>
    <div className="section-pad pb-0 pt-8"><Link href="/products" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.13em] text-[var(--muted)] hover:text-[var(--forest)]"><ArrowLeft size={15}/> All products</Link></div>
    <section className="section-pad grid gap-10 py-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:gap-16">
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--sand)]"><img src={product.data.image || '/images/harvest-hero.png'} alt={product.data.title} className="h-full w-full object-cover"/><span className="absolute bottom-5 left-5 bg-[var(--ivory)] px-4 py-2 text-[10px] font-bold uppercase tracking-[.15em] text-[var(--forest)]">{product.data.category}</span></div>
      <div><p className="eyebrow">From India · {product.data.category}</p><h1 className="font-display text-balance text-5xl leading-[1.06] text-[var(--forest)] md:text-7xl">{product.data.title}</h1><p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted)]">{product.data.description}</p><div className="mt-8 flex flex-col gap-3 border-y border-[var(--line)] py-5 text-sm text-[var(--forest)]"><div className="flex items-center gap-3"><Check size={16}/><span>Origin: {product.data.origin}</span></div><div className="flex items-center gap-3"><Check size={16}/><span>Specifications confirmed for each order</span></div><div className="flex items-center gap-3"><Check size={16}/><span>Availability shared on enquiry</span></div></div><Link className="button-primary mt-8" href={`/request-quote?product=${encodeURIComponent(product.data.title)}`}>Enquire about this product <ArrowUpRight size={17}/></Link><p className="mt-4 text-xs leading-relaxed text-[var(--muted)]">Product-grade, packaging and shipment details are agreed with the buyer before order confirmation.</p></div>
    </section>
    {related.length > 0 && <section className="section-pad border-t border-[var(--line)] py-14"><div className="mb-8 flex items-end justify-between gap-4"><div><p className="eyebrow">Explore the range</p><h2 className="font-display text-4xl text-[var(--forest)]">More from {product.data.category}</h2></div><Link href="/products" className="text-xs font-bold uppercase tracking-[.12em] text-[var(--forest)]">All products ↗</Link></div><div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((item) => <ProductCard key={item.slug} product={item}/>)}</div></section>}
  </main>
}
