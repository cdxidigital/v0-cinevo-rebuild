"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MediaCard } from "@/components/media-card"
import { useRef } from "react"
import Link from "next/link"

const featuredItems = [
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
]

export function FeaturedContent() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
    }
  }

  return (
    <section className="container mx-auto px-4 lg:px-8 py-16 lg:py-20">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-4xl lg:text-5xl font-black text-balance tracking-tight">Featured This Week</h2>
          <p className="text-muted-foreground mt-2 font-medium">Hand-picked selections curated just for you</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/featured"
            className="hidden lg:block text-sm font-semibold text-primary hover:text-primary/80 transition-colors mr-2"
          >
            View All
          </Link>
          <div className="hidden lg:flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="rounded-full glass-effect border-border/50 bg-background/40 hover:bg-muted/50 transition-all duration-300 hover:scale-110 hover:border-primary/50"
              onClick={() => scroll("left")}
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full glass-effect border-border/50 bg-background/40 hover:bg-muted/50 transition-all duration-300 hover:scale-110 hover:border-primary/50"
              onClick={() => scroll("right")}
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6 smooth-scroll">
        {featuredItems.map((item) => (
          <MediaCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  )
}
