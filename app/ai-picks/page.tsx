import { AppLayout } from "@/components/app-layout"
import { MainHeader } from "@/components/main-header"
import { ContentCard } from "@/components/content-card"
import { Sparkles, Brain, Zap, TrendingUp } from "lucide-react"

const aiPicks = [
  {
    id: 1,
    title: "Quantum Odyssey",
    description: "Mind-bending journey through quantum realms.",
    image: "/quantum-physics-space-movie.jpg",
    followers: 458598,
    badge: "FOR YOU",
  },
  {
    id: 2,
    title: "Neural Link",
    description: "AI technology meets human consciousness.",
    image: "/ai-brain-interface-movie.jpg",
    followers: 325789,
    badge: "PREMIUM",
  },
  {
    id: 3,
    title: "The Algorithm",
    description: "Tech thriller in the digital age.",
    image: "/digital-code-matrix-movie.jpg",
    followers: 298472,
  },
  {
    id: 4,
    title: "Synthetic Dreams",
    description: "Android story of love and identity.",
    image: "/android-humanoid-robot-movie.jpg",
    followers: 412567,
  },
  {
    id: 5,
    title: "Data Stream",
    description: "Cyberpunk data visualization adventure.",
    image: "/cyberpunk-data-neon-movie.jpg",
    followers: 189234,
  },
  {
    id: 6,
    title: "Machine Heart",
    description: "Robot love story in futuristic city.",
    image: "/robot-futuristic-city-movie.jpg",
    followers: 367890,
    badge: "NEW",
  },
]

export default function AIPicksPage() {
  return (
    <AppLayout>
      <MainHeader />
      <div className="py-6 px-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-xl bg-[#00c1f4]/10 border border-[#00c1f4]/30">
            <Sparkles className="w-6 h-6 text-[#00c1f4]" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">AI Picks</h1>
            <p className="text-muted-foreground">Personalized recommendations powered by AI</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8 mb-10">
          <div className="p-5 rounded-xl bg-card/50 border border-border/40">
            <Brain className="w-7 h-7 text-[#00c1f4] mb-3" />
            <h3 className="font-bold mb-1">Smart Analysis</h3>
            <p className="text-sm text-muted-foreground">Our AI learns your preferences from your watch history</p>
          </div>
          <div className="p-5 rounded-xl bg-card/50 border border-border/40">
            <Zap className="w-7 h-7 text-[#f26c3a] mb-3" />
            <h3 className="font-bold mb-1">Real-time Updates</h3>
            <p className="text-sm text-muted-foreground">Recommendations refresh as new content is added</p>
          </div>
          <div className="p-5 rounded-xl bg-card/50 border border-border/40">
            <TrendingUp className="w-7 h-7 text-[#13b97e] mb-3" />
            <h3 className="font-bold mb-1">Trending Match</h3>
            <p className="text-sm text-muted-foreground">Combines your taste with what's popular now</p>
          </div>
        </div>
      </div>

      <div className="px-6 pb-8">
        <h2 className="text-2xl font-bold mb-4">Recommended For You</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {aiPicks.map((item) => (
            <ContentCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
