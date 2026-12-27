import Hero from '../sections/Hero'
import ExperienceSelector from '../sections/ExperienceSelector'
import StripStory from '../sections/StripStory'
import StudioPreview from '../sections/StudioPreview'
import EventShowcase from '../sections/EventShowcase'
import HowItWorks from '../sections/HowItWorks'
import FeaturedGallery from '../sections/FeaturedGallery'
import PackagePreview from '../sections/PackagePreview'
import BrandStory from '../sections/BrandStory'
import FinalCTA from '../sections/FinalCTA'
import Features from '../sections/Features'

export default function Home() {
  return (
    <>
      <Hero />
      <div className="scallop" />
      <ExperienceSelector />
      <Features />
      <StripStory />
      <StudioPreview />
      <EventShowcase />
      <HowItWorks />
      <FeaturedGallery />
      <PackagePreview />
      <BrandStory />
      <FinalCTA />
    </>
  )
}
