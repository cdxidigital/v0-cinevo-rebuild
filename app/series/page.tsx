import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MediaCard } from "@/components/media-card"

const series = [
  { id: 1, title: "Dark Horizons", year: "2024", rating: 9.2, image: "sci-fi series space station", premium: true },
  { id: 2, title: "The Network", year: "2024", rating: 8.9, image: "tech thriller hacking cybersecurity" },
  { id: 3, title: "Coastal Dreams", year: "2023", rating: 8.5, image: "beach drama sunset waves" },
  {
    id: 4,
    title: "Empire Rising",
    year: "2024",
    rating: 9.0,
    image: "historical drama medieval castle",
    premium: true,
  },
  { id: 5, title: "Mind Games", year: "2023", rating: 8.7, image: "psychological thriller mystery" },
  { id: 6, title: "Street Kings", year: "2024", rating: 8.8, image: "urban crime drama city night" },
  {
    id: 7,
    title: "Northern Lights",
    year: "2024",
    rating: 9.1,
    image: "nordic thriller snow mountains",
    premium: true,
  },
  { id: 8, title: "The Agency", year: "2024", rating: 8.6, image: "spy thriller espionage action" },
  { id: 9, title: "Family Ties", year: "2023", rating: 8.4, image: "family drama suburban home" },
  { id: 10, title: "Future State", year: "2024", rating: 8.9, image: "dystopian future cityscape", premium: true },
  { id: 11, title: "Deep Blue", year: "2024", rating: 8.5, image: "ocean adventure underwater" },
  { id: 12, title: "The Heist", year: "2024", rating: 9.3, image: "heist thriller bank vault" },
]

export default function SeriesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-28 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-10">
            <h1 className="text-4xl lg:text-5xl font-black tracking-tight">Series</h1>
            <p className="text-muted-foreground mt-2 font-medium">Binge-worthy shows for every mood</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
            {series.map((show) => (
              <MediaCard key={show.id} {...show} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
