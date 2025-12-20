import { AppLayout } from "@/components/app-layout"
import { MainHeader } from "@/components/main-header"
import { ContentRow } from "@/components/content-row"

const trendingContent = [
  {
    id: 1,
    title: "Sci-Fi Blockbusters",
    description: "Epic space adventures and futuristic thrillers. All the latest sci-fi hits in one place.",
    image: "/sci-fi-space-movie-poster-neon.jpg",
    followers: 258598,
    badge: "CINEVO",
  },
  {
    id: 2,
    title: "Hot New Releases",
    description: "Fresh from theaters. The newest blockbusters now streaming exclusively.",
    image: "/movie-theater-popcorn-cinema.jpg",
    followers: 325789,
  },
  {
    id: 3,
    title: "Your Discover Weekly",
    description: "Personalized picks based on your viewing history. Updated every week.",
    image: "/colorful-abstract-gradient-purple-blue.jpg",
    followers: 457935,
    badge: "FOR YOU",
  },
  {
    id: 4,
    title: "Your Release Radar",
    description: "New releases from directors and actors you follow. Never miss a premiere.",
    image: "/red-carpet-premiere-spotlight.jpg",
    followers: 198472,
    badge: "NEW",
  },
  {
    id: 5,
    title: "Indie Gems",
    description: "Award-winning independent films and hidden treasures from around the world.",
    image: "/indie-film-artistic-cinema-moody.jpg",
    followers: 258598,
  },
]

const calmingContent = [
  {
    id: 6,
    title: "Peaceful Documentaries",
    description: "Relaxing nature docs and calming visual journeys.",
    image: "/peaceful-nature-documentary-mountains.jpg",
  },
  {
    id: 7,
    title: "Feel-Good Classics",
    description: "Heartwarming stories that never get old.",
    image: "/classic-feel-good-movie-vintage.jpg",
  },
  {
    id: 8,
    title: "Ambient Cinema",
    description: "Visual experiences for relaxation and focus.",
    image: "/ambient-calm-blue-ocean-waves.jpg",
  },
  {
    id: 9,
    title: "Lo-fi Vibes",
    description: "Chill movies with laid-back atmospheres.",
    image: "/lofi-aesthetic-anime-city-night.jpg",
  },
  {
    id: 10,
    title: "It's A Hit!",
    description: "Critically acclaimed crowd pleasers.",
    image: "/cinema-award-oscar-statue-gold.jpg",
  },
]

const actionContent = [
  {
    id: 11,
    title: "Adrenaline Rush",
    description: "Non-stop action and explosive entertainment.",
    image: "/action-movie-explosion-fire.jpg",
    followers: 412567,
  },
  {
    id: 12,
    title: "Martial Arts Masters",
    description: "The best in hand-to-hand combat cinema.",
    image: "/martial-arts-kung-fu-movie.jpg",
    followers: 189234,
  },
  {
    id: 13,
    title: "Superhero Central",
    description: "Caped crusaders and super-powered adventures.",
    image: "/superhero-comic-movie-dark.jpg",
    followers: 567890,
    badge: "POPULAR",
  },
  {
    id: 14,
    title: "Spy Thrillers",
    description: "Espionage, intrigue, and international mystery.",
    image: "/cinematic-sci-fi-futuristic-city-4k-dark-blue-neon.jpg",
    followers: 234567,
  },
  {
    id: 15,
    title: "War Epics",
    description: "Historic battles and military drama.",
    image: "/cinematic-sci-fi-movie-scene-futuristic-city.jpg",
    followers: 178456,
  },
]

export default function Home() {
  return (
    <AppLayout>
      <MainHeader />

      <div className="py-6 px-6">
        <h1 className="text-4xl font-bold mb-2">Home</h1>
        <p className="text-muted-foreground">Not just another manic Monday.</p>
      </div>

      <ContentRow title="Trending Now" subtitle="What everyone's watching this week" items={trendingContent} />

      <ContentRow title="Calming Cinema" subtitle="Relax and unwind" items={calmingContent} />

      <ContentRow title="Action Packed" subtitle="Heart-pounding entertainment" items={actionContent} />
    </AppLayout>
  )
}
