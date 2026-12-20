import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, ClipboardCheck, PackageCheck, Ship, Sprout, ScanSearch, FileText } from 'lucide-react'
import { PageIntro } from '@/components/page-intro'

export const metadata: Metadata = {
  title: 'Infrastructure & Process',
  description: 'Explore Blue Planet International’s sourcing, product handling, packaging and export coordination approach.',
  alternates: { canonical: '/infrastructure' },
}
const steps = [{title:'Sourcing',description:'Products are sourced from farmers and agricultural regions, according to the company’s published overview.',icon:Sprout},{title:'Selection',description:'Product and variety requirements are discussed with the buyer before an order is confirmed.',icon:ScanSearch},{title:'Quality inspection',description:'The company describes a focus on quality and product checks across sourcing and processing.',icon:ClipboardCheck},{title:'Packaging',description:'Packaging requirements are agreed for the product and buyer order.',icon:PackageCheck},{title:'Documentation',description:'Export documentation is coordinated as part of the shipment process.',icon:FileText},{title:'Shipment',description:'Logistics are arranged to support bulk supply and international delivery.',icon:Ship}]
export default function InfrastructurePage() {
  return <main><PageIntro eyebrow="Infrastructure & process" title="Care through every handoff." description="A practical view of sourcing, product handling and export coordination—from first requirements to shipment." image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=85"/>
    <section className="section-pad py-16 md:py-20"><div className="mb-10 max-w-2xl"><p className="eyebrow">The export journey</p><h2 className="font-display text-4xl text-[var(--forest)] md:text-5xl">A considered process, made to fit the order.</h2><p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">The sequence below reflects the company’s stated trade process. Specific facilities, equipment, capacities and certifications are not claimed here.</p></div><div className="grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">{steps.map(({title,description,icon:Icon},index)=><article key={title} className="border-t border-[var(--line)] py-6"><div className="flex items-center justify-between"><Icon size={21} className="text-[var(--forest)]"/><span className="font-mono text-xs text-[var(--muted)]">0{index+1}</span></div><h3 className="mt-6 font-display text-3xl text-[var(--forest)]">{title}</h3><p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{description}</p></article>)}</div></section>
    <section className="section-pad flex flex-col items-start justify-between gap-6 bg-[var(--sand)] py-12 md:flex-row md:items-center"><div><p className="eyebrow">Discuss your shipment</p><h2 className="font-display text-3xl text-[var(--forest)]">Every order starts with your brief.</h2></div><Link href="/request-quote" className="button-primary">Share requirements <ArrowUpRight size={16}/></Link></section>
  </main>
}
