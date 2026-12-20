import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Globe2, Leaf, ShieldCheck, Ship } from 'lucide-react'
import { getPublishedProducts } from '@/lib/products'
import { ProductCard } from '@/components/product-card'
import { WorldMap } from '@/components/world-map'

export function HomeHero() {
  return <section className="hero-cover relative flex min-h-[760px] h-[100svh] max-h-[1020px] items-end bg-[url('/images/harvest-hero.png')] text-white">
    <div className="hero-scrim absolute inset-0" />
    <div className="container-wide relative z-10 grid min-h-[730px] grid-cols-1 items-end gap-10 pb-16 pt-36 md:min-h-[850px] md:grid-cols-[1.3fr_.7fr] md:pb-24">
      <div className="max-w-[850px]"><p className="eyebrow !text-[var(--gold)]">Agricultural commodities · India</p><h1 className="font-display mt-7 text-balance text-5xl leading-[1.02] sm:text-6xl md:text-7xl lg:text-[92px]">From India&apos;s Harvests to the World&apos;s Markets.</h1><p className="mt-7 max-w-2xl text-sm leading-7 text-white/80 md:text-base">Connecting agricultural products with global opportunities through quality sourcing, dependable supply and trusted international trade partnerships.</p><div className="mt-9 flex flex-wrap gap-3"><Link className="button-primary" href="/products">Explore Products <ArrowUpRight size={15} /></Link><Link className="button-outline" href="/request-quote">Partner With Us <ArrowRight size={15} /></Link></div></div>
      <div className="hidden justify-self-end border-l border-white/40 pb-2 pl-7 text-xs uppercase leading-6 tracking-[.17em] text-white/75 md:block">Connecting<br />Harvests<br />to the World <ArrowDown className="mt-4 text-[var(--gold)]" size={18} /></div>
    </div>
    <span className="absolute bottom-0 left-0 h-1 w-full bg-[var(--gold)]" />
  </section>
}

export function CompanyIntro() {
  return <section className="section-pad"><div className="container-wide grid items-center gap-12 md:grid-cols-[.85fr_1.15fr] md:gap-20"><div className="relative min-h-[420px] overflow-hidden bg-[#d9d9c9]"><img src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1100&q=85" alt="Close view of golden rice grains ready for processing" className="absolute inset-0 h-full w-full object-cover"/><div className="absolute bottom-0 left-0 bg-[var(--forest)] px-7 py-5 text-white"><span className="font-display text-2xl">India</span><span className="ml-3 text-[9px] uppercase tracking-[.19em] text-white/70">Source of our harvest</span></div></div><div><p className="eyebrow">Blue Planet International</p><h2 className="font-display mt-5 max-w-2xl text-balance text-4xl leading-tight text-[var(--forest)] md:text-5xl">Rooted in Agriculture. Connected to the World.</h2><p className="mt-6 max-w-xl text-sm leading-7 text-[var(--muted)]">We are an Indian exporter of rice, wheat, millets and maize, working with trusted farms and suppliers to bring agricultural products to global markets. Our focus is on consistency, transparent communication and dependable bulk supply.</p><p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">From product selection through processing, packing and shipment coordination, we work to support the requirements of international buyers.</p><Link href="/about" className="text-link mt-8">Discover our company <span>→</span></Link></div></div></section>
}

export function VerifiedNotes() {
  return <section className="border-y border-[var(--line)] bg-[#eeece2] py-12"><div className="container-wide grid gap-6 sm:grid-cols-3"><div><p className="eyebrow">Company profile</p><h3 className="font-display mt-2 text-2xl text-[var(--forest)]">India-based exporter</h3></div><div><p className="eyebrow">Product focus</p><h3 className="font-display mt-2 text-2xl text-[var(--forest)]">Grains, fruits & vegetables</h3></div><div><p className="eyebrow">Export markets</p><h3 className="font-display mt-2 text-2xl text-[var(--forest)]">Serving buyers worldwide</h3></div></div></section>
}

export async function ProductShowcase() {
  const products = (await getPublishedProducts()).slice(0, 6)
  return <section className="section-pad bg-white"><div className="container-wide"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="eyebrow">Selected portfolio</p><h2 className="font-display mt-4 text-4xl text-[var(--forest)] md:text-5xl">Our product range</h2><p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">A considered selection of Indian agricultural commodities for wholesale and international trade.</p></div><Link href="/products" className="text-link">View all products <span>→</span></Link></div><div className="mt-10 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">{products.map((product) => <ProductCard key={product.slug} product={product} />)}</div></div></section>
}

