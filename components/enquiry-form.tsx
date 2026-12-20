'use client'

import { FormEvent, useEffect, useId, useState } from 'react'
import { AlertCircle, ArrowUpRight, Check, Loader2 } from 'lucide-react'
import { company } from '@/lib/company'
import {
  collectFieldErrors,
  enquirySchema,
  type EnquiryFieldErrors,
  type EnquiryMode,
} from '@/lib/enquiry'

type ProductOption = { slug: string; title: string }

type EnquiryFormProps = {
  mode?: EnquiryMode
  products?: ProductOption[]
  initialProduct?: string
}

type SubmitResponse = {
  ok?: boolean
  referenceId?: string
  error?: string
  configured?: boolean
  fieldErrors?: EnquiryFieldErrors
}

export function EnquiryForm({
  mode = 'contact',
  products = [],
  initialProduct = '',
}: EnquiryFormProps) {
  const quote = mode === 'quote'
  const idPrefix = useId()
  const [formLoadedAt, setFormLoadedAt] = useState<number>(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<EnquiryFieldErrors>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submittedRef, setSubmittedRef] = useState<string | null>(null)
  const [productValue, setProductValue] = useState(initialProduct)

  useEffect(() => {
    setFormLoadedAt(Date.now())
  }, [])

  useEffect(() => {
    setProductValue(initialProduct)
  }, [initialProduct])

  function clearFieldError(field: keyof EnquiryFieldErrors) {
    setFieldErrors((prev) => {
      if (!(field in prev)) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    const payload = {
      mode,
      name: String(formData.get('name') ?? ''),
      company: String(formData.get('company') ?? ''),
      email: String(formData.get('email') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      country: String(formData.get('country') ?? ''),
      product: String(formData.get('product') ?? ''),
      quantity: String(formData.get('quantity') ?? ''),
      packaging: String(formData.get('packaging') ?? ''),
      message: String(formData.get('message') ?? ''),
      website: String(formData.get('website') ?? ''),
      formLoadedAt: formLoadedAt || undefined,
    }

    setSubmitError(null)

    const parsed = enquirySchema.safeParse(payload)
    if (!parsed.success) {
      const errors = collectFieldErrors(parsed.error)
      setFieldErrors(errors)
      const firstInvalidKey = Object.keys(errors)[0]
      if (firstInvalidKey) {
        const element = form.elements.namedItem(firstInvalidKey)
        if (element instanceof HTMLElement) element.focus()
      }
      return
    }

    setFieldErrors({})
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = (await response.json().catch(() => ({}))) as SubmitResponse

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors)
        setSubmitError(
          data.error ||
            `We could not send your enquiry right now. Please email ${company.email} directly.`,
        )
        return
      }

      setSubmittedRef(data.referenceId || 'SUBMITTED')
      form.reset()
      setProductValue('')
      setFormLoadedAt(Date.now())
    } catch {
      setSubmitError(
        `Network error while sending your enquiry. Please check your connection or email ${company.email} directly.`,
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  function errorProps(field: keyof EnquiryFieldErrors) {
    const error = fieldErrors[field]
    return {
      'aria-invalid': Boolean(error),
      'aria-describedby': error ? `${idPrefix}-${field}-error` : undefined,
    }
  }

  function renderError(field: keyof EnquiryFieldErrors) {
    const error = fieldErrors[field]
    if (!error) return null
    return (
      <span
        id={`${idPrefix}-${field}-error`}
        role="alert"
        className="text-xs font-normal text-red-700"
      >
        {error}
      </span>
    )
  }

  if (submittedRef) {
    return (
      <div className="border border-[var(--line)] bg-[var(--ivory)] p-7 md:p-10" role="status">
        <span className="flex size-11 items-center justify-center rounded-full bg-[var(--forest)] text-[var(--ivory)]">
          <Check size={20} />
        </span>
        <h2 className="mt-6 font-display text-3xl text-[var(--forest)]">
          Thank you. Your enquiry has been sent.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--muted)]">
          Reference ID:{' '}
          <strong className="font-semibold text-[var(--forest)]">{submittedRef}</strong>. Our
          team will respond via email. You can also reach us directly at{' '}
          <a
            className="font-semibold text-[var(--forest)] underline underline-offset-4"
            href={company.emailHref}
          >
            {company.email}
          </a>
          .
        </p>
        <button
          className="mt-6 text-xs font-bold uppercase tracking-[.13em] text-[var(--forest)] underline underline-offset-4"
          type="button"
          onClick={() => {
            setSubmittedRef(null)
            setSubmitError(null)
            setFieldErrors({})
            setFormLoadedAt(Date.now())
          }}
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-5" noValidate aria-busy={isSubmitting}>
      {/* Honeypot field for basic bot prevention */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] top-auto h-px w-px overflow-hidden opacity-0"
      >
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-700" />
          <div className="space-y-2">
            <p className="leading-relaxed">{submitError}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold">
              <a className="underline underline-offset-4" href={company.emailHref}>
                Email {company.email}
              </a>
              <a
                className="underline underline-offset-4"
                href={company.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {company.phone}
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="form-field">
          <span>Full name *</span>
          <input
            name="name"
            autoComplete="name"
            required
            minLength={2}
            placeholder="Your name"
            disabled={isSubmitting}
            onChange={() => clearFieldError('name')}
            {...errorProps('name')}
          />
          {renderError('name')}
        </label>

        <label className="form-field">
          <span>
            Company name {quote ? '*' : <span className="font-normal text-[var(--muted)]">(optional)</span>}
          </span>
          <input
            name="company"
            autoComplete="organization"
            required={quote}
            minLength={quote ? 2 : undefined}
            placeholder="Company"
            disabled={isSubmitting}
            onChange={() => clearFieldError('company')}
            {...errorProps('company')}
          />
          {renderError('company')}
        </label>

        <label className="form-field">
          <span>Business email *</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            required
            placeholder="you@company.com"
            disabled={isSubmitting}
            onChange={() => clearFieldError('email')}
            {...errorProps('email')}
          />
          {renderError('email')}
        </label>

        <label className="form-field">
          <span>
            Phone number {quote ? '*' : <span className="font-normal text-[var(--muted)]">(optional)</span>}
          </span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            required={quote}
            placeholder="Include country code"
            disabled={isSubmitting}
            onChange={() => clearFieldError('phone')}
            {...errorProps('phone')}
          />
          {renderError('phone')}
        </label>

        <label className="form-field">
          <span>
            Country {quote ? '*' : <span className="font-normal text-[var(--muted)]">(optional)</span>}
          </span>
          <input
            name="country"
            autoComplete="country-name"
            required={quote}
            placeholder="Destination country"
            disabled={isSubmitting}
            onChange={() => clearFieldError('country')}
            {...errorProps('country')}
          />
          {renderError('country')}
        </label>

        <label className="form-field">
          <span>
            Product of interest {quote ? '*' : <span className="font-normal text-[var(--muted)]">(optional)</span>}
          </span>
          {products.length > 0 ? (
            <select
              name="product"
              required={quote}
              value={productValue}
              disabled={isSubmitting}
              onChange={(event) => {
                setProductValue(event.target.value)
                clearFieldError('product')
              }}
              {...errorProps('product')}
            >
              <option value="" disabled={quote}>
                {quote ? 'Select a product' : 'Select a product (optional)'}
              </option>
              {products.map((product) => (
                <option key={product.slug} value={product.title}>
                  {product.title}
                </option>
              ))}
            </select>
          ) : (
            <input
              name="product"
              required={quote}
              value={productValue}
              placeholder="Product name"
              disabled={isSubmitting}
              onChange={(event) => {
                setProductValue(event.target.value)
                clearFieldError('product')
              }}
              {...errorProps('product')}
            />
          )}
          {renderError('product')}
        </label>

        <label className={`form-field ${!quote ? 'sm:col-span-2' : ''}`}>
          <span>
            Required quantity {quote ? '*' : <span className="font-normal text-[var(--muted)]">(optional)</span>}
          </span>
          <input
            name="quantity"
            required={quote}
            placeholder="e.g. 1 container / 20 tonnes"
            disabled={isSubmitting}
            onChange={() => clearFieldError('quantity')}
            {...errorProps('quantity')}
          />
          {renderError('quantity')}
        </label>

        {quote && (
          <label className="form-field">
            <span>Packaging requirements</span>
            <input
              name="packaging"
              placeholder="Share preferred packaging"
              disabled={isSubmitting}
              onChange={() => clearFieldError('packaging')}
              {...errorProps('packaging')}
            />
            {renderError('packaging')}
          </label>
        )}
      </div>

      <label className="form-field">
        <span>{quote ? 'Additional message *' : 'How can we help? *'}</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder={
            quote ? 'Destination, timeline or any product details' : 'Tell us what you are looking for'
          }
          minLength={8}
          disabled={isSubmitting}
          onChange={() => clearFieldError('message')}
          {...errorProps('message')}
        />
        {renderError('message')}
      </label>

      <button className="button-primary w-fit disabled:cursor-not-allowed disabled:opacity-65" type="submit" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending enquiry...
          </>
        ) : (
          <>
            {quote ? 'Submit quote request' : 'Send enquiry'}
            <ArrowUpRight size={16} />
          </>
        )}
      </button>
    </form>
  )
}
