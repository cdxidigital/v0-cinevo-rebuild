import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MediaCard } from "@/components/media-card"
import { Sparkles, Brain, Zap, TrendingUp } from "lucide-react"

const aiPicks = [
  { id: 1, title: "Quantum Odyssey", year: "2024", rating: 9.5, image: "sci-fi quantum physics space", premium: true },
  { id: 2, title: "Neural Link", year: "2024", rating: 9.2, image: "ai technology brain interface", premium: true },
  { id: 3, title: "The Algorithm", year: "2023", rating: 8.9, image: "tech thriller digital code matrix" },
  {
    id: 4,
    title: "Synthetic Dreams",
    year: "2024",
    rating: 9.0,
    image: "android humanoid robot emotions",
    premium: true,
  },
  { id: 5, title: "Data Stream", year: "2024", rating: 8.7, image: "cyberpunk data visualization neon" },
  { id: 6, title: "Machine Heart", year: "2023", rating: 8.8, image: "robot love story futuristic city" },
]

export default function AIPicksPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-28 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-gradient-primary/20 border border-primary/40 neon-glow">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-black tracking-tight">AI Picks</h1>
                <p className="text-muted-foreground font-medium">Personalized recommendations powered by AI</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 mb-12">
              <div className="p-6 rounded-xl bg-card/50 border border-border/40 glass-effect">
                <Brain className="w-8 h-8 text-primary mb-3" />
                <h3 className="font-bold text-lg mb-2">Smart Analysis</h3>
                <p className="text-sm text-muted-foreground">Our AI learns your preferences from your watch history</p>
              </div>
              <div className="p-6 rounded-xl bg-card/50 border border-border/40 glass-effect">
                <Zap className="w-8 h-8 text-accent-orange mb-3" />
                <h3 className="font-bold text-lg mb-2">Real-time Updates</h3>
                <p className="text-sm text-muted-foreground">Recommendations refresh as new content is added</p>
              </div>
              <div className="p-6 rounded-xl bg-card/50 border border-border/40 glass-effect">
                <TrendingUp className="w-8 h-8 text-accent-green mb-3" />
                <h3 className="font-bold text-lg mb-2">Trending Match</h3>
                <p className="text-sm text-muted-foreground">Combines your taste with what's popular now</p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-6">Recommended For You</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
            {aiPicks.map((item) => (
              <MediaCard key={item.id} {...item} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
