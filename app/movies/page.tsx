import { AppLayout } from "@/components/app-layout"
import { MainHeader } from "@/components/main-header"
import { ContentCard } from "@/components/content-card"

const movies = [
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
    badge: "4K",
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
    title: "Crimson Sky",
    description: "Dramatic survival story at world's end.",
    image: "/dramatic-sunset-cinematic.jpg",
    followers: 189234,
  },
  {
    id: 6,
    title: "Silent Echoes",
    description: "Dark mystery in an abandoned city.",
    image: "/dark-mystery-thriller.jpg",
    followers: 234567,
  },
  {
    id: 7,
    title: "Velocity",
    description: "High-octane racing through neon streets.",
    image: "/fast-cars-night-city.jpg",
    followers: 567890,
    badge: "TRENDING",
  },
  {
    id: 8,
    title: "Shadows & Light",
    description: "Classic noir detective story.",
    image: "/noir-detective-rainy.jpg",
    followers: 178456,
  },
  {
    id: 9,
    title: "Beyond the Void",
    description: "Journey to the edge of the universe.",
    image: "/cosmic-space-nebula.jpg",
    followers: 298765,
  },
  {
    id: 10,
    title: "Chrome Hearts",
    description: "Love story in a mechanical world.",
    image: "/romantic-city-lights.jpg",
    followers: 345678,
    badge: "NEW",
  },
]

export default function MoviesPage() {
  return (
    <AppLayout>
      <MainHeader />
      <div className="py-6 px-6">
        <h1 className="text-4xl font-bold mb-2">Movies</h1>
        <p className="text-muted-foreground">Discover our curated collection of films</p>
      </div>
      <div className="px-6 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {movies.map((movie) => (
            <ContentCard key={movie.id} {...movie} />
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
