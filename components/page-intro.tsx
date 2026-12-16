export function PageIntro({ eyebrow, title, description, image }: { eyebrow: string; title: string; description: string; image: string }) {
  return <section className="relative isolate flex min-h-[440px] items-end overflow-hidden bg-[var(--forest)] text-[var(--ivory)] md:min-h-[520px]">
    <img src={image} alt="" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover"/>
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[var(--forest)]/90 via-[var(--forest)]/58 to-[var(--forest)]/10"/>
    <div className="section-pad w-full pb-14 pt-32 md:pb-20"><p className="eyebrow text-[var(--harvest)]">{eyebrow}</p><h1 className="max-w-4xl font-display text-balance text-5xl leading-[1.02] md:text-7xl">{title}</h1><p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--ivory)]/85 md:text-lg">{description}</p></div>
  </section>
}
