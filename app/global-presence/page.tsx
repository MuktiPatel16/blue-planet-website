import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { WorldMap } from '@/components/world-map'
import { ArrowRight, Globe2 } from 'lucide-react'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Global Presence',
  description: 'Discover Blue Planet International’s Indian sourcing base and global trade focus.',
  alternates: { canonical: '/global-presence' },
}

export default function GlobalPresencePage() {
  return <main><PageIntro eyebrow="Global presence" title="An Indian origin. A global outlook." description="Blue Planet International connects agricultural products from India with buyers in international markets." image="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=2000&q=85"/>
    <section className="section-pad grid gap-10 py-14 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><div><p className="eyebrow">From India outward</p><h2 className="font-display text-4xl leading-tight text-[var(--forest)] md:text-5xl">Trade begins with a clear point of origin.</h2><p className="mt-5 max-w-lg text-sm leading-relaxed text-[var(--muted)]">The company website describes supplying multiple countries worldwide. It does not publish a verified list of destination markets, so this map marks India as the sourcing origin without implying specific buyer destinations.</p><div className="mt-7 flex items-center gap-3 border-t border-[var(--line)] pt-5"><Globe2 size={20} className="text-[var(--forest)]"/><p className="text-sm font-semibold text-[var(--forest)]">International export enquiries welcome</p></div></div><WorldMap/></section>
    <section className="section-pad bg-[var(--sand)] py-14"><div className="grid gap-8 md:grid-cols-3">{[{title:'Product selection',text:'Discuss the agricultural products and varieties relevant to your market.'},{title:'Order requirements',text:'Share the quantity, destination and packaging needs for a tailored discussion.'},{title:'Trade coordination',text:'Align product, documentation and shipment details with the Blue Planet team.'}].map((item,index)=><article key={item.title} className="border-t border-[var(--line)] pt-5"><span className="font-mono text-xs uppercase tracking-[.15em] text-[var(--muted)]">0{index+1}</span><h3 className="mt-4 font-display text-3xl text-[var(--forest)]">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{item.text}</p></article>)}</div><Link href="/contact" className="mt-9 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-[var(--forest)]">Talk to our team <ArrowRight size={15}/></Link></section>
  </main>
}
