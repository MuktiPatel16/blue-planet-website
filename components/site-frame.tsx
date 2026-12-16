import type { ReactNode } from 'react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export function SiteFrame({ children }: { children: ReactNode }) {
  return <><SiteHeader />{children}<SiteFooter /></>
}

export function PageHero({ eyebrow, title, description, image = '/images/harvest-hero.png' }: { eyebrow: string; title: string; description: string; image?: string }) {
  return <section className="relative flex min-h-[54vh] items-end overflow-hidden bg-[var(--deep)] pb-14 pt-36 text-white md:min-h-[64vh] md:pb-20" style={{ backgroundImage: `linear-gradient(90deg, rgba(6,27,22,.83), rgba(6,27,22,.22)), url('${image}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
    <div className="container-wide relative z-10"><p className="eyebrow !text-[var(--gold)]">{eyebrow}</p><h1 className="font-display mt-5 max-w-4xl text-balance text-5xl leading-[1.04] md:text-7xl">{title}</h1><p className="mt-6 max-w-2xl text-sm leading-7 text-white/80 md:text-base">{description}</p></div>
  </section>
}
