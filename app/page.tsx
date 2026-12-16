import { SiteFrame } from '@/components/site-frame'
import { CompanyIntro, GlobalPreview, HomeHero, PartnershipCta, ProcessStrip, ProductShowcase, VerifiedNotes, WhyBluePlanet, GalleryPreview } from '@/components/home-sections'

export default function HomePage() {
  return <SiteFrame><main><HomeHero/><CompanyIntro/><VerifiedNotes/><ProductShowcase/><WhyBluePlanet/><GlobalPreview/><ProcessStrip/><GalleryPreview/><PartnershipCta/></main></SiteFrame>
}
