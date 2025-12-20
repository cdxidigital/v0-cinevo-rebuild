import { AppLayout } from "@/components/app-layout"
import { MainHeader } from "@/components/main-header"
import { ContentCard } from "@/components/content-card"

const series = [
  {
    id: 1,
    title: "Dark Horizons",
    description: "Sci-fi epic set on a space station.",
    image: "/sci-fi-space-station-series.jpg",
    followers: 458598,
    badge: "PREMIUM",
  },
  {
    id: 2,
    title: "The Network",
    description: "Tech thriller about elite hackers.",
    image: "/hacking-cybersecurity-thriller.jpg",
    followers: 325789,
  },
  {
    id: 3,
    title: "Coastal Dreams",
    description: "Drama set in a beach town.",
    image: "/beach-drama-sunset.jpg",
    followers: 198472,
  },
  {
    id: 4,
    title: "Empire Rising",
    description: "Historical drama of power and betrayal.",
    image: "/medieval-castle-drama.jpg",
    followers: 512567,
    badge: "TRENDING",
  },
  {
    id: 5,
    title: "Mind Games",
    description: "Psychological thriller series.",
    image: "/psychological-thriller-dark.jpg",
    followers: 289234,
  },
  {
    id: 6,
    title: "Street Kings",
    description: "Urban crime drama.",
    image: "/urban-crime-night-city.jpg",
    followers: 334567,
  },
  {
    id: 7,
    title: "Northern Lights",
    description: "Nordic thriller in snowy mountains.",
    image: "/nordic-snow-mountains.jpg",
    followers: 467890,
    badge: "4K",
  },
  {
    id: 8,
    title: "The Agency",
    description: "Spy thriller with international intrigue.",
    image: "/spy-thriller-action.jpg",
    followers: 278456,
  },
]

export default function SeriesPage() {
  return (
    <AppLayout>
      <MainHeader />
      <div className="py-6 px-6">
        <h1 className="text-4xl font-bold mb-2">Series</h1>
        <p className="text-muted-foreground">Binge-worthy shows for every mood</p>
      </div>
      <div className="px-6 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {series.map((show) => (
            <ContentCard key={show.id} {...show} />
          ))}
        </div>
      </div>
    </AppLayout>
  )
}
