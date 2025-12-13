import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MediaCard } from "@/components/media-card"

const movies = [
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
  { id: 5, title: "Crimson Sky", year: "2023", rating: 8.2, image: "dramatic sunset silhouette cinematic" },
  { id: 6, title: "Silent Echoes", year: "2024", rating: 8.6, image: "dark mystery thriller atmospheric" },
  { id: 7, title: "Velocity", year: "2024", rating: 9.3, image: "fast cars racing night city", premium: true },
  { id: 8, title: "Shadows & Light", year: "2024", rating: 8.8, image: "noir detective rainy street" },
  { id: 9, title: "Beyond the Void", year: "2023", rating: 8.5, image: "cosmic space nebula stars" },
  { id: 10, title: "Chrome Hearts", year: "2024", rating: 9.0, image: "romantic couple city lights", premium: true },
  { id: 11, title: "Electric Dreams", year: "2024", rating: 8.7, image: "neon synthwave retro aesthetic" },
  { id: 12, title: "Silent Protocol", year: "2024", rating: 9.2, image: "spy thriller urban action" },
]

export default function MoviesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 lg:pt-28 pb-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="mb-10">
            <h1 className="text-4xl lg:text-5xl font-black tracking-tight">Movies</h1>
            <p className="text-muted-foreground mt-2 font-medium">Discover our curated collection of films</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
            {movies.map((movie) => (
              <MediaCard key={movie.id} {...movie} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
