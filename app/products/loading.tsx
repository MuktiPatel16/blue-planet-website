export default function ProductsLoading() {
  return (
    <main aria-busy="true" aria-label="Loading products">
      <div className="min-h-[440px] bg-[var(--forest)] md:min-h-[520px]" />
      <section className="section-pad pt-10">
        <div className="mb-10 h-12 w-full animate-pulse bg-[var(--sand)]" />
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="space-y-4">
              <div className="aspect-[4/3] animate-pulse bg-[var(--sand)]" />
              <div className="h-6 w-2/3 animate-pulse bg-[var(--sand)]" />
              <div className="h-4 w-1/3 animate-pulse bg-[var(--sand)]" />
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
