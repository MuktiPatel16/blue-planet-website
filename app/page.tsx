
import {
  CompanyIntro,
  GlobalPreview,
  HomeHero,
  PartnershipCta,
  ProcessStrip,
  ProductShowcase,
  VerifiedNotes,
  WhyBluePlanet,
  GalleryPreview,
} from '@/components/home-sections'

export default function HomePage() {
  return (
    <main>
      <HomeHero />
      <CompanyIntro />
      <VerifiedNotes />
      <ProductShowcase />
      <WhyBluePlanet />
      <GlobalPreview />
      <ProcessStrip />
      <GalleryPreview />
      <PartnershipCta />
    </main>
  )
}
