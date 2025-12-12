"use client"

import { Flame, TrendingUp } from "lucide-react"
import { MediaCard } from "@/components/media-card"
import Link from "next/link"

const trendingItems = [
  { id: 1, title: "Velocity", year: "2024", rating: 9.3, image: "fast cars racing night city", premium: true },
  { id: 2, title: "Shadows & Light", year: "2024", rating: 8.8, image: "noir detective rainy street" },
  { id: 3, title: "Beyond the Void", year: "2023", rating: 8.5, image: "cosmic space nebula stars" },
  { id: 4, title: "Chrome Hearts", year: "2024", rating: 9.0, image: "romantic couple city lights", premium: true },
  { id: 5, title: "Electric Dreams", year: "2024", rating: 8.7, image: "neon synthwave retro aesthetic" },
  { id: 6, title: "Silent Protocol", year: "2024", rating: 9.2, image: "spy thriller urban action" },
]

export function TrendingNow() {
  return (
    <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
      <div className="flex items-center justify-between mb-10">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-lg bg-gradient-primary/20 border border-primary/40 neon-glow">
            <Flame className="w-6 h-6 text-primary" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-4xl lg:text-5xl font-black tracking-tight">Trending Now</h2>
              <TrendingUp className="w-7 h-7 text-accent-orange" />
            </div>
            <p className="text-muted-foreground mt-1 font-medium">The hottest content everyone's watching right now</p>
          </div>
        </div>
        <Link
          href="/trending"
          className="hidden lg:block text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
        {trendingItems.map((item, index) => (
          <div key={item.id} className="relative group">
            <div className="absolute -left-6 top-2 z-20 text-7xl lg:text-8xl font-black text-transparent bg-gradient-to-b from-primary/40 via-primary/20 to-transparent bg-clip-text select-none pointer-events-none">
              {index + 1}
            </div>
            <MediaCard {...item} />
          </div>
        ))}
      </div>
    </section>
  )
}
