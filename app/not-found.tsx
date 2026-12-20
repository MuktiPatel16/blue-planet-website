import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="bg-[var(--ivory)]">
      <div className="h-[72px] bg-[var(--forest)] sm:h-[88px]" aria-hidden="true" />
      <section className="section-pad container-wide flex min-h-[55vh] flex-col items-start justify-center">
        <p className="eyebrow">404</p>
        <h1 className="font-display mt-4 text-balance text-5xl leading-tight text-[var(--forest)] md:text-6xl">
          Page not found.
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)]">
          The page you requested could not be found. Use the links below to return to the site.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="button-primary">
            <ArrowLeft size={15} /> Back to Home
          </Link>
          <Link href="/products" className="button-outline border-[var(--forest)] text-[var(--forest)]">
            Explore Products <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  )
}
