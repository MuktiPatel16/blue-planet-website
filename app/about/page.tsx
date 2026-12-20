import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Globe2, Sprout, Handshake } from 'lucide-react'
import { PageIntro } from '@/components/page-intro'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Blue Planet International, an Indian agricultural commodities sourcing and export company.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return <main><PageIntro eyebrow="About Blue Planet International" title="Rooted in agriculture. Connected to the world." description="An Indian agricultural commodities sourcing and export company, connecting agricultural products with global markets." image="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85" />
    <section className="section-pad grid gap-10 py-16 md:grid-cols-[.75fr_1.25fr] md:py-24"><div><p className="eyebrow">Our company</p><h2 className="font-display text-4xl leading-tight text-[var(--forest)] md:text-5xl">Trade shaped by the harvest.</h2></div><div className="max-w-3xl"><p className="text-lg leading-relaxed text-[var(--forest)]">Blue Planet International supplies agricultural commodities from India to international markets. Its published product range includes rice, wheat, millets, maize, fresh fruits and vegetables.</p><p className="mt-5 text-base leading-relaxed text-[var(--muted)]">The company describes sourcing from farmers and agricultural regions, with products processed, cleaned and packed for export. It emphasizes dependable supply, quality focus and long-term trade partnerships.</p><p className="mt-5 text-xs leading-relaxed text-[var(--muted)]">Company history, leadership, certifications and customer references are not stated here because they were not available in the source information reviewed.</p></div></section>
    <section className="section-pad bg-[var(--forest)] py-16 text-[var(--ivory)] md:py-20"><p className="eyebrow text-[var(--harvest)]">How we work</p><div className="mt-8 grid gap-8 md:grid-cols-3">{[{ icon: Sprout, title: 'Agricultural sourcing', text: 'A product range built around agricultural commodities from India.' }, { icon: Globe2, title: 'International trade', text: 'Supply and export coordination for buyers across global markets.' }, { icon: Handshake, title: 'Long-term relationships', text: 'Clear communication and collaboration with buyers and partners.' }].map(({ icon: Icon, title, text }) => <article key={title} className="border-t border-[var(--ivory)]/25 pt-5"><Icon size={22} className="text-[var(--harvest)]" /><h3 className="mt-5 font-display text-3xl">{title}</h3><p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--ivory)]/75">{text}</p></article>)}</div></section>
    <section className="section-pad flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-center"><div><p className="eyebrow">Work with us</p><h2 className="font-display text-4xl text-[var(--forest)]">Let&apos;s start with your requirements.</h2></div><Link href="/request-quote" className="button-primary">Request a quote <ArrowUpRight size={16} /></Link></section>
  </main>
}
