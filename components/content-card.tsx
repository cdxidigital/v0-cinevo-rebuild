"use client"

import { useRouter } from "next/navigation"
import { Play } from "lucide-react"
import { useState } from "react"

interface ContentCardProps {
  id: number
  title: string
  description: string
  image: string
  followers?: number
  badge?: string
}

export function ContentCard({ id, title, description, image, followers, badge }: ContentCardProps) {
  const router = useRouter()
  const [imageError, setImageError] = useState(false)

  const slug = title
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")

  const imageUrl = imageError
    ? `/placeholder.svg?height=200&width=200&query=${encodeURIComponent(title)}`
    : image || `/placeholder.svg?height=200&width=200&query=${encodeURIComponent(title)}`

  return (
    <div className="group flex-shrink-0 w-44 cursor-pointer" onClick={() => router.push(`/movie/${slug}`)}>
      <div className="relative aspect-square rounded-xl overflow-hidden mb-3 bg-secondary">
        <img
          src={imageUrl || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={() => setImageError(true)}
        />
        {badge && (
          <div className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-bold bg-[#00c1f4] text-background">
            {badge}
          </div>
        )}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
          <div className="w-11 h-11 rounded-full bg-white/95 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform scale-75 group-hover:scale-100 shadow-lg">
            <Play className="w-5 h-5 text-background fill-current ml-0.5" />
          </div>
        </div>
      </div>
      <h3 className="font-semibold text-sm mb-1 truncate group-hover:text-[#00c1f4] transition-colors">{title}</h3>
      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{description}</p>
      {followers !== undefined && (
        <p className="text-[11px] text-muted-foreground mt-2 font-medium tracking-wide">
          {followers.toLocaleString()} FOLLOWERS
        </p>
      )}
    </div>
  )
}
