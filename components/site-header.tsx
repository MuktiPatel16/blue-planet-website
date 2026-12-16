'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navigation } from '@/lib/company'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return <header className={`site-header ${scrolled || open ? 'is-scrolled' : ''}`}>
    <div className="container-wide header-inner">
      <Link href="/" className="flex items-center gap-3" aria-label="Blue Planet International home">
        <span className="brand-mark">B</span>
        <span className="flex flex-col leading-tight"><span className="font-display text-[17px] tracking-wide">BLUE PLANET</span><span className="mt-1 text-[8px] font-semibold tracking-[.25em]">INTERNATIONAL</span></span>
      </Link>
      <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
        {navigation.map((item) => <Link key={item.href} href={item.href} className="nav-link">{item.label}</Link>)}
      </nav>
      <Link href="/request-quote" className="button-primary hidden min-h-11 px-4 xl:inline-flex">Request a Quote <span aria-hidden="true">↗</span></Link>
      <button type="button" className="grid size-11 place-items-center xl:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <nav aria-label="Mobile navigation" className="border-t border-[var(--line)] bg-[var(--ivory)] px-5 py-4 text-[var(--charcoal)] xl:hidden">
      <div className="container-wide flex flex-col gap-1">{navigation.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="py-3 text-xs font-semibold uppercase tracking-[.12em]">{item.label}</Link>)}<Link href="/request-quote" onClick={() => setOpen(false)} className="button-primary mt-2">Request a Quote <span aria-hidden="true">↗</span></Link></div>
    </nav>}
  </header>
}
