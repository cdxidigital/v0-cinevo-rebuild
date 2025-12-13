"use client"

import type React from "react"

import { Play, Plus, Star, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter } from "next/navigation"

interface MediaCardProps {
  id?: number
  title: string
  year: string
  rating: number
  image: string
  premium?: boolean
  media?: any
}

export function MediaCard({ id, title, year, rating, image, premium, media }: MediaCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isAdded, setIsAdded] = useState(false)
  const router = useRouter()

  const displayTitle = media?.title || title
  const displayYear = media?.year || year
  const displayRating = media?.rating || rating
  const displayImage = media?.poster_url || image

  const slug = displayTitle
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")

  const handleCardClick = () => {
    router.push(`/movie/${slug}`)
  }

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    router.push(`/watch/${slug}`)
  }

  const handleAddClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsAdded(!isAdded)
  }

  return (
    <div
      className="group relative rounded-xl overflow-hidden cursor-pointer transition-all duration-500 ease-out hover:scale-[1.08] hover:z-30 flex-shrink-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleCardClick()}
    >
      <div className="aspect-[2/3] relative bg-card/50 rounded-xl overflow-hidden border border-border/30 shadow-lg group-hover:shadow-2xl group-hover:shadow-primary/20 transition-all duration-500">
        <img
          src={
            displayImage.startsWith("http")
              ? displayImage
              : `/placeholder.svg?height=600&width=400&query=${encodeURIComponent(displayImage)}`
          }
          alt={displayTitle}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-100 transition-all duration-500" />

        {isHovered && (
          <div className="absolute inset-0 flex flex-col justify-end p-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <div className="space-y-3">
              <h3 className="font-bold text-base lg:text-lg text-balance leading-tight drop-shadow-lg text-white">
                {displayTitle}
              </h3>
              <div className="flex items-center gap-2 text-xs lg:text-sm text-gray-300 font-medium">
                <span>{displayYear}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-accent-orange text-accent-orange drop-shadow-sm" />
                  <span className="text-white font-bold">{displayRating}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-2">
                <Button
                  size="sm"
                  className="flex-1 h-9 text-xs gap-1.5 font-bold bg-gradient-primary text-background hover:opacity-90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/50"
                  onClick={handlePlayClick}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Play
                </Button>
                <Button
                  size="sm"
                  className="h-9 w-9 p-0 glass-effect border-border/50 bg-background/40 hover:bg-muted/50 transition-all duration-300"
                  onClick={handleAddClick}
                  aria-label={isAdded ? "Remove from library" : "Add to library"}
                >
                  {isAdded ? <Check className="w-4 h-4 text-accent-green" /> : <Plus className="w-4 h-4" />}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      {premium && (
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-gradient-primary text-background text-xs font-black shadow-lg shadow-primary/30 pointer-events-none">
          PREMIUM
        </div>
      )}

      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-xs font-bold border border-white/10 text-white pointer-events-none">
        4K
      </div>
    </div>
  )
}
