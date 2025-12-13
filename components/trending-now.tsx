"use client"

import { Flame, TrendingUp } from "lucide-react"
import { MediaCard } from "@/components/media-card"
import Link from "next/link"

const trendingItems = [
  { id: 1, title: "Velocity", year: "2024", rating: 9.3, image: "fast cars racing night neon", premium: true },
  { id: 2, title: "Shadows & Light", year: "2024", rating: 8.8, image: "noir detective rainy street" },
  { id: 3, title: "Beyond the Void", year: "2023", rating: 8.5, image: "cosmic space nebula purple" },
  { id: 4, title: "Chrome Hearts", year: "2024", rating: 9.0, image: "romantic couple city lights", premium: true },
  { id: 5, title: "Electric Dreams", year: "2024", rating: 8.7, image: "neon synthwave retro" },
  { id: 6, title: "Silent Protocol", year: "2024", rating: 9.2, image: "spy thriller action urban" },
]

export function TrendingNow() {
  return (
    <section className="container mx-auto px-4 lg:px-8 py-12 lg:py-20">
      <div className="flex items-center justify-between mb-8 lg:mb-10">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="p-2.5 sm:p-3 rounded-lg bg-[#00C1F4]/10 border border-[#00C1F4]/30 neon-glow">
            <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-[#00C1F4]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">Trending Now</h2>
              <TrendingUp className="w-5 h-5 sm:w-7 sm:h-7 text-amber-500" />
            </div>
            <p className="text-muted-foreground mt-1 font-medium text-sm sm:text-base">
              The hottest content everyone's watching
            </p>
          </div>
        </div>
        <Link
          href="/trending"
          className="hidden lg:block text-sm font-semibold text-[#00C1F4] hover:text-[#00C1F4]/80 transition-colors"
        >
          View All
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-5">
        {trendingItems.map((item, index) => (
          <div key={item.id} className="relative group">
            <div className="absolute -left-3 sm:-left-5 lg:-left-6 top-1 sm:top-2 z-20 text-5xl sm:text-6xl lg:text-7xl font-black text-transparent bg-gradient-to-b from-[#00C1F4]/50 via-[#00C1F4]/20 to-transparent bg-clip-text select-none pointer-events-none">
              {index + 1}
            </div>
            <MediaCard {...item} />
          </div>
        ))}
      </div>
    </section>
  )
}
