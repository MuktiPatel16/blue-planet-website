import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { EnquiryForm } from '@/components/enquiry-form'
import { PageIntro } from '@/components/page-intro'
import { company } from '@/lib/company'
import { getPublishedProducts } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact Blue Planet International for agricultural product and export enquiries.',
  alternates: { canonical: '/contact' },
}
export default async function ContactPage() {
  const products = (await getPublishedProducts()).map((item) => ({ slug: item.slug, title: item.data.title }))
  const contactItems = [
    { icon: MapPin, label: 'Visit us', value: company.address, href: company.mapsUrl, external: true },
    { icon: Phone, label: 'Call us', value: company.phone, href: company.phoneHref, external: false },
    { icon: Mail, label: 'Email us', value: company.email, href: company.emailHref, external: false },
  ]
  return <main><PageIntro eyebrow="Contact" title="Let’s talk trade." description="For product details, availability or export enquiries, reach the Blue Planet International team." image="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=2000&q=85"/>
    <section className="section-pad grid gap-12 py-14 lg:grid-cols-[.75fr_1.25fr] lg:gap-20"><div><p className="eyebrow">Get in touch</p><h2 className="font-display text-4xl text-[var(--forest)]">We&apos;re ready to hear from you.</h2><div className="mt-8 flex flex-col gap-6">{contactItems.map(({ icon: Icon, label, value, href, external }) => <a key={label} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="flex items-start gap-4 border-t border-[var(--line)] pt-5"><Icon size={18} className="mt-0.5 shrink-0 text-[var(--forest)]"/><span><span className="block text-[10px] font-bold uppercase tracking-[.14em] text-[var(--muted)]">{label}</span><span className="mt-1 block max-w-sm text-sm leading-relaxed text-[var(--forest)]">{value}</span></span></a>)}</div><a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 border-b border-[var(--forest)] pb-1 text-xs font-bold uppercase tracking-[.12em] text-[var(--forest)]">Message on WhatsApp ↗</a></div><div className="bg-[var(--sand)] p-6 md:p-9"><p className="eyebrow">Send an enquiry</p><h2 className="mb-7 font-display text-3xl text-[var(--forest)]">How can we help?</h2><EnquiryForm products={products}/></div></section>
  </main>
}
