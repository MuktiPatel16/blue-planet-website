import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { EnquiryForm } from '@/components/enquiry-form'
import { company } from '@/lib/company'
import { getPublishedProducts } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Request a Quote',
  description: 'Share product, quantity, destination and packaging needs with Blue Planet International.',
  alternates: { canonical: '/request-quote' },
}
export default async function RequestQuotePage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const [{ product: requestedProduct }, entries] = await Promise.all([searchParams, getPublishedProducts()])
  const products = entries.map((item) => ({ slug: item.slug, title: item.data.title }))
  const normalizedRequest = requestedProduct?.trim().toLowerCase() ?? ''
  const initialProduct = normalizedRequest
    ? (products.find((item) => item.title.toLowerCase() === normalizedRequest || item.slug.toLowerCase() === normalizedRequest)?.title ?? '')
    : ''
  return <main><PageIntro eyebrow="Request a quote" title="Tell us what you need." description="Share your product, quantity, destination and packaging requirements. We’ll use your brief to shape the conversation." image="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=2000&q=85"/><section className="section-pad grid gap-10 py-14 lg:grid-cols-[.65fr_1.35fr]"><div><p className="eyebrow">Buyer enquiry</p><h2 className="font-display text-4xl text-[var(--forest)]">A little detail goes a long way.</h2><p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">Add as much detail as you can about your order and destination market. Product specifications, availability and shipping terms can be discussed with the team.</p><a className="mt-6 inline-block text-sm font-semibold text-[var(--forest)] underline underline-offset-4" href={company.emailHref}>Prefer email? {company.email}</a></div><div className="bg-[var(--sand)] p-6 md:p-9"><EnquiryForm mode="quote" products={products} initialProduct={initialProduct}/></div></section></main>
}
