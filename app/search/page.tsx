import { AppLayout } from "@/components/app-layout"
import { MainHeader } from "@/components/main-header"
import { ContentCard } from "@/components/content-card"
import { Search } from "lucide-react"

const allMedia = [
  {
    id: 1,
    title: "Neon Nights",
    description: "A cyberpunk thriller in a dystopian megacity.",
    image: "/neon-cyberpunk-city-movie.jpg",
    followers: 258598,
    badge: "PREMIUM",
  },
  {
    id: 2,
    title: "The Last Frontier",
    description: "Epic space exploration adventure.",
    image: "/space-exploration-movie.jpg",
    followers: 325789,
  },
  {
    id: 3,
    title: "Echoes of Tomorrow",
    description: "A time-bending sci-fi drama.",
    image: "/futuristic-architecture-movie.jpg",
    followers: 198472,
  },
  {
    id: 4,
    title: "Digital Dreams",
    description: "Virtual reality thriller that blurs reality.",
    image: "/virtual-reality-neon-movie.jpg",
    followers: 412567,
  },
  {
    id: 5,
    title: "Dark Horizons",
    description: "Sci-fi epic set on a space station.",
    image: "/sci-fi-space-station-series.jpg",
    followers: 458598,
  },
  {
    id: 6,
    title: "The Network",
    description: "Tech thriller about elite hackers.",
    image: "/hacking-cybersecurity-thriller.jpg",
    followers: 325789,
  },
]

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  const query = q?.toLowerCase() || ""
  const results = query ? allMedia.filter((m) => m.title.toLowerCase().includes(query)) : allMedia

  return (
    <AppLayout>
      <MainHeader />
      <div className="py-6 px-6">
        <div className="flex items-center gap-3 mb-2">
          <Search className="w-8 h-8 text-[#00c1f4]" />
          <h1 className="text-4xl font-bold">Search Results</h1>
        </div>
        {query && (
          <p className="text-muted-foreground">
            {results.length} results for "<span className="text-[#00c1f4]">{q}</span>"
          </p>
        )}
      </div>
      <div className="px-6 pb-8">
        {results.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {results.map((item) => (
              <ContentCard key={item.id} {...item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Search className="w-16 h-16 mx-auto mb-4 text-muted-foreground/30" />
            <h3 className="text-xl font-bold mb-2">No results found</h3>
            <p className="text-muted-foreground">Try searching for something else</p>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
