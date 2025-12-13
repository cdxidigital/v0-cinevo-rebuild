"use client"

import { Film, Tv, Sparkles, Heart } from "lucide-react"
import Link from "next/link"

const categories = [
  {
    icon: Film,
    title: "Movies",
    count: "2,453",
    gradient: "from-[#00C1F4] to-[#1b97e6]",
    subtext: "Cinema perfected",
    href: "/movies",
  },
  {
    icon: Tv,
    title: "Series",
    count: "1,287",
    gradient: "from-amber-500 to-orange-600",
    subtext: "Binge-worthy stories",
    href: "/series",
  },
  {
    icon: Sparkles,
    title: "Originals",
    count: "342",
    gradient: "from-emerald-500 to-[#00C1F4]",
    subtext: "Exclusive content",
    href: "/originals",
  },
  {
    icon: Heart,
    title: "Favorites",
    count: "89",
    gradient: "from-rose-500 to-pink-600",
    subtext: "Your collection",
    href: "/dashboard",
  },
]

export function CategoriesGrid() {
  return (
    <section className="container mx-auto px-4 lg:px-8 py-12 lg:py-20">
      <div className="mb-8 lg:mb-12">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-balance tracking-tight mb-2">
          Browse by Category
        </h2>
        <p className="text-muted-foreground font-medium text-sm sm:text-base">
          Explore thousands of titles organized perfectly
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
        {categories.map((category) => {
          const Icon = category.icon
          return (
            <Link
              key={category.title}
              href={category.href}
              className="group relative overflow-hidden rounded-xl sm:rounded-2xl h-32 sm:h-40 lg:h-48 glossy-card hover:scale-[1.02] transition-all duration-300 border border-white/5 hover:border-white/10 block"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-20 group-hover:opacity-30 transition-all duration-300`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              <div className="relative h-full flex flex-col items-center justify-center gap-2 sm:gap-3 p-4 sm:p-6">
                <div className="p-2 sm:p-3 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
                  <Icon className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 text-foreground group-hover:text-[#00C1F4] transition-colors group-hover:scale-110 transform duration-300" />
                </div>
                <h3 className="text-lg sm:text-xl lg:text-2xl font-black">{category.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground font-semibold">{category.count} titles</p>
                <p className="text-xs font-bold text-[#00C1F4] opacity-0 group-hover:opacity-100 transition-opacity">
                  {category.subtext}
                </p>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
