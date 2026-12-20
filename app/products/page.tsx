import type { Metadata } from 'next'
import Link from 'next/link'
import { getPublishedProducts } from '@/lib/products'
import { ProductFilter } from '@/components/product-filter'
import { PageIntro } from '@/components/page-intro'

export const metadata: Metadata = {
  title: 'Products',
  description: 'Explore rice, wheat, maize, millets, fruits and vegetables from Blue Planet International.',
  alternates: { canonical: '/products' },
}

export default async function ProductsPage() {
  const products = await getPublishedProducts()
  return <main><PageIntro eyebrow="Our catalogue" title="Good food travels well." description="Explore our range of Indian agricultural products. Share your destination, quantity and preferred specifications to begin a conversation." image="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=2000&q=85"/><ProductFilter products={products}/><section className="section-pad pt-4"><div className="flex flex-col items-start justify-between gap-5 border-t border-[var(--line)] py-8 md:flex-row md:items-center"><p className="max-w-xl text-sm leading-relaxed text-[var(--muted)]">Product specifications and availability are confirmed against each order. Contact our team with your requirements.</p><Link className="button-primary" href="/request-quote">Discuss a requirement <span aria-hidden="true">↗</span></Link></div></section></main>
}
