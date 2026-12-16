'use client'

import { FormEvent, useState } from 'react'
import { Check, ArrowUpRight } from 'lucide-react'

type ProductOption = { slug: string; title: string }

export function EnquiryForm({ mode = 'contact', products = [], initialProduct = '' }: { mode?: 'contact' | 'quote'; products?: ProductOption[]; initialProduct?: string }) {
  const [submitted, setSubmitted] = useState(false)
  const quote = mode === 'quote'
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setSubmitted(true)
  }
  if (submitted) return <div className="border border-[var(--line)] bg-[var(--ivory)] p-7 md:p-10" role="status"><span className="flex size-11 items-center justify-center rounded-full bg-[var(--forest)] text-[var(--ivory)]"><Check size={20}/></span><h2 className="mt-6 font-display text-3xl text-[var(--forest)]">Your enquiry is ready.</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)]">This website preview does not send messages. Please email the details to <a className="font-semibold text-[var(--forest)] underline underline-offset-4" href="mailto:info@blueplanetintl.com">info@blueplanetintl.com</a> to reach the team.</p><button className="mt-6 text-xs font-bold uppercase tracking-[.13em] text-[var(--forest)] underline underline-offset-4" type="button" onClick={() => setSubmitted(false)}>Edit enquiry</button></div>
  return <form onSubmit={handleSubmit} className="grid gap-5" noValidate>
    <div className="grid gap-5 sm:grid-cols-2"><label className="form-field">Full name<input name="name" autoComplete="name" required minLength={2} placeholder="Your name"/></label>{quote && <label className="form-field">Company name<input name="company" autoComplete="organization" required minLength={2} placeholder="Company"/></label>}<label className="form-field">Email address<input type="email" name="email" autoComplete="email" required placeholder="you@company.com"/></label><label className="form-field">Phone number<input type="tel" name="phone" autoComplete="tel" required={quote} placeholder="Include country code"/></label>{quote && <label className="form-field">Country<input name="country" autoComplete="country-name" required placeholder="Destination country"/></label>}{quote && <label className="form-field">Product<select name="product" required defaultValue={initialProduct}><option value="" disabled>Select a product</option>{products.map((product) => <option key={product.slug} value={product.title}>{product.title}</option>)}</select></label>}{quote && <label className="form-field">Required quantity<input name="quantity" required placeholder="e.g. 1 container / 20 tonnes"/></label>}{quote && <label className="form-field">Packaging requirements<input name="packaging" placeholder="Share preferred packaging"/></label>}</div>
    {!quote && <label className="form-field">Company name <span className="font-normal text-[var(--muted)]">(optional)</span><input name="company" autoComplete="organization" placeholder="Company"/></label>}
    <label className="form-field">{quote ? 'Additional message' : 'How can we help?'}<textarea name="message" required rows={5} placeholder={quote ? 'Destination, timeline or any product details' : 'Tell us what you are looking for'} minLength={8}/></label>
    <p className="text-xs leading-relaxed text-[var(--muted)]">Submitting this demo form does not transmit or store your details. You will see instructions for contacting the team directly.</p>
    <button className="button-primary w-fit" type="submit">{quote ? 'Prepare quote enquiry' : 'Prepare message'} <ArrowUpRight size={16}/></button>
  </form>
}
