import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { FeaturedContent } from "@/components/featured-content"
import { TrendingNow } from "@/components/trending-now"
import { CategoriesGrid } from "@/components/categories-grid"
import { SmartFeatures } from "@/components/smart-features"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pb-20">
        <HeroSection />
        <FeaturedContent />
        <TrendingNow />
        <CategoriesGrid />
        <SmartFeatures />
      </main>
      <Footer />
    </div>
  )
}
