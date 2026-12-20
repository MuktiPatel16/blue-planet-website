
import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Leaf,
  ShieldCheck,
  Ship,
  ClipboardCheck,
  PackageCheck,
  FileCheck2,
  SearchCheck,
  BadgeCheck,
} from 'lucide-react'
import { getPublishedProducts } from '@/lib/products'
import { ProductCard } from '@/components/product-card'
import { WorldMap } from '@/components/world-map'

// 1. HERO SECTION

export function HomeHero() {
  return (
    <section className="hero-cover relative flex min-h-[760px] h-[100svh] max-h-[1020px] items-end bg-[url('/images/harvest-hero.png')] text-white">
      <div className="hero-scrim absolute inset-0" />

      <div className="container-wide relative z-10 grid min-h-[730px] grid-cols-1 items-end gap-10 pb-16 pt-36 md:min-h-[850px] md:grid-cols-[1.3fr_.7fr] md:pb-24">
        <div className="max-w-[850px]">
          <p className="eyebrow !text-[var(--gold)]">
            Agricultural Commodities · Fresh Produce · India
          </p>

          <h1 className="font-display mt-7 text-balance text-5xl leading-[1.02] sm:text-6xl md:text-7xl lg:text-[92px]">
            Connecting Harvests to the World.
          </h1>

          <p className="mt-7 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
            Blue Planet International Pvt. Ltd. connects agricultural
            supply with domestic and international demand through
            organised sourcing, quality coordination and reliable
            supply solutions.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Link className="button-primary" href="/products">
              Explore Products <ArrowUpRight size={15} />
            </Link>

            <Link className="button-outline" href="/request-quote">
              Partner With Us <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="hidden justify-self-end border-l border-white/40 pb-2 pl-7 text-xs uppercase leading-6 tracking-[.17em] text-white/75 md:block">
          Connecting
          <br />
          Harvests
          <br />
          to the World
          <ArrowDown className="mt-4 text-[var(--gold)]" size={18} />
        </div>
      </div>

      <span className="absolute bottom-0 left-0 h-1 w-full bg-[var(--gold)]" />
    </section>
  )
}

// 2. COMPANY INTRODUCTION

