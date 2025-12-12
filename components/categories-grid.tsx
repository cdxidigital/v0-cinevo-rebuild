"use client"

import { Film, Tv, Sparkles, Heart } from "lucide-react"
import Link from "next/link"

const categories = [
  {
    icon: Film,
    title: "Movies",
    count: "2,453",
    gradient: "from-primary to-primary-dark",
    subtext: "Cinema perfected",
    href: "/movies",
  },
  {
    icon: Tv,
    title: "Series",
    count: "1,287",
    gradient: "from-accent-orange to-accent-red",
    subtext: "Binge-worthy stories",
    href: "/series",
  },
  {
    icon: Sparkles,
    title: "Originals",
    count: "342",
    gradient: "from-accent-green to-primary",
    subtext: "Exclusive content",
    href: "/originals",
  },
  {
    icon: Heart,
    title: "Favorites",
    count: "89",
    gradient: "from-accent-red to-accent-orange",
    subtext: "Your collection",
    href: "/library/favorites",
  },
]

export function CategoriesGrid() {
  return (
    <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-24">
      <div className="mb-12">
        <h2 className="text-4xl lg:text-5xl font-black text-balance tracking-tight mb-2">Browse by Category</h2>
        <p className="text-muted-foreground font-medium">Explore thousands of titles organized perfectly</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {categories.map((category) => {
          const Icon = category.icon
          return (
            <Link
              key={category.title}
              href={category.href}
              className="group relative overflow-hidden rounded-2xl h-40 lg:h-48 glossy-card hover:scale-105 transition-all duration-300 border border-border/40 hover:border-border/60 hover:neon-glow block"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-30 group-hover:opacity-40 transition-all duration-300`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-40" />

              <div className="relative h-full flex flex-col items-center justify-center gap-3 p-6">
                <div className="p-3 rounded-lg bg-background/40 group-hover:bg-background/60 transition-colors">
                  <Icon className="w-8 h-8 lg:w-10 lg:h-10 text-foreground group-hover:text-primary transition-colors group-hover:scale-110 transform duration-300" />
                </div>
                <h3 className="text-xl lg:text-2xl font-black">{category.title}</h3>
                <p className="text-xs lg:text-sm text-muted-foreground font-semibold">{category.count} titles</p>
                <p className="text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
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
