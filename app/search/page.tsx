import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MediaCard } from "@/components/media-card"
import { Search } from "lucide-react"

const allMedia = [
  {
    id: 1,
    title: "Neon Nights",
    year: "2024",
    rating: 8.7,
    image: "cyberpunk city neon lights cinematic",
    premium: true,
  },
  {
    id: 2,
    title: "The Last Frontier",
    year: "2024",
    rating: 9.1,
    image: "space exploration dramatic landscape",
    premium: true,
  },
  { id: 3, title: "Echoes of Tomorrow", year: "2023", rating: 8.4, image: "futuristic architecture glass buildings" },
  { id: 4, title: "Digital Dreams", year: "2024", rating: 8.9, image: "virtual reality abstract digital art" },
  { id: 5, title: "Dark Horizons", year: "2024", rating: 9.2, image: "sci-fi series space station", premium: true },
  { id: 6, title: "The Network", year: "2024", rating: 8.9, image: "tech thriller hacking cybersecurity" },
]

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams
  const query = q?.toLowerCase() || ""

  const results = query ? allMedia.filter((m) => m.title.toLowerCase().includes(query)) : allMedia

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-28 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <Search className="w-8 h-8 text-primary" />
              <h1 className="text-4xl lg:text-5xl font-black tracking-tight">Search Results</h1>
            </div>
            {query && (
              <p className="text-muted-foreground font-medium">
                {results.length} results for "<span className="text-primary">{q}</span>"
              </p>
            )}
          </div>

          {results.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
              {results.map((item) => (
                <MediaCard key={item.id} {...item} />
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
      </main>
      <Footer />
    </div>
  )
}
