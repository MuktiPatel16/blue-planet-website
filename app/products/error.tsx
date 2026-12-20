'use client'

import Link from 'next/link'

export default function ProductsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main>
      <div className="h-[72px] bg-[var(--forest)] sm:h-[88px]" aria-hidden="true" />
      <section className="section-pad container-wide flex min-h-[50vh] flex-col items-start justify-center gap-5">
        <p className="eyebrow">Catalogue error</p>
        <h1 className="font-display text-4xl text-[var(--forest)] md:text-5xl">
          Unable to load products right now.
        </h1>
        <p className="max-w-lg text-sm leading-7 text-[var(--muted)]">
          Please try again in a moment, or contact our team directly for product details.
        </p>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={reset} className="button-primary">
            Try again
          </button>
          <Link href="/contact" className="button-outline border-[var(--forest)] text-[var(--forest)]">
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  )
}