export function CompanyIntro() {
  return (
    <section className="section-pad">
      <div className="container-wide grid items-center gap-12 md:grid-cols-[.85fr_1.15fr] md:gap-20">
        <div className="relative min-h-[420px] overflow-hidden bg-[#d9d9c9]">
          <img
            src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1100&q=85"
            alt="Agricultural grains"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute bottom-0 left-0 bg-[var(--forest)] px-7 py-5 text-white">
            <span className="font-display text-2xl">India</span>
            <span className="ml-3 text-[9px] uppercase tracking-[.19em] text-white/70">
              Our sourcing base
            </span>
          </div>
        </div>

        <div>
          <p className="eyebrow">Who We Are</p>

          <h2 className="font-display mt-5 max-w-2xl text-balance text-4xl leading-tight text-[var(--forest)] md:text-5xl">
            Connecting Agricultural Supply with Domestic and Global Demand.
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-[var(--muted)]">
            Blue Planet International Pvt. Ltd. is an India-based
            agricultural commodities and fresh produce company engaged
            in sourcing and supplying products across domestic and
            international markets.
          </p>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
            With a strong sourcing network and coordinated supply
            capabilities, we connect farmers, suppliers and buyers
            through reliable procurement, packaging and distribution
            solutions.
          </p>

          <Link href="/about" className="text-link mt-8">
            Discover our company <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

// 3. VERIFIED BUSINESS METRICS

export function VerifiedNotes() {
  const metrics = [
    {
      value: '80+',
      label: 'International Clients',
      description: 'Established international buyer relationships.',
    },
    {
      value: '2',
      label: 'Business Partners',
      description: 'A foundation for coordinated business operations.',
    },
    {
      value: 'Bulk',
      label: 'Supply Capabilities',
      description: 'Supply arrangements for large-volume requirements.',
    },
  ]

  return (
    <section className="border-y border-[var(--line)] bg-[#eeece2] py-14">
      <div className="container-wide grid gap-8 sm:grid-cols-3">
        {metrics.map((metric) => (
          <div key={metric.label} className="border-l-2 border-[var(--gold)] pl-6">
            <p className="font-display text-4xl text-[var(--forest)] md:text-5xl">
              {metric.value}
            </p>

            <h3 className="mt-2 text-sm font-semibold text-[var(--forest)]">
              {metric.label}
            </h3>

            <p className="mt-2 text-xs leading-6 text-[var(--muted)]">
              {metric.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

// 4. PRODUCT SHOWCASE

export async function ProductShowcase() {
  const products = (await getPublishedProducts()).slice(0, 6)

  return (
    <section className="section-pad bg-white">
      <div className="container-wide">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Our Portfolio</p>

            <h2 className="font-display mt-4 text-4xl text-[var(--forest)] md:text-5xl">
              Agricultural Products for Every Market.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
              From rice and essential food grains to fresh fruits and
              vegetables, our portfolio serves the varied sourcing
              requirements of domestic and international buyers.
            </p>
          </div>

          <Link href="/products" className="text-link">
            View all products <span>→</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

// 5. WHY BLUE PLANET

export function WhyBluePlanet() {
  const features = [
    {
      icon: Leaf,
      title: 'Diverse Agricultural Sourcing',
      copy: 'A coordinated network of farmers, suppliers and trading partners supporting a diverse agricultural product portfolio.',
    },
    {
      icon: Globe2,
      title: 'Domestic & Global Reach',
      copy: 'Connecting agricultural supply with buyers and business partners across India and established international markets.',
    },
    {
      icon: PackageCheck,
      title: 'Flexible Packaging',
      copy: 'Packaging options and supply arrangements coordinated around product specifications and buyer requirements.',
    },
    {
      icon: Ship,
      title: 'Trade Coordination',
      copy: 'Coordinating relevant product documentation, packaging requirements and shipment arrangements.',
    },
  ]

  return (
    <section className="section-pad bg-[var(--forest)] text-white">
      <div className="container-wide">
        <div className="max-w-2xl">
          <p className="eyebrow !text-[var(--gold)]">
            The Blue Planet Advantage
          </p>

          <h2 className="font-display mt-5 text-balance text-4xl leading-tight md:text-5xl">
            Building Confidence Across Every Stage of Trade.
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
            Strong agricultural trade begins with reliable sourcing
            and continues through buyer-focused quality checks,
            packaging coordination and dependable supply arrangements.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, copy }) => (
            <article
              key={title}
              className="border-t border-white/25 pt-6"
            >
              <Icon className="text-[var(--gold)]" size={22} />

              <h3 className="font-display mt-5 text-2xl">{title}</h3>

              <p className="mt-3 text-sm leading-7 text-white/70">
                {copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

// 6. PROCESS STRIP

export function ProcessStrip() {
  const steps = [
    'Agricultural Sourcing',
    'Quality Coordination',
    'Processing & Preparation',
    'Packaging',
    'Documentation & Compliance',
    'Dispatch & Distribution',
  ]

  return (
    <section className="bg-[#eeece2] py-16">
      <div className="container-wide">
        <p className="eyebrow">How We Work</p>

        <h2 className="font-display mt-3 text-3xl text-[var(--forest)] md:text-4xl">
          From Source to Supply.
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">
          A coordinated approach to sourcing, checking, preparing,
          packaging and supplying agricultural products for domestic
          and international markets.
        </p>

        <div className="mt-9 grid grid-cols-2 gap-y-6 md:grid-cols-3 lg:grid-cols-6">
          {steps.map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <span className="font-display text-xl text-[var(--gold)]">
                {String(i + 1).padStart(2, '0')}
              </span>

              <span className="text-xs font-semibold tracking-wide">
                {step}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// 7. QUALITY ASSURANCE

export function QualityAssurance() {
  const checks = [
    {
      icon: ClipboardCheck,
      number: '01',
      title: 'Buyer-Specific Specifications',
      copy: 'Product specifications are checked against individual buyer requirements.',
    },
    {
      icon: SearchCheck,
      number: '02',
      title: 'Physical Product Inspection',
      copy: 'Physical product inspection is conducted as part of the quality-checking process.',
    },
    {
      icon: PackageCheck,
      number: '03',
      title: 'Packaging & Labelling',
      copy: 'Packaging and labelling are checked to align with product and buyer requirements.',
    },
    {
      icon: FileCheck2,
      number: '04',
      title: 'Documentation Coordination',
      copy: 'Relevant product and trade documentation is coordinated for supply and export requirements.',
    },
    {
      icon: BadgeCheck,
      number: '05',
      title: 'Applicable Certifications',
      copy: 'Applicable certifications are available in accordance with relevant product and trade requirements.',
    },
  ]

  return (
    <section className="section-pad bg-white">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Quality Assurance</p>

            <h2 className="font-display mt-4 text-4xl leading-tight text-[var(--forest)] md:text-5xl">
              Quality at Every Stage of Supply.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[var(--muted)]">
              We coordinate essential quality checks throughout the
              sourcing and supply process to help ensure products meet
              buyer requirements and applicable trade expectations.
            </p>

            <Link href="/about" className="text-link mt-7">
              Learn about our approach <span>→</span>
            </Link>
          </div>

          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {checks.map(({ icon: Icon, number, title, copy }) => (
              <article
                key={number}
                className="grid gap-4 py-6 sm:grid-cols-[auto_1fr] sm:gap-6"
              >
                <div className="flex items-center gap-4">
                  <span className="font-display text-xl text-[var(--gold)]">
                    {number}
                  </span>

                  <Icon size={21} className="text-[var(--forest)]" />
                </div>

                <div>
                  <h3 className="font-display text-xl text-[var(--forest)]">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    {copy}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// 8. PACKAGING SOLUTIONS

export function PackagingSolutions() {
  const formats = [
    '5 kg',
    '10 kg',
    '25 kg',
    '50 kg',
    '1-tonne jumbo bags',
  ]

  return (
    <section className="section-pad bg-[#eeece2]">
      <div className="container-wide grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="eyebrow">Packaging Solutions</p>

          <h2 className="font-display mt-4 text-4xl leading-tight text-[var(--forest)] md:text-5xl">
            Packaging That Fits Your Requirements.
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)]">
            We coordinate packaging options to suit different products,
            order sizes and buyer requirements. From retail-oriented
            packs to bulk supply formats, customised options can also
            be discussed.
          </p>

          <Link href="/request-quote" className="text-link mt-7">
            Discuss your packaging needs <span>→</span>
          </Link>
        </div>

        <div className="border border-[var(--line)] bg-white p-7 md:p-10">
          <p className="eyebrow">Available Formats</p>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {formats.map((format) => (
              <div
                key={format}
                className="flex min-h-[86px] items-center border border-[var(--line)] px-5 py-4"
              >
                <span className="font-display text-xl text-[var(--forest)]">
                  {format}
                </span>
              </div>
            ))}

            <div className="flex min-h-[86px] items-center border border-[var(--gold)] bg-[var(--forest)] px-5 py-4">
              <span className="font-display text-xl text-white">
                Customised
              </span>
            </div>
          </div>

          <p className="mt-5 text-xs leading-6 text-[var(--muted)]">
            Final packaging formats are subject to product type and
            mutually agreed requirements.
          </p>
        </div>
      </div>
    </section>
  )
}

// 9. DOMESTIC & INTERNATIONAL PRESENCE

export function GlobalPreview() {
  const markets = [
    {
      region: 'Africa',
      countries: ['Kenya', 'Benin', 'Togo', "Côte d'Ivoire"],
    },
    {
      region: 'Middle East',
      countries: ['United Arab Emirates'],
    },
    {
      region: 'South Asia',
      countries: ['Sri Lanka'],
    },
  ]

  return (
    <section className="section-pad overflow-hidden">
      <div className="container-wide">
        <div className="max-w-3xl">
          <p className="eyebrow">Our Market Reach</p>

          <h2 className="font-display mt-4 text-4xl leading-tight text-[var(--forest)] md:text-5xl">
            One Network. Two Markets.
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)]">
            Connecting agricultural supply with buyers across India
            and established international markets through coordinated
            sourcing and supply solutions.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div className="space-y-8">
            <article className="border-l-2 border-[var(--gold)] pl-6">
              <p className="eyebrow">01 · Domestic Supply</p>

              <h3 className="font-display mt-3 text-3xl text-[var(--forest)]">
                Across India
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Serving domestic sourcing and supply requirements
                through connections with farmers, suppliers,
                distributors, traders and business buyers.
              </p>
            </article>

            <article className="border-l-2 border-[var(--gold)] pl-6">
              <p className="eyebrow">02 · International Trade</p>

              <h3 className="font-display mt-3 text-3xl text-[var(--forest)]">
                Across Borders
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                Our established international trade connections
                extend across Africa, the Middle East and South Asia.
              </p>

              <div className="mt-5 space-y-4">
                {markets.map(({ region, countries }) => (
                  <div key={region}>
                    <h4 className="text-sm font-semibold text-[var(--forest)]">
                      {region}
                    </h4>

                    <div className="mt-2 flex flex-wrap gap-2">
                      {countries.map((country) => (
                        <span
                          key={country}
                          className="border border-[var(--line)] bg-white px-3 py-2 text-xs text-[var(--forest)]"
                        >
                          {country}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <Link href="/global-presence" className="text-link inline-flex">
              Explore our global reach <span>→</span>
            </Link>
          </div>

          <div className="flex min-h-[350px] items-center">
            <WorldMap compact />
          </div>
        </div>
      </div>
    </section>
  )
}

// 10. GALLERY PREVIEW

export function GalleryPreview() {
  const photos = [
    [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85',
      'Agricultural landscapes',
    ],
    [
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1000&q=85',
      'Grains and commodities',
    ],
    [
      'https://images.unsplash.com/photo-1518843875459-f738682238a6?auto=format&fit=crop&w=1000&q=85',
      'Fresh fruits and vegetables',
    ],
  ]

  return (
    <section className="section-pad bg-white">
      <div className="container-wide">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Gallery</p>

            <h2 className="font-display mt-3 text-4xl text-[var(--forest)]">
              A Closer Look at Agricultural Trade.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">
              Explore the agricultural products and sectors that form
              part of our sourcing and supply network.
            </p>
          </div>

          <Link
            href="/gallery"
            className="text-link hidden sm:inline-flex"
          >
            View gallery <span>→</span>
          </Link>
        </div>

        <div className="mt-9 grid h-[270px] gap-3 sm:h-[370px] sm:grid-cols-[1.35fr_1fr_1fr]">
          {photos.map(([src, alt], i) => (
            <div
              key={src}
              className={`photo-hover relative min-h-0 ${i === 2 ? 'hidden sm:block' : ''
                }`}
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />

              <span className="absolute bottom-4 left-4 text-[9px] font-bold uppercase tracking-[.17em] text-white drop-shadow">
                {alt}
              </span>
            </div>
          ))}
        </div>

        <Link href="/gallery" className="text-link mt-6 inline-flex sm:hidden">
          View gallery <span>→</span>
        </Link>
      </div>
    </section>
  )
}

// 11. PARTNERSHIP CTA

export function PartnershipCta() {
  return (
    <section className="bg-[var(--gold)] py-16 md:py-20">
      <div className="container-wide flex flex-col justify-between gap-7 md:flex-row md:items-center">
        <div>
          <p className="eyebrow !text-[var(--deep)]">
            For Buyers & Business Partners
          </p>

          <h2 className="font-display mt-3 text-4xl text-[var(--deep)] md:text-5xl">
            Your Agricultural Supply Partner.
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--deep)]/80">
            Whether you are sourcing for the Indian market or looking
            for agricultural products from India for international
            trade, share your requirements with Blue Planet
            International and let us explore the right supply solution.
          </p>
        </div>

        <Link
          href="/request-quote"
          className="button-primary border-[var(--deep)] bg-[var(--deep)] text-white hover:bg-transparent hover:text-[var(--deep)]"
        >
          Request a Quote <ArrowRight size={15} />
        </Link>
      </div>
    </section>
  )
}