export function WhyBluePlanet() {
 const features = [
  { icon: Leaf, title: 'Careful sourcing', copy: 'Products sourced from trusted farms and reliable suppliers across India.' },
  { icon: ShieldCheck, title: 'Quality focus', copy: 'Product selection, processing and packing guided by consistency and buyer requirements.' },
  { icon: Ship, title: 'Bulk supply', copy: 'Coordinated supply and shipping support for international and domestic buyers.' },
  { icon: Globe2, title: 'Trade partnerships', copy: 'Transparent communication and long-term relationships with buyers in global markets.' },
 ]
 return <section className="section-pad bg-[var(--forest)] text-white"><div className="container-wide"><div className="max-w-2xl"><p className="eyebrow !text-[var(--gold)]">The Blue Planet approach</p><h2 className="font-display mt-5 text-balance text-4xl leading-tight md:text-5xl">A dependable partner from source to shipment.</h2></div><div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{features.map(({icon:Icon,title,copy})=><article key={title} className="border-t border-white/25 pt-6"><Icon className="text-[var(--gold)]" size={22}/><h3 className="font-display mt-5 text-2xl">{title}</h3><p className="mt-3 text-sm leading-7 text-white/70">{copy}</p></article>)}</div></div></section>
}

export function GlobalPreview() {
 return <section className="section-pad overflow-hidden"><div className="container-wide grid items-center gap-8 lg:grid-cols-[.75fr_1.25fr]"><div><p className="eyebrow">Global presence</p><h2 className="font-display mt-4 text-4xl leading-tight text-[var(--forest)] md:text-5xl">Indian origin.<br/>Worldwide outlook.</h2><p className="mt-5 max-w-md text-sm leading-7 text-[var(--muted)]">Blue Planet International serves buyers across multiple countries. Specific destination markets are shared directly with buyers as part of an enquiry.</p><Link href="/global-presence" className="text-link mt-7">Explore our global reach <span>→</span></Link></div><WorldMap compact/></div></section>
}

export function ProcessStrip() {
 const steps=['Sourcing','Selection','Quality inspection','Packaging','Documentation','Shipment']
 return <section className="bg-[#eeece2] py-16"><div className="container-wide"><p className="eyebrow">How we work</p><h2 className="font-display mt-3 text-3xl text-[var(--forest)]">From farm to international market</h2><div className="mt-9 grid grid-cols-2 gap-y-6 md:grid-cols-3 lg:grid-cols-6">{steps.map((step,i)=><div key={step} className="flex items-center gap-3"><span className="font-display text-xl text-[var(--gold)]">{String(i+1).padStart(2,'0')}</span><span className="text-xs font-semibold tracking-wide">{step}</span></div>)}</div></div></section>
}

export function GalleryPreview() {
 const photos=[
  ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85','Open fields beneath a wide sky'],
  ['https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1000&q=85','Harvested rice grains'],
  ['https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=1000&q=85','Fresh produce in a market'],
 ]
 return <section className="section-pad bg-white"><div className="container-wide"><div className="flex items-end justify-between gap-4"><div><p className="eyebrow">Gallery</p><h2 className="font-display mt-3 text-4xl text-[var(--forest)]">A closer look at our world</h2></div><Link href="/gallery" className="text-link hidden sm:inline-flex">View gallery <span>→</span></Link></div><div className="mt-9 grid h-[270px] gap-3 sm:h-[370px] sm:grid-cols-[1.35fr_1fr_1fr]">{photos.map(([src,alt],i)=><div key={src} className={`photo-hover relative min-h-0 ${i===2?'hidden sm:block':''}`}><img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover"/><span className="absolute bottom-4 left-4 text-[9px] font-bold uppercase tracking-[.17em] text-white drop-shadow">{alt}</span></div>)}</div></div></section>
}

export function PartnershipCta() {
 return <section className="bg-[var(--gold)] py-16 md:py-20"><div className="container-wide flex flex-col justify-between gap-7 md:flex-row md:items-center"><div><p className="eyebrow !text-[var(--deep)]">For buyers and partners</p><h2 className="font-display mt-3 text-4xl text-[var(--deep)] md:text-5xl">Let&apos;s Build a Global Partnership.</h2></div><Link href="/request-quote" className="button-primary border-[var(--deep)] bg-[var(--deep)] text-white hover:bg-transparent hover:text-[var(--deep)]">Request a Quote <ArrowRight size={15}/></Link></div></section>
}
