"use client"

import { Play, Plus, Star, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import Link from "next/link"

interface MediaCardProps {
  id: number
  title: string
  year: string
  rating: number
  image: string
  premium?: boolean
}

export function MediaCard({ id, title, year, rating, image, premium }: MediaCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isAdded, setIsAdded] = useState(false)

  const slug = title
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")

  const imageUrl = `/placeholder.svg?height=600&width=400&query=${encodeURIComponent(image + " movie poster cinematic")}`

  return (
    <div
      className="group relative rounded-xl overflow-hidden cursor-pointer transition-all duration-500 ease-out hover:scale-[1.05] hover:z-30 flex-shrink-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/movie/${slug}`} className="block">
        <div className="aspect-[2/3] relative bg-card/50 rounded-xl overflow-hidden border border-border/30 shadow-lg group-hover:shadow-2xl group-hover:shadow-primary/20 transition-all duration-500">
          <img
            src={imageUrl || "/placeholder.svg"}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-100 transition-all duration-500" />

          {isHovered && (
            <div className="absolute inset-0 flex flex-col justify-end p-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <div className="space-y-3">
                <h3 className="font-bold text-base lg:text-lg text-balance leading-tight drop-shadow-lg text-white">
                  {title}
                </h3>
                <div className="flex items-center gap-2 text-xs lg:text-sm text-gray-300 font-medium">
                  <span>{year}</span>
                  <span className="text-gray-500">•</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-500 text-amber-500 drop-shadow-sm" />
                    <span className="text-white font-bold">{rating}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <Button
                    size="sm"
                    className="flex-1 h-9 text-xs gap-1.5 font-bold bg-[#00C1F4] text-black hover:bg-[#00C1F4]/90 transition-all duration-300 hover:shadow-lg hover:shadow-[#00C1F4]/50"
                    asChild
                  >
                    <Link href={`/watch/${slug}`} onClick={(e) => e.stopPropagation()}>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Play
                    </Link>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-9 w-9 p-0 border-white/20 bg-black/40 hover:bg-white/20 transition-all duration-300"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      setIsAdded(!isAdded)
                    }}
                    aria-label={isAdded ? "Remove from library" : "Add to library"}
                  >
                    {isAdded ? <Check className="w-4 h-4 text-emerald-400" /> : <Plus className="w-4 h-4 text-white" />}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </Link>

      {premium && (
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-[#00C1F4] text-black text-xs font-black shadow-lg shadow-[#00C1F4]/30 pointer-events-none">
          PREMIUM
        </div>
      )}

      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md text-xs font-bold border border-white/10 text-white pointer-events-none">
        4K
      </div>
    </div>
  )
}
