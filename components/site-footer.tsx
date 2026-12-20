import Link from 'next/link'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { company, navigation } from '@/lib/company'

export function SiteFooter() {
  return <footer className="bg-[var(--deep)] text-[var(--white)]">
    <div className="container-wide grid gap-12 py-16 md:grid-cols-[1.4fr_.8fr_1fr] md:py-20">
      <div><Link href="/" className="flex items-center gap-3"><span className="brand-mark">B</span><span className="flex flex-col leading-tight"><span className="font-display text-lg tracking-wide">BLUE PLANET</span><span className="mt-1 text-[8px] tracking-[.25em]">INTERNATIONAL</span></span></Link><p className="mt-6 max-w-sm text-sm leading-7 text-white/65">Connecting India’s agricultural products with global markets through quality sourcing, dependable supply and trusted trade partnerships.</p><Link href="/request-quote" className="mt-7 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-[var(--gold)]">Start a partnership <ArrowUpRight size={15} /></Link></div>
      <div><p className="eyebrow !text-[var(--gold)]">Explore</p><div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3">{navigation.map((item) => <Link key={item.href} href={item.href} className="text-xs text-white/70 transition hover:text-white">{item.label}</Link>)}</div></div>
      <div><p className="eyebrow !text-[var(--gold)]">Get in touch</p><div className="mt-5 flex flex-col gap-4 text-xs leading-6 text-white/70"><a className="flex gap-3 hover:text-white" href={company.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin className="mt-1 shrink-0 text-[var(--gold)]" size={15} />{company.address}</a><a className="flex gap-3 hover:text-white" href={company.phoneHref}><Phone className="mt-1 shrink-0 text-[var(--gold)]" size={15} />{company.phone}</a><a className="flex gap-3 hover:text-white" href={company.emailHref}><Mail className="mt-1 shrink-0 text-[var(--gold)]" size={15} />{company.email}</a></div></div>
    </div>
    <div className="border-t border-white/15"><div className="container-wide flex flex-col justify-between gap-2 py-5 text-[10px] tracking-wide text-white/50 max-sm:pr-20 sm:flex-row"><span>© {new Date().getFullYear()} {company.name}</span><span>{company.region}</span></div></div>
  </footer>
}
